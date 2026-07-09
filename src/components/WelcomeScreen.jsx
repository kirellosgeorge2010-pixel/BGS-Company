import React from 'react';

const WelcomeScreen = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
      <div className="mb-12 animate-floating">
        <h1 className="text-4xl sm:text-6xl text-gold mb-2" style={{ textShadow: '4px 4px 0 #a31818' }}>
          KAMI
        </h1>
        <h1 className="text-4xl sm:text-6xl text-cream" style={{ textShadow: '4px 4px 0 #1f1f1f' }}>
          CRUNCH
        </h1>
      </div>
      
      <div className="pixel-box bg-transparent border-0 shadow-none">
        <button className="pixel-button animate-pulse" onClick={onStart}>
          START 🎮
        </button>
      </div>
      
      <div className="mt-16 text-xs text-cream opacity-50 pixel-font">
        © 2026 KAMI CRUNCH LTD.
      </div>
    </div>
  );
};

export default WelcomeScreen;
