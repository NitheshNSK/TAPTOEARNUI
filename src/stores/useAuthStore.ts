import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  wallet: string | null;
  token: string | null;
  isAuthenticated: boolean;
  setWallet: (wallet: string) => void;
  setToken: (token: string) => void;
  logout: () => void;
  initializeAuth: () => void;
}

const useAuthStore = create<AuthState>(
  persist(
    (set, get) => ({
      wallet: null,
      token: null,
      isAuthenticated: false,
      
      setWallet: (wallet) => {
        set({ wallet });
        localStorage.setItem("wallet", wallet);
      },
      
      setToken: (token) => {
        set({ token, isAuthenticated: true });
        localStorage.setItem("token", token);
      },
      
      logout: () => {
        // Clear Zustand store
        set({ wallet: null, token: null, isAuthenticated: false });
        
        // Clear localStorage
        localStorage.removeItem("token");
        localStorage.removeItem("wallet");
        localStorage.removeItem("auth-store"); // Clear persisted Zustand state
        
        // Clear any other game-related data
        localStorage.removeItem("user-profile");
        
        console.log("✅ User logged out successfully");
      },
      
      initializeAuth: () => {
        const storedToken = localStorage.getItem("token");
        const storedWallet = localStorage.getItem("wallet");
        
        if (storedToken && storedWallet) {
          set({ 
            token: storedToken, 
            wallet: storedWallet, 
            isAuthenticated: true 
          });
        }
      },
    }),
    {
      name: "auth-store", // key in localStorage for Zustand persistence
      partialize: (state) => ({ 
        wallet: state.wallet, 
        token: state.token, 
        isAuthenticated: state.isAuthenticated 
      }), // Only persist these fields
    }
  )
);

export default useAuthStore;
