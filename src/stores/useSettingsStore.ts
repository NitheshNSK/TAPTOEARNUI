// stores/useSettingsStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SettingsState {
  tapSoundEnabled: boolean;
  musicEnabled: boolean;
  setTapSoundEnabled: (value: boolean) => void;
  setMusicEnabled: (value: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      tapSoundEnabled: true,
      musicEnabled: true,
      setTapSoundEnabled: (value) => set({ tapSoundEnabled: value }),
      setMusicEnabled: (value) => set({ musicEnabled: value }),
    }),
    {
      name: "game-settings", // key in localStorage
    }
  )
);
