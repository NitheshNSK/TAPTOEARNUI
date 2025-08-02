// store/referralStore.ts
import { create } from "zustand";

interface ReferralState {
  referralCode: string | null;
  setReferralCode: (code: string) => void;
  clearReferralCode: () => void;
}

export const useReferralStore = create<ReferralState>((set) => ({
  referralCode: null,
  setReferralCode: (code) => set({ referralCode: code }),
  clearReferralCode: () => set({ referralCode: null }),
}));
