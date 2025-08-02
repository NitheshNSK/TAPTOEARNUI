import { useSettingsStore } from "../stores/useSettingsStore";
import HeaderBar from "../components/HeaderBar";
import BottomNav from "../components/BottomNav";

const OptionsPage = () => {
  const {
    tapSoundEnabled,
    musicEnabled,
    setTapSoundEnabled,
    setMusicEnabled,
  } = useSettingsStore();

  return (
    <div className="min-h-screen bg-[#0f1d0f] text-white font-akshar">
      <HeaderBar />
      <h1 className="text-2xl font-bold mb-6 mt-4">Game Options</h1>

      <div className="space-y-6 p-4">
        {/* Tap Sound Toggle */}
        <div className="flex items-center justify-between border-b border-green-800 pb-4">
          <span>🎵 Enable Tap Sound</span>
          <div
            className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition ${
              tapSoundEnabled ? "bg-green-500" : "bg-gray-500"
            }`}
            onClick={() => setTapSoundEnabled(!tapSoundEnabled)}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                tapSoundEnabled ? "translate-x-6" : "translate-x-0"
              }`}
            ></div>
          </div>
        </div>

        {/* Background Music Toggle */}
        <div className="flex items-center justify-between border-b border-green-800 pb-4">
          <span>🎼 Enable Background Music</span>
          <div
            className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition ${
              musicEnabled ? "bg-green-500" : "bg-gray-500"
            }`}
            onClick={() => setMusicEnabled(!musicEnabled)}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                musicEnabled ? "translate-x-6" : "translate-x-0"
              }`}
            ></div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default OptionsPage;
