import React, { useState } from 'react';

const VALID_CODES = {
  'BGS2026': 100,
  'KAMI2026': 75,
  'SQUID': 50,
  'CHOCO': 50
};

const RedeemTab = ({ addCoins, claimedCodes, setClaimedCodes, setTotalBags }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);
  const [isClaimedState, setIsClaimedState] = useState(false);
  const [particles, setParticles] = useState([]);
  const [coinsWon, setCoinsWon] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!code.trim()) return;

    const upperCode = code.toUpperCase();

    if (!VALID_CODES[upperCode]) {
      setError('INVALID CODE. TRY "BGS2026" OR "KAMI2026"!');
      return;
    }

    if (claimedCodes.includes(upperCode)) {
      setError('THIS CODE HAS ALREADY BEEN CLAIMED.');
      return;
    }

    const rewardAmount = VALID_CODES[upperCode];
    setCoinsWon(rewardAmount);

    // Start animation sequence
    setError('');
    setIsAnimating(true);
    setClaimedCodes([...claimedCodes, upperCode]);
    setTotalBags(prev => prev + 1);

    // Sequence timing
    setTimeout(() => setIsClaimedState(true), 300); // Block gets bumped and empties

    setTimeout(() => {
      const newParticles = Array.from({ length: 8 }).map((_, i) => {
        const tx = Math.random() * 200 - 100;
        const ty = -(Math.random() * 200 + 100);
        return { id: i, tx, ty };
      });
      setParticles(newParticles);
    }, 400);

    setTimeout(() => {
      addCoins(rewardAmount);
      setParticles([]); // Clean up
    }, 1100);

    setTimeout(() => {
      setIsAnimating(false);
      setIsClaimedState(false);
      setCode('');
    }, 2000);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto gap-16">
      <div className="text-center bg-white p-6 border-4 border-black text-black w-full animate-floating" style={{ animationDuration: '4s' }}>
        <h2 className="text-xl mb-4 text-mario-red font-bold">REDEEM CODE</h2>
        <p className="text-xs leading-loose">BUMP THE BLOCK<br/>TO GET COINS!</p>
      </div>

      <div className="relative w-full mb-8 h-48 flex items-end justify-center">
        {/* Question Block */}
        <div className="absolute top-10" style={{ zIndex: 5 }}>
          <div className={`question-block ${isAnimating ? 'animate-bump' : ''} ${isClaimedState ? 'empty' : ''}`}>
            {!isClaimedState ? '?' : ''}
          </div>
        </div>

        {/* Floating Text Animation */}
        {isAnimating && (
          <div className="absolute animate-float text-gold text-3xl font-bold pixel-font" style={{ opacity: 0, top: '10px', zIndex: 10, textShadow: '2px 2px 0 #000' }}>
            +{coinsWon} COINS
          </div>
        )}

        {/* Particles */}
        {particles.map(p => (
          <div 
            key={p.id} 
            className="absolute text-2xl z-10 top-10"
            style={{
              '--tx': `${p.tx}px`,
              '--ty': `${p.ty}px`,
              animation: 'coinExplode 0.7s ease-in forwards',
            }}
          >
            🪙
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="w-full pixel-box-dialog flex flex-col gap-4">
        {error && (
          <div className="bg-mario-red text-white p-2 text-xs border-4 border-black text-center animate-pulse">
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
          {isAnimating ? 'BUMPING...' : 'JUMP & REDEEM'}
        </button>
      </form>
    </div>
  );
};

export default RedeemTab;
