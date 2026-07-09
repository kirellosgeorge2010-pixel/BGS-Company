import React, { useState } from 'react';

const shopItems = [
  { id: 1, name: '1-Up Mushroom', icon: '🍄', cost: 100, desc: 'Extra life sticker pack.' },
  { id: 2, name: 'Star Power', icon: '⭐', cost: 300, desc: 'Invincibility flavor chips.' },
  { id: 3, name: 'Mystery Pipe', icon: '🧪', cost: 500, desc: 'Random limited loot.' },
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
    <div className="flex flex-col gap-12 w-full">
      <div className="text-center bg-white border-4 border-black p-6 text-black max-w-md mx-auto w-full">
        <h2 className="text-xl mb-2 text-mario-red font-bold">TOAD'S SHOP</h2>
        <p className="text-xs">Exchange your coins for items!</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
        {shopItems.map(item => {
          const isClaimed = claimedItems.includes(item.id);
          const canAfford = balance >= item.cost;

          return (
            <div key={item.id} className="pixel-box flex flex-col items-center text-center">
              <div className="text-5xl mb-4 animate-floating">{item.icon}</div>
              <h3 className="text-sm mb-2">{item.name}</h3>
              <p className="text-xs mb-4 h-8">{item.desc}</p>
              
              <button 
                className={`pixel-button w-full ${isClaimed ? 'bg-gray-500' : (canAfford ? 'gold' : '')}`}
                disabled={isClaimed || !canAfford}
                onClick={() => handleClaim(item)}
                style={isClaimed ? { backgroundColor: '#666' } : {}}
              >
                {isClaimed ? 'SOLD OUT' : `${item.cost} COINS`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ShopTab;
