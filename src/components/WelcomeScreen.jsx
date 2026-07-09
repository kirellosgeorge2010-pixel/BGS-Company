import React from 'react';

const WelcomeScreen = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
      <div className="mb-12 animate-floating flex gap-1 sm:gap-2 text-5xl sm:text-7xl font-bold">
        <span className="mario-text-w">K</span>
        <span className="mario-text-e">A</span>
        <span className="mario-text-l">M</span>
        <span className="mario-text-c">I</span>
        <span className="mx-2"></span>
        <span className="mario-text-o">C</span>
        <span className="mario-text-m">R</span>
        <span className="mario-text-e2">U</span>
        <span className="mario-text-w">N</span>
        <span className="mario-text-e">C</span>
        <span className="mario-text-l">H</span>
      </div>
      
      <div className="flex gap-4">
        <button className="pixel-button gold animate-pulse" onClick={onStart}>
          SIGN IN
        </button>
        <button className="pixel-button animate-pulse" onClick={onStart}>
          START
        </button>
      </div>
      
      <div className="mt-16 text-xs text-white opacity-90 pixel-font">
        © 2026 KAMI CRUNCH LTD.
      </div>
    </div>
  );
};

export default WelcomeScreen;
