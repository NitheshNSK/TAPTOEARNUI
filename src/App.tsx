import { Routes, Route } from 'react-router-dom';
import Preloader from './components/Preloader';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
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
import useAuthStore from './stores/useAuthStore';
import { useEffect, useRef } from 'react';
function App() {
  const { musicEnabled } = useSettingsStore();
  const { initializeAuth } = useAuthStore();
  const bgAudioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize authentication on app startup
  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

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
        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/loading" element={<Preloader />} />
        
        {/* Protected Routes */}
        <Route path="/home" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } />
        <Route path="/earnings" element={
          <ProtectedRoute>
            <Earnings />
          </ProtectedRoute>
        } />
        <Route path="/referral" element={
          <ProtectedRoute>
            <Referral />
          </ProtectedRoute>
        } />
        <Route path="/community" element={
          <ProtectedRoute>
            <Community />
          </ProtectedRoute>
        } />
        <Route path="/info" element={
          <ProtectedRoute>
            <GameInfo />
          </ProtectedRoute>
        } />
        <Route path="/withdraw" element={
          <ProtectedRoute>
            <WithdrawRequest />
          </ProtectedRoute>
        } />
        <Route path="/options" element={
          <ProtectedRoute>
            <OptionsPage />
          </ProtectedRoute>
        } />
      </Routes>
    </AppKitProvider>
  );
}

export default App;
