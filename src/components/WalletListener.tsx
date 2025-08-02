import { useEffect } from "react";
import { useAccount, useDisconnect } from "wagmi";
import useAuthStore from "../stores/useAuthStore";
import { loginWithWallet } from "../api/auth";
import { toast } from "react-hot-toast";

const WalletListener: React.FC = () => {
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();

  const wallet = useAuthStore((state) => state.wallet);
  const token = useAuthStore((state) => state.token);
  const setWallet = useAuthStore((state) => state.setWallet);
  const setToken = useAuthStore((state) => state.setToken);
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    const tryLogin = async () => {
      // 💡 Avoid repeated login attempts
      if (!isConnected || !address || token) return;

      try {
        const newToken = await loginWithWallet(address);
        setWallet(address);
        setToken(newToken);
        toast.success("Logged in successfully");
      } catch (err) {
        toast.error("Login failed. Wallet will be disconnected.");
        logout();
        disconnect();
      }
    };

    tryLogin();
  }, [isConnected, address, token]);

  return null;
};

export default WalletListener;
