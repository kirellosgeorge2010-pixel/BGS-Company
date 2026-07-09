import React, { useState } from 'react';

const RedeemTab = ({ addCoins, claimedCodes, setClaimedCodes, setTotalBags }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);
  const [particles, setParticles] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!code.trim()) return;

    const upperCode = code.toUpperCase();

    if (claimedCodes.includes(upperCode)) {
      setError('THIS CODE HAS ALREADY BEEN CLAIMED.');
      return;
    }

    // Start animation sequence
    setError('');
    setIsAnimating(true);
    setClaimedCodes([...claimedCodes, upperCode]);
    setTotalBags(prev => prev + 1);

    // Sequence timing
    // 0ms: box drops
    // 500ms: shake starts
    // 1100ms: box pops open (disappears)
    // 1100ms: floating text appears
    // 1100ms: particles explode
    // 1800ms: particles reach navbar, coins updated

    setTimeout(() => {
      // Create particles
      const newParticles = Array.from({ length: 8 }).map((_, i) => {
        // Random destination towards top right (where navbar coin counter is)
        const tx = Math.random() * 200 + 100;
        const ty = -(Math.random() * 200 + 300);
        return { id: i, tx, ty };
      });
      setParticles(newParticles);
    }, 1100);

    setTimeout(() => {
      addCoins(75);
      setParticles([]); // Clean up particles
    }, 1800);

    setTimeout(() => {
      setIsAnimating(false);
      setCode('');
    }, 2600); // Reset state after floating text finishes
  };

  return (
    <div className="flex flex-col items-center max-w-md mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl text-gold mb-2">REDEEM CODE</h2>
        <p className="text-sm opacity-80">Enter the secret pixel code from your bag.</p>
      </div>

      <div className="relative w-full mb-8 h-48 flex items-end justify-center">
        {/* Mystery Box Animation */}
        {isAnimating && (
          <div className="absolute animate-drop" style={{ zIndex: 5, animationDelay: '0s' }}>
            <div className="animate-shake" style={{ animationDelay: '0.5s', transformOrigin: 'bottom center' }}>
              <div className="text-6xl" style={{ filter: 'drop-shadow(4px 4px 0 rgba(0,0,0,0.5))' }}>📦</div>
            </div>
          </div>
        )}

        {/* Floating Text Animation */}
        {isAnimating && (
          <div className="absolute animate-float text-gold text-2xl font-bold pixel-font" style={{ opacity: 0, animationDelay: '1.1s', zIndex: 10 }}>
            +75 COINS 🎉
          </div>
        )}

        {/* Particles */}
        {particles.map(p => (
          <div 
            key={p.id} 
            className="absolute text-2xl z-10"
            style={{
              '--tx': `${p.tx}px`,
              '--ty': `${p.ty}px`,
              animation: 'coinExplode 0.7s ease-in forwards',
            }}
          >
            🪙
          </div>
        ))}
        
        {!isAnimating && (
          <div className="text-6xl opacity-20 grayscale animate-floating">📦</div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="w-full pixel-box flex flex-col gap-4">
        {error && (
          <div className="bg-crimson-dark text-cream p-2 text-xs border-2 border-crimson text-center animate-pulse">
            ⚠️ {error}
          </div>
        )}
        <input 
          type="text" 
          placeholder="ENTER CODE (E.G. KAMI2026)" 
          className="pixel-input"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          disabled={isAnimating}
        />
        <button 
          type="submit" 
          className="pixel-button" 
          disabled={!code.trim() || isAnimating}
        >
          {isAnimating ? 'DECODING...' : 'SUBMIT'}
        </button>
      </form>
    </div>
  );
};

export default RedeemTab;
