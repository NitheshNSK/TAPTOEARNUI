import { useEffect, useState } from "react";
import { useAccount, useDisconnect } from "wagmi";
import { useAppKit } from "@reown/appkit/react";
import { truncateAddress } from "../utils/addressUtils";
import WalletListener from "./WalletListener";
import { fetchProfile, fetchLevelConfigs } from "../api/user";
import { useUserStore } from "../stores/useUserStore";
import useAuthStore from "../stores/useAuthStore";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

const HeaderBar = () => {
  const { isConnected, address } = useAccount();
  const { disconnect } = useDisconnect();
  const {  } = useAppKit();
  const [menuOpen, setMenuOpen] = useState(false);
  const { profile, levels, setProfile, setLevels } = useUserStore();
  const { logout, isAuthenticated } = useAuthStore();
  const displayAddress = address ? truncateAddress(address) : "Guest";
  const navigate = useNavigate();
  useEffect(() => {
    if (!isConnected || profile) return;

    fetchProfile().then(setProfile).catch(console.error);
    fetchLevelConfigs().then(setLevels).catch(console.error);
  }, [isConnected]);  
  
  // Handle logout
  const handleLogout = async () => {
    try {
      // Clear user profile data
      setProfile(null);
      
      // Disconnect wallet
      await disconnect();
      
      // Clear auth store and localStorage
      logout();
      
      // Show success message
      toast.success("📦 Logged out successfully!");
      
      // Navigate to login page
      navigate("/", { replace: true });
      
      console.log("✅ Logout completed");
    } catch (error) {
      console.error("❌ Logout error:", error);
      toast.error("Error during logout. Please try again.");
    }
  };

  const currentLevel = levels.find((lvl) => lvl.level === profile?.level);
  const nextLevel = levels.find(
    (lvl) => lvl.level === (profile?.level || 0) + 1
  );
  const progress =
    currentLevel && nextLevel
      ? Math.min(
          (((profile?.totalTaps ?? 0) - currentLevel.tapsRequired) /
            (nextLevel.tapsRequired - currentLevel.tapsRequired)) *
            100,
          100
        )
      : 0;

  return (
    <div className="relative h-50 w-full bg-gradient-to-b from-[#0b1a0b] to-[#122912] text-white pt-4 pb-6 rounded-b-xl shadow-md">
      <div className="absolute top-0 left-0 w-screen">
        <img src="/Vector 1.png" alt="bg" className="w-full object-fill h-25" />
      </div>

      <div className="absolute flex justify-between z-10 items-center text-sm font-medium w-full px-4">
        <WalletListener />
        <appkit-button />
        <div
          className="text-2xl cursor-pointer"
          onClick={() => setMenuOpen(true)}
        >
          <img src="/fi-bs-apps.png" alt="apps" />
        </div>
      </div>

      <div className="relative top-[25px] flex items-center justify-center w-full">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full border-2 border-green-500 overflow-hidden">
            <img
              src="/small-logo.jpg"
              alt="Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-sm mt-2 font-akshar font-semibold ml-2">
            {displayAddress}
          </p>
        </div>
      </div>

      <div className="relative top-[10px] flex items-center justify-between">
        <div className="py-2 flex flex-col items-center w-[100px]">
          <img className="absolute" src="/Vector 3.png" alt="" />
          <div className="z-10 pt-2 flex flex-col items-start justify-center">
            <img src="/charity.png" alt="Donate" className="w-10 h-10" />
            <p className="text-xs mt-1 font-akshar">Donate</p>
          </div>
        </div>
        <div onClick={()=>navigate("/options")} className="py-2 flex flex-col items-center w-[100px]">
          <img className="absolute" src="/Vector 2.png" alt="" />
          <div className="z-10 pt-2 flex flex-col items-center justify-center">
            <img src="/setting.png" alt="Options" className="w-10 h-10" />
            <p className="text-xs mt-1 font-akshar">Options</p>
          </div>
        </div>
      </div>

      {profile && (
        <div className="relative flex flex-col items-center mt-3">
          <p className="text-xs font-semibold font-akshar">
            LVL {profile.level}
          </p>
          <div className="w-3/4 bg-[#1b3a1b] h-2.5 rounded-full mt-1 overflow-hidden">
            <div
              className="bg-green-400 h-full"
              style={{ width: `${progress.toFixed(1)}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Overlay + Slide-in Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black bg-opacity-40"
            onClick={() => setMenuOpen(false)}
          ></div>

          {/* Sidebar */}
          <div className="relative w-[70vw] sm:w-[20vw] max-w-xs bg-[#0f1d0f] border-r border-green-700 text-white h-full p-4 sidebar-slide-in">
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-2 right-2 text-white text-xl font-bold"
            >
              ×
            </button>
            <h2 className="font-bold text-2xl mb-4">Menu</h2>
            <ul className="space-y-3 text-lg font-akshar">
              <li>
                <span
                  onClick={() => {
                    navigate("/home");
                    setMenuOpen(false);
                  }}
                >
                  Home
                </span>
              </li>
              <li>
                <span
                  onClick={() => {
                    navigate("/earnings");
                    setMenuOpen(false);
                  }}
                >
                  Earnings
                </span>
              </li>
              <li>
                <span
                  onClick={() => {
                    navigate("/referral");
                    setMenuOpen(false);
                  }}
                >
                   Referral
                </span>
              </li>
              <li>
                <span
                  onClick={() => {
                    navigate("/community");
                    setMenuOpen(false);
                  }}
                >
                   Community
                </span>
              </li>
              <li>
                <span
                  onClick={() => {
                    navigate("/info");
                    setMenuOpen(false);
                  }}
                >
                   Info
                </span>
              </li>
              <li>
                <span
                  onClick={() => {
                    navigate("/withdraw");
                    setMenuOpen(false);
                  }}
                >
                   Withdraw
                </span>
              </li>
              <li className="border-t border-green-700 pt-3">
                <span
                  onClick={() => {
                    handleLogout();
                    setMenuOpen(false);
                  }}
                  className="text-red-400 hover:text-red-300 cursor-pointer"
                >
                  🚪 Logout
                </span>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeaderBar;
