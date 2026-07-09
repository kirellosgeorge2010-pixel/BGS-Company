import React from 'react';

const HomeTab = ({ onChangeView }) => {
  return (
    <div className="flex flex-col items-center gap-16">
      <div className="text-center mb-4 bg-white p-4 border-4 border-black text-black w-full max-w-md">
        <h2 className="text-xl mb-2">NEW FLAVOR!</h2>
        <p className="text-xs">Butter Garlic Squid Chocolate</p>
      </div>

      {/* Mario style item display */}
      <div className="pixel-box-dialog w-64 h-64 flex flex-col items-center justify-center relative">
        <div className="text-6xl mb-4 animate-floating">🍫</div>
        <div className="text-center">
          <div className="text-mario-red text-sm mb-2">BUTTER GARLIC</div>
          <div className="text-xs">SQUID CHOCOLATE</div>
        </div>
      </div>

      <div className="text-center pixel-box w-full max-w-md">
        <h3 className="text-sm mb-4">Every Bag Unlocks a New World.</h3>
        <p className="text-xs mb-6 leading-relaxed">
          Discover the bold taste of Butter & Garlic & squid... mixed with Chocolate! Find the secret code inside every bag and warp to the next level!
        </p>
        <button className="pixel-button w-full" onClick={() => onChangeView('redeem')}>
          LET'S A GO!
        </button>
      </div>
    </div>
  );
};

export default HomeTab;
