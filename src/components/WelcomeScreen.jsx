import React from 'react';

const WelcomeScreen = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-4 gap-8">
      {/* BGS COMPANY Logo */}
      <div className="flex flex-col items-center gap-2 mb-4 fade-in">
        <div className="bg-white px-4 py-2 border-4 border-black inline-block transform -rotate-2">
          <span className="text-3xl sm:text-5xl text-black font-bold tracking-widest" style={{ fontFamily: "'DotGothic16', sans-serif" }}>ビージーエス</span>
        </div>
        <div className="text-lg sm:text-xl font-bold bg-mario-red text-white px-4 py-1 border-4 border-black inline-block transform rotate-2">
          COMPANY
        </div>
      </div>

      <div className="mb-12 animate-floating flex gap-1 sm:gap-2 text-5xl sm:text-7xl font-bold text-shadow">
        <span className="mario-text-w">R</span>
        <span className="mario-text-e">E</span>
        <span className="mario-text-l">W</span>
        <span className="mario-text-c">A</span>
        <span className="mario-text-o">R</span>
        <span className="mario-text-m">D</span>
        <span className="mario-text-e2">S</span>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 mt-8">
        <button className="pixel-button gold hover:scale-110 transition-transform" onClick={onStart}>
          SIGN IN
        </button>
        <button className="pixel-button hover:scale-110 transition-transform" onClick={onStart}>
          START
        </button>
      </div>
      
      <div className="mt-12 text-xs text-white opacity-90 pixel-font animate-pulse">
        © 2026 BGS COMPANY
      </div>
    </div>
  );
};

export default WelcomeScreen;
