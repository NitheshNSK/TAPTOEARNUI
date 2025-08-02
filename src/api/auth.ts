import { useReferralStore } from "../stores/referralStore";
import useAuthStore from "../stores/useAuthStore";
import api from "./api";

export const loginWithWallet = async (wallet: string): Promise<string> => {
  const { referralCode } = useReferralStore.getState();
  const { setToken } = useAuthStore.getState(); // Zustand store action
  const response = await api.post<{ token: string }>("/auth/login", { wallet, referralCode });

  const token = response.data.token;

  // ✅ Store in Zustand
  setToken(token);

  // ✅ Store in LocalStorage
  localStorage.setItem("token", token);

  return token;
};
