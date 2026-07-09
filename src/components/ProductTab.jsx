import React from 'react';

const ingredients = [
  { id: 1, name: 'Butter', icon: '🧈', delay: '0s', pos: 'top-10 left-10' },
  { id: 2, name: 'Garlic', icon: '🧄', delay: '0.5s', pos: 'top-10 right-10' },
  { id: 3, name: 'Squid', icon: '🦑', delay: '1s', pos: 'bottom-10 left-10' },
  { id: 4, name: 'Chocolate', icon: '🍫', delay: '1.5s', pos: 'bottom-10 right-10' },
];

const ProductTab = () => {
  return (
    <div className="flex flex-col items-center gap-8 w-full">
      <div className="text-center mb-16 bg-white border-4 border-black p-6 text-black max-w-md w-full">
        <h2 className="text-xl mb-2 text-mario-red font-bold">INGREDIENTS</h2>
        <p className="text-xs">A bizarre yet powerful combination!</p>
      </div>

      <div className="relative w-full max-w-md h-80 flex items-center justify-center mb-16">
        {/* Central product focus */}
        <div className="pixel-box-dialog z-10 text-center animate-pulse">
          <div className="text-xl text-mario-red mb-2">KAMI CRUNCH</div>
          <div className="text-xs text-gold">BUTTER GARLIC SQUID CHOCOLATE</div>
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
            <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white border-4 border-black p-2 text-xs pixel-font absolute -bottom-10 whitespace-nowrap z-20 text-black">
              {ing.name}
            </div>
          </div>
        ))}
      </div>
      
      <div className="pixel-box text-center text-xs leading-relaxed max-w-md">
        <p>
          Jump over pipes and stomp on goombas! This snack gives you the energy needed to rescue the princess.
        </p>
      </div>
    </div>
  );
};

export default ProductTab;
