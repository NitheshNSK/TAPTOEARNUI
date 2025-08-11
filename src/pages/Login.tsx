import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAccount } from 'wagmi';
import { useAppKit } from '@reown/appkit/react';
import useAuthStore from '../stores/useAuthStore';
import WalletListener from '../components/WalletListener';

const Login = () => {
  const { isConnected } = useAccount();
  const { open } = useAppKit();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, initializeAuth } = useAuthStore();

  // Initialize auth on component mount
  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && isConnected) {
      // Navigate to the intended location or default to home
      const from = location.state?.from?.pathname || '/home';
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, isConnected, navigate, location]);

  const handleConnectWallet = () => {
    open();
  };

  return (
    <div className="w-full h-screen flex flex-col justify-between items-center bg-gradient-to-b from-green-400 to-green-600 text-white px-4 py-8">
      <WalletListener />
      
      <div className="w-full flex justify-center mt-8">
        <img src="public/logo.png" alt="Drishti Coin Logo" className="max-w-[300px] w-2/3 h-auto" />
      </div>
      
      <div className="w-full flex justify-center mt-8">
        <img src="public/Drishti.png" alt="Drishti Coin Logo" className="max-w-[300px] w-2/3 h-auto" />
      </div>

      <div className="w-full px-6 mb-16">
        {!isConnected ? (
          <button
            onClick={handleConnectWallet}
            className="w-full bg-white text-green-600 font-bold py-4 px-6 rounded-full text-lg shadow-lg hover:bg-gray-100 transition-all duration-200 transform hover:scale-105"
          >
            🦍 Connect Wallet to Play
          </button>
        ) : (
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4"></div>
            <p className="text-lg font-semibold">Logging in...</p>
          </div>
        )}
        
        <p className="text-sm mt-4 text-center opacity-80">
          Connect your wallet to start earning rewards by tapping!
        </p>
      </div>

      <div className="text-center">
        <p className="text-sm">© Drishticoin.com</p>
      </div>
    </div>
  );
};

export default Login;
