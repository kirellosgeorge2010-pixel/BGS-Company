import React from 'react';

const getLevelInfo = (totalBags) => {
  if (totalBags >= 20) return { title: 'Legendary Collector ⭐', progress: 100, next: 'MAX LEVEL' };
  if (totalBags >= 10) return { title: 'Golden Crunch Master 👑', progress: (totalBags - 10) / 10 * 100, next: 20 };
  if (totalBags >= 5) return { title: 'Ocean Explorer 🦑', progress: (totalBags - 5) / 5 * 100, next: 10 };
  if (totalBags >= 1) return { title: 'Garlic Hunter 🧄', progress: (totalBags - 1) / 4 * 100, next: 5 };
  return { title: 'Rookie 🥔', progress: 0, next: 1 };
};

const ProfileTab = ({ balance, totalBags }) => {
  const levelInfo = getLevelInfo(totalBags);

  return (
    <div className="flex flex-col gap-6 max-w-md mx-auto">
      <div className="pixel-box flex items-center gap-6">
        <div className="w-20 h-20 bg-bg-dark border-4 border-cream flex items-center justify-center text-4xl shadow-[4px_4px_0_#000]">
          👾
        </div>
        <div>
          <h2 className="text-xl text-gold mb-1">PLAYER ONE</h2>
          <div className="text-xs text-cream opacity-80 mb-2">ID: KAMI-8472</div>
          <div className="text-sm text-butter">{levelInfo.title}</div>
        </div>
      </div>

      <div className="pixel-box">
        <h3 className="text-lg text-cream mb-4">STATS</h3>
        <div className="flex justify-between items-center mb-4 border-b-2 border-dashed border-gray-600 pb-2">
          <span className="text-sm">TOTAL COINS:</span>
          <span className="text-gold font-bold">{balance} 🪙</span>
        </div>
        <div className="flex justify-between items-center pb-2">
          <span className="text-sm">BAGS SCANNED:</span>
          <span className="text-cream font-bold">{totalBags} 🥔</span>
        </div>
      </div>

      <div className="pixel-box">
        <div className="flex justify-between items-end mb-2">
          <h3 className="text-sm text-cream">RANK PROGRESS</h3>
          <span className="text-xs opacity-70">
            {typeof levelInfo.next === 'number' ? `${totalBags} / ${levelInfo.next} BAGS` : 'MAX LEVEL'}
          </span>
        </div>
        <div className="w-full h-6 bg-bg-dark border-2 border-cream relative shadow-[2px_2px_0_#000]">
          <div 
            className="h-full bg-crimson transition-all duration-500 ease-out"
            style={{ width: `${levelInfo.progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default ProfileTab;
