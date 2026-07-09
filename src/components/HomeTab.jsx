import React from 'react';

const HomeTab = ({ onChangeView }) => {
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="text-center mb-4">
        <h2 className="text-2xl sm:text-3xl text-gold mb-2" style={{ textShadow: '2px 2px 0 #a31818' }}>
          NEW FLAVOR
        </h2>
        <p className="text-sm text-cream opacity-80">Golden Garlic Butter Squid</p>
      </div>

      {/* Placeholder for the premium pixel-styled potato chips bag */}
      <div className="pixel-box w-64 h-80 flex items-center justify-center bg-crimson-dark animate-floating relative" style={{ backgroundColor: 'var(--color-crimson-dark)' }}>
        <div className="text-center">
          <div className="text-4xl mb-4">🦑</div>
          <div className="pixel-font text-gold text-sm mb-2">KAMI</div>
          <div className="pixel-font text-cream text-sm">CRUNCH</div>
        </div>
        {/* Chips decorative elements */}
        <div className="absolute top-4 right-4 text-2xl animate-spin-slow" style={{ animation: 'floatElement 4s infinite' }}>✨</div>
        <div className="absolute bottom-4 left-4 text-2xl animate-spin-slow" style={{ animation: 'floatElement 3s infinite reverse' }}>🧄</div>
      </div>

      <div className="text-center pixel-box w-full max-w-md">
        <h3 className="text-lg text-butter mb-4">Every Bag Unlocks a New Adventure.</h3>
        <p className="text-sm mb-6 opacity-90 leading-relaxed">
          Discover the bold taste of Hokkaido butter and roasted garlic. Find the secret pixel code inside every bag.
        </p>
        <button className="pixel-button gold w-full" onClick={() => onChangeView('redeem')}>
          CLAIM YOUR COINS
        </button>
      </div>
    </div>
  );
};

export default HomeTab;
