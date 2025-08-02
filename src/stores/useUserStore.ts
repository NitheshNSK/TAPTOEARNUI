import { create } from "zustand";

interface Profile {
  wallet: string;
  level: number;
  totalTaps: number;
  dailyTapsLeft: number;
  rewardBalance: number;
  lastTapReset: string;
}

interface LevelConfig {
  level: number;
  tapsRequired: number;
  rewardMultiplier: number;
}

interface State {
  profile: Profile | null;
  levels: LevelConfig[];
  rewardBalance: number;
  setProfile: (profile: Profile) => void;
  setLevels: (levels: LevelConfig[]) => void;
  updateProfileStats: (stats: Partial<Profile>) => void;
  setRewardBalance: (val: number) => void;
}

export const useUserStore = create<State>((set) => ({
  profile: null,
  levels: [],
  rewardBalance: 0,
  setProfile: (profile) =>
    set({ profile, rewardBalance: profile.rewardBalance }),
  setLevels: (levels) => set({ levels }),
  updateProfileStats: (stats) =>
    set((state) => ({
      profile: { ...state.profile!, ...stats },
      rewardBalance: stats.rewardBalance ?? state.rewardBalance,
    })),
  setRewardBalance: (val) => set({ rewardBalance: val }),
}));

export interface UserProfile {
  wallet: string;
  rewardBalance: number;
  // other fields
}

interface UserStore {
  profile: UserProfile | null;
  setProfile: (p: UserProfile) => void;
  // ...
}