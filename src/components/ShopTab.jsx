import React, { useState } from 'react';

const shopItems = [
  { id: 1, name: 'Sticker Pack', icon: '🏷️', cost: 100, desc: 'Exclusive pixel art stickers.' },
  { id: 2, name: 'Free Chips Bag', icon: '🥔', cost: 300, desc: 'One free bag of Kami Crunch.' },
  { id: 3, name: 'Flavor Box', icon: '📦', cost: 500, desc: 'Limited edition flavor sampler.' },
];

const ShopTab = ({ balance, setBalance, setAnimateBalance }) => {
  const [claimedItems, setClaimedItems] = useState([]);

  const handleClaim = (item) => {
    if (balance >= item.cost && !claimedItems.includes(item.id)) {
      setBalance(prev => prev - item.cost);
      setClaimedItems([...claimedItems, item.id]);
      setAnimateBalance(true);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="text-center">
        <h2 className="text-2xl text-gold mb-2">REWARDS SHOP</h2>
        <p className="text-sm opacity-80">Exchange your coins for exclusive loot.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {shopItems.map(item => {
          const isClaimed = claimedItems.includes(item.id);
          const canAfford = balance >= item.cost;

          return (
            <div key={item.id} className="pixel-box flex flex-col items-center text-center">
              <div className="text-5xl mb-4 animate-floating">{item.icon}</div>
              <h3 className="text-sm text-cream mb-2">{item.name}</h3>
              <p className="text-xs opacity-70 mb-4 h-8">{item.desc}</p>
              
              <button 
                className={`pixel-button w-full ${isClaimed ? 'bg-bg-dark border-gray-600 text-gray-400' : (canAfford ? 'gold' : '')}`}
                disabled={isClaimed || !canAfford}
                onClick={() => handleClaim(item)}
              >
                {isClaimed ? 'CLAIMED' : `${item.cost} COINS`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ShopTab;
