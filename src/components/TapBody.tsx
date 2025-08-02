import React, { useEffect, useRef, useState } from "react";
import socket from "../socket";
import { toast } from "react-hot-toast";
import useAuthStore from "../stores/useAuthStore";
import { useUserStore } from "../stores/useUserStore";
import LevelUpToast from "./LevelUpToast";
import MultiplierDisplay, {
  type MultiplierDisplayHandle,
} from "./MultiplierDisplay";
import { useSettingsStore } from "../stores/useSettingsStore";
type TapPoint = {
  id: number;
  x: number;
  y: number;
};

const TapBody = () => {
  const [taps, setTaps] = useState<TapPoint[]>([]);
  const [lastTapTime, setLastTapTime] = useState(0);
  const [isPressed, setIsPressed] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);
  const [levelUp, setLevelUp] = useState<number | null>(null);
  const multiplierRef = useRef<MultiplierDisplayHandle>(null);
  const { tapSoundEnabled } = useSettingsStore();
  const token = useAuthStore((state) => state.token);
  const updateProfileStats = useUserStore((state) => state.updateProfileStats);
  const wallet = useAuthStore((state) => state.wallet);
  const { rewardBalance, profile, levels } = useUserStore();
  const currentLevelConfig = levels.find((lvl) => lvl.level === profile?.level);
  const multiplier = currentLevelConfig?.rewardMultiplier ?? 1;
  const tapSoundRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    tapSoundRef.current = new Audio("/tap.mp3");
  }, []);
  useEffect(() => {
    socket.on("limit_reached", () => {
      toast.error("🚫 Tap limit reached!");
      setIsBlocked(true);
    });

    socket.on("update_stats", (data) => {
      console.log("Balance updated:", data);
      updateProfileStats({
        rewardBalance: data.rewardBalance,
        totalTaps: data.totalTaps,
        dailyTapsLeft: data.dailyTapsLeft,
        level: data.level,
        lastTapReset: data.nextReset,
      });
    });

    socket.on("level_up", (data: { newLevel: number }) => {
      console.log(data);
      setLevelUp(data.newLevel);
      //toast.success(`🎉 Level Up! You're now Level ${data.newLevel}`);
    });

    socket.on("error", (msg: string) => {
      toast.error(`Error: ${msg}`);
    });

    return () => {
      socket.off("limit_reached");
      socket.off("update_stats");
      socket.off("level_up");
      socket.off("error");
    };
  }, []);

  const handleTap = (e: React.MouseEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (now - lastTapTime < 10 || isBlocked) return;

    if (!wallet || !token) {
      toast.error("🦊 Please connect your wallet first!");
      return;
    }

    setLastTapTime(now);
    const container = e.currentTarget.getBoundingClientRect();
    const centerX = e.clientX - container.left;
    const centerY = e.clientY - container.top;
    const radius = 400;
    const newTaps: TapPoint[] = Array.from({ length: 5 }, (_, i) => {
      const angle = Math.random() * 2 * Math.PI; // random angle
      const r = Math.random() * radius; // random distance within radius
      const offsetX = Math.cos(angle) * r;
      const offsetY = Math.sin(angle) * r;

      return {
        id: now + i,
        x: centerX + offsetX,
        y: centerY + offsetY,
      };
    });

    setTaps((prev) => [...prev, ...newTaps]);
    setIsPressed(true);

    setTimeout(() => setIsPressed(false), 100);
    setTimeout(() => {
      setTaps((prev) =>
        prev.filter((tap) => !newTaps.some((nt) => nt.id === tap.id))
      );
    }, 1000);

    if (tapSoundEnabled && tapSoundRef.current) {
      tapSoundRef.current.currentTime = 0;
      tapSoundRef.current.play();
    }
    socket.emit("tap", { token });
    multiplierRef.current?.triggerZoom();
  };

  return (
    <div className="w-full flex flex-col items-center justify-center px-4 text-white mt-4">
      <div className="flex items-center space-x-2 text-white text-3xl font-bold mb-6">
        <img src="/Drishti.png" alt="coin" className="w-8 h-8" />
        <span className="font-alatsi">{rewardBalance.toFixed(8)}</span>
        <MultiplierDisplay multiplier={multiplier} ref={multiplierRef} />
      </div>

      <div
        onClick={handleTap}
        className={`relative bg-[#0c1a0c] rounded-2xl border border-green-900 w-full max-w-sm aspect-square flex items-center justify-center overflow-hidden cursor-pointer select-none ${
          isPressed ? "opacity-90" : ""
        }`}
        style={{
          userSelect: "none",
          WebkitUserSelect: "none",
          WebkitTouchCallout: "none",
          WebkitTapHighlightColor: "transparent",
        }}
      >
        <img
          src="/tapbody.png"
          alt="tap coin"
          className={`w-48 h-48 sm:w-60 sm:h-60 md:w-64 md:h-64 object-contain transition-transform duration-100 ease-out pointer-events-none ${
            isPressed ? "scale-95" : "scale-100"
          }`}
          draggable={false}
        />

        {taps.map((tap, index) => (
          <span
            key={tap.id}
            className={`absolute text-white font-bold animate-fade-up pointer-events-none z-10 ${
              index % 5 === 0 ? "text-2xl" : "text-lg"
            }`}
            style={{
              top: tap.y,
              left: tap.x,
              transform: "translate(-50%, -50%)",
              userSelect: "none",
            }}
          >
            +1
          </span>
        ))}
      </div>
      {levelUp && (
        <LevelUpToast level={levelUp} onClose={() => setLevelUp(null)} />
      )}
    </div>
  );
};

export default TapBody;
