import { useEffect } from "react";
import { useAccount, useDisconnect } from "wagmi";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../stores/useAuthStore";
import { useUserStore } from "../stores/useUserStore";
import { loginWithWallet } from "../api/auth";
import { toast } from "react-hot-toast";

const WalletListener: React.FC = () => {
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const navigate = useNavigate();

  const { token, isAuthenticated, setWallet, setToken, logout } = useAuthStore();
  const { setProfile } = useUserStore();

  // Handle wallet connection and login
  useEffect(() => {
    const tryLogin = async () => {
      // Skip if already authenticated or wallet not connected
      if (!isConnected || !address || isAuthenticated) return;

      try {
        console.log("🔄 Attempting wallet login...");
        const newToken = await loginWithWallet(address);
        
        setWallet(address);
        setToken(newToken);
        
        toast.success("🎉 Logged in successfully!");
        console.log("✅ Login successful");
        
      } catch (err: any) {
        console.error("❌ Login failed:", err);
        toast.error("Login failed. Please try again.");
        
        // Clean up on login failure
        logout();
        disconnect();
      }
    };

    tryLogin();
  }, [isConnected, address, isAuthenticated]);

  // Handle wallet disconnection
  useEffect(() => {
    if (!isConnected && isAuthenticated) {
      console.log("🔌 Wallet disconnected, logging out...");
      
      // Clear all user data
      logout();
      setProfile(null);
      
      toast.error("Wallet disconnected. Please reconnect.");
      
      // Redirect to login page
      navigate("/", { replace: true });
    }
  }, [isConnected, isAuthenticated, logout, setProfile, navigate]);

  return null;
};

export default WalletListener;
