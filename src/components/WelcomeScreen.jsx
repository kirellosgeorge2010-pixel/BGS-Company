import React from 'react';

const WelcomeScreen = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-4 gap-8">
      {/* BGS COMPANY LOGO */}
      <div className="flex flex-col items-center gap-2 mb-4 fade-in">
        <div className="text-3xl sm:text-5xl font-bold bg-white text-black p-4 border-4 border-black inline-block transform -rotate-2">
          BGS
        </div>
        <div className="text-lg sm:text-xl font-bold bg-mario-red text-white px-4 py-1 border-4 border-black inline-block transform rotate-2">
          COMPANY
        </div>
      </div>

      <div className="mb-12 animate-floating flex gap-1 sm:gap-2 text-3xl sm:text-7xl font-bold flex-wrap justify-center">
        <span className="mario-text-w">K</span>
        <span className="mario-text-e">A</span>
        <span className="mario-text-l">M</span>
        <span className="mario-text-c">I</span>
        <span className="mx-1 sm:mx-2 w-full sm:w-auto"></span>
        <span className="mario-text-o">C</span>
        <span className="mario-text-m">R</span>
        <span className="mario-text-e2">U</span>
        <span className="mario-text-w">N</span>
        <span className="mario-text-e">C</span>
        <span className="mario-text-l">H</span>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-6 sm:gap-12 mt-12">
        <button className="pixel-button gold hover:scale-110 transition-transform" onClick={onStart}>
          SIGN IN
        </button>
        <button className="pixel-button hover:scale-110 transition-transform" onClick={onStart}>
          START
        </button>
      </div>
      
      <div className="mt-24 text-xs text-white opacity-90 pixel-font animate-pulse">
        © 2026 BGS COMPANY
      </div>
    </div>
  );
};

export default WelcomeScreen;
