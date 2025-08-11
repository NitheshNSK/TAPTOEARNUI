import { useReferralStore } from "../stores/referralStore";
import api from "./api";

export const loginWithWallet = async (wallet: string): Promise<string> => {
  const { referralCode } = useReferralStore.getState();
  
  const response = await api.post<{ token: string }>("/auth/login", { wallet, referralCode });
  const token = response.data.token;

  // Return token - the store will handle storage
  return token;
};
