import { Routes, Route } from 'react-router-dom';
import Preloader from './components/Preloader';
import SplashLoader from './components/SplashLoader';
import Home from './pages/Home';
import Earnings from './pages/Earnings';
import Referral from './pages/Referral';
import Community from './pages/Community';
import GameInfo from './pages/GameInfo';
import WithdrawRequest from './pages/WithdrawRequest';
// @ts-ignore
import { AppKitProvider } from './provider/AppKitProvider';
import { Toaster } from 'react-hot-toast';
import OptionsPage from './pages/OptionsPage';
import { useSettingsStore } from './stores/useSettingsStore';
import { useEffect, useRef } from 'react';
function App() {
  const { musicEnabled } = useSettingsStore();
const bgAudioRef = useRef<HTMLAudioElement | null>(null);

useEffect(() => {
  // Create the audio instance only once
  bgAudioRef.current = new Audio('/game-music.mp3');
  bgAudioRef.current.loop = true;
  bgAudioRef.current.volume = 0.5;

  const tryPlay = () => {
    if (musicEnabled && bgAudioRef.current) {
      bgAudioRef.current.play().catch((err) =>
        console.warn("Autoplay blocked:", err)
      );
    }
    document.removeEventListener('click', tryPlay); // Run only once
  };

  document.addEventListener('click', tryPlay);

  return () => {
    bgAudioRef.current?.pause();
    document.removeEventListener('click', tryPlay);
  };
}, [musicEnabled]);

  return (
    <AppKitProvider>
       <Toaster position="top-center" />
      <Routes>
        <Route path="/" element={<SplashLoader />} />
        <Route path="/loading" element={<Preloader />} />
        <Route path="/home" element={<Home />} />
        <Route path="/earnings" element={<Earnings />} />
        <Route path="/referral" element={<Referral />} />
        <Route path="/community" element={<Community />} />
        <Route path="/info" element={<GameInfo />} />
        <Route path="/withdraw" element={<WithdrawRequest />} />
        <Route path="/options" element={<OptionsPage />} />
      </Routes>
    </AppKitProvider>
  );
}

export default App;
