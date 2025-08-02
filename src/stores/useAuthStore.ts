import { create } from "zustand";

interface AuthState {
  wallet: string | null;
  token: string | null;
  setWallet: (wallet: string) => void;
  setToken: (token: string) => void;
  logout: () => void;
}

const useAuthStore = create<AuthState>((set) => ({
  wallet: null,
  token: null,
  setWallet: (wallet) => set({ wallet }),
  setToken: (token) => set({ token }),
  logout: () => set({ wallet: null, token: null }),
}));

export default useAuthStore;
