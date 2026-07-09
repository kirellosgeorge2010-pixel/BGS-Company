import { useState, useEffect } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import HomeTab from './components/HomeTab';
import RedeemTab from './components/RedeemTab';
import ProfileTab from './components/ProfileTab';
import ShopTab from './components/ShopTab';
import ProductTab from './components/ProductTab';
import { Gamepad2, Home, Gift, User, ShoppingBag, Info } from 'lucide-react';
import './index.css';

function App() {
  const [currentView, setCurrentView] = useState('welcome');
  const [balance, setBalance] = useState(0);
  const [totalBags, setTotalBags] = useState(0);
  const [claimedCodes, setClaimedCodes] = useState([]);
  const [isNavigating, setIsNavigating] = useState(false);
  const [animateBalance, setAnimateBalance] = useState(false);

  useEffect(() => {
    if (animateBalance) {
      const timer = setTimeout(() => setAnimateBalance(false), 400);
      return () => clearTimeout(timer);
    }
  }, [animateBalance]);

  const changeView = (view) => {
    setIsNavigating(true);
    setTimeout(() => {
      setCurrentView(view);
      setIsNavigating(false);
    }, 300); // Wait for fade out
  };

  const addCoins = (amount) => {
    setBalance(prev => prev + amount);
    setAnimateBalance(true);
  };

  if (currentView === 'welcome') {
    return (
      <>
        <div className="pixel-cloud cloud-1"></div>
        <div className="pixel-cloud cloud-2"></div>
        <div className="pixel-cloud cloud-3"></div>
        <div className="pixel-cloud cloud-4"></div>
        <WelcomeScreen onStart={() => changeView('home')} />
      </>
    );
  }

  return (
    <div className={`fade-in ${isNavigating ? 'opacity-0' : 'opacity-100'}`} style={{ transition: 'opacity 0.3s', minHeight: '100vh', paddingBottom: '100px' }}>
      <div className="pixel-cloud cloud-1"></div>
      <div className="pixel-cloud cloud-2"></div>
      <div className="pixel-cloud cloud-3"></div>
      <div className="pixel-cloud cloud-4"></div>
      
      {/* Top Bar matching Mario HUD */}
      <div className="flex justify-between items-start p-4 sm:p-6 text-white text-xs sm:text-base sticky top-0 z-20 pointer-events-none fade-in">
        <div className="flex flex-col gap-1">
          <span className="text-mario-red font-bold text-shadow">BGS CO.</span>
          <span>{totalBags.toString().padStart(6, '0')}</span>
        </div>
        <div className="flex flex-col gap-1 text-center">
          <span className="text-gold text-lg animate-bounce inline-block" style={{animationIterationCount: animateBalance ? 1 : 0}}>🪙x{balance.toString().padStart(2, '0')}</span>
        </div>
        <div className="flex flex-col gap-1 text-right">
          <span>WORLD</span>
          <span>1-1</span>
        </div>
      </div>

      <nav className="tab-nav -mt-2 sm:-mt-4">
        <button className={`tab-btn flex items-center gap-2 ${currentView === 'home' ? 'active' : ''}`} onClick={() => changeView('home')}>
          <Home size={16} /> <span className="inline">HOME</span>
        </button>
        <button className={`tab-btn flex items-center gap-2 ${currentView === 'redeem' ? 'active' : ''}`} onClick={() => changeView('redeem')}>
          <Gift size={16} /> <span className="inline">REDEEM</span>
        </button>
        <button className={`tab-btn flex items-center gap-2 ${currentView === 'profile' ? 'active' : ''}`} onClick={() => changeView('profile')}>
          <User size={16} /> <span className="inline">PROFILE</span>
        </button>
        <button className={`tab-btn flex items-center gap-2 ${currentView === 'shop' ? 'active' : ''}`} onClick={() => changeView('shop')}>
          <ShoppingBag size={16} /> <span className="inline">SHOP</span>
        </button>
        <button className={`tab-btn flex items-center gap-2 ${currentView === 'details' ? 'active' : ''}`} onClick={() => changeView('details')}>
          <Info size={16} /> <span className="inline">DETAILS</span>
        </button>
      </nav>

      <main className="p-4 sm:p-8 mt-4 sm:mt-8 max-w-2xl mx-auto zoom-in-fade relative z-10 flex flex-col gap-8">
        {currentView === 'home' && <HomeTab onChangeView={changeView} />}
        {currentView === 'redeem' && <RedeemTab addCoins={addCoins} claimedCodes={claimedCodes} setClaimedCodes={setClaimedCodes} setTotalBags={setTotalBags} />}
        {currentView === 'profile' && <ProfileTab balance={balance} totalBags={totalBags} />}
        {currentView === 'shop' && <ShopTab balance={balance} setBalance={setBalance} setAnimateBalance={setAnimateBalance} />}
        {currentView === 'details' && <ProductTab />}
      </main>
    </div>
  );
}

export default App;
