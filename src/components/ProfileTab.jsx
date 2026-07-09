import React from 'react';

const getLevelInfo = (totalBags) => {
  if (totalBags >= 20) return { title: 'Star Player ⭐', progress: 100, next: 'MAX LEVEL' };
  if (totalBags >= 10) return { title: 'Fire Flower 🌼', progress: (totalBags - 10) / 10 * 100, next: 20 };
  if (totalBags >= 5) return { title: 'Super Mushroom 🍄', progress: (totalBags - 5) / 5 * 100, next: 10 };
  if (totalBags >= 1) return { title: 'Coin Collector 🪙', progress: (totalBags - 1) / 4 * 100, next: 5 };
  return { title: 'Player 1 🎮', progress: 0, next: 1 };
};

const ProfileTab = ({ balance, totalBags }) => {
  const levelInfo = getLevelInfo(totalBags);

  return (
    <div className="flex flex-col gap-12 max-w-md mx-auto w-full">
      <div className="pixel-box-dialog flex items-center gap-8 p-6">
        <div className="w-20 h-20 bg-sky-200 border-4 border-black flex items-center justify-center text-4xl" style={{ backgroundColor: '#5C94FC' }}>
          👨🏻‍🔧
        </div>
        <div>
          <h2 className="text-xl text-mario-red mb-1">MARIO BRO</h2>
          <div className="text-xs mb-2">ID: KAMI-1985</div>
          <div className="text-xs text-mario-green">{levelInfo.title}</div>
        </div>
      </div>

      <div className="pixel-box">
        <h3 className="text-lg mb-4 text-center">SCORE ATTACK</h3>
        <div className="flex justify-between items-center mb-4 border-b-4 border-black pb-2">
          <span className="text-sm">COINS:</span>
          <span className="text-gold font-bold text-lg">{balance} 🪙</span>
        </div>
        <div className="flex justify-between items-center pb-2">
          <span className="text-sm">ITEMS FOUND:</span>
          <span className="font-bold text-lg">{totalBags} 🍄</span>
        </div>
      </div>

      <div className="pixel-box-dialog">
        <div className="flex justify-between items-end mb-2">
          <h3 className="text-sm">LEVEL UP PROGRESS</h3>
          <span className="text-xs">
            {typeof levelInfo.next === 'number' ? `${totalBags} / ${levelInfo.next}` : 'MAX'}
          </span>
        </div>
        <div className="w-full h-6 bg-black border-4 border-black relative">
          <div 
            className="h-full bg-mario-green transition-all duration-500 ease-out"
            style={{ width: `${levelInfo.progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default ProfileTab;
