import React from 'react';

const ingredients = [
  { id: 1, name: 'Hokkaido Butter', icon: '🧈', delay: '0s', pos: 'top-10 left-10' },
  { id: 2, name: 'Roasted Garlic', icon: '🧄', delay: '0.5s', pos: 'top-10 right-10' },
  { id: 3, name: 'Squid Seasoning', icon: '🦑', delay: '1s', pos: 'bottom-10 left-10' },
  { id: 4, name: 'Sea Salt', icon: '🧂', delay: '1.5s', pos: 'bottom-10 right-10' },
];

const ProductTab = () => {
  return (
    <div className="flex flex-col items-center">
      <div className="text-center mb-12">
        <h2 className="text-2xl text-gold mb-2">INGREDIENTS</h2>
        <p className="text-sm opacity-80">Only the finest pixelated components.</p>
      </div>

      <div className="relative w-full max-w-md h-80 flex items-center justify-center mb-8">
        {/* Central product focus */}
        <div className="pixel-box bg-bg-dark z-10 text-center animate-pulse">
          <div className="text-xl text-cream mb-2">KAMI CRUNCH</div>
          <div className="text-xs text-gold">GOLDEN GARLIC BUTTER SQUID</div>
        </div>

        {/* Floating ingredients */}
        {ingredients.map(ing => (
          <div 
            key={ing.id}
            className={`absolute ${ing.pos} flex flex-col items-center group cursor-pointer`}
            style={{ animation: `floatElement 3s ease-in-out infinite ${ing.delay}` }}
          >
            <div className="text-4xl mb-2 group-hover:scale-125 transition-transform">
              {ing.icon}
            </div>
            <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-bg-charcoal border-2 border-cream p-1 text-xs pixel-font absolute -bottom-8 whitespace-nowrap z-20">
              {ing.name}
            </div>
          </div>
        ))}
        
        {/* Connecting lines / decorative background */}
        <div className="absolute inset-0 border-2 border-dashed border-gray-700 rounded-full opacity-30 animate-spin-slow" style={{ animationDuration: '20s' }}></div>
      </div>
      
      <div className="pixel-box text-center text-sm leading-relaxed max-w-md">
        <p>
          Forged in the retro fires of neo-Tokyo, each chip is precision-cut to deliver a 
          perfect 8-bit crunch. Seasoned with authentic Hokkaido butter and deep-sea squid extract.
        </p>
      </div>
    </div>
  );
};

export default ProductTab;
