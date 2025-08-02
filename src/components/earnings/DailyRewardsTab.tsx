import React, { useEffect, useState } from "react";
import api from "../../api/api"; // Axios instance with token
import { toast } from "react-hot-toast";
import { useUserStore } from "../../stores/useUserStore";

type DailyDay = {
  day: number;
  isToday: boolean;
  rewardAmount: number;
  claimed: boolean;
  claimedAt: string | null;
};

const DailyRewardsTab = () => {
  const [days, setDays] = useState<DailyDay[]>([]);
  const [todayIndex, setTodayIndex] = useState<number | null>(null);
const { profile, updateProfileStats } = useUserStore();

  useEffect(() => {
    const fetchDailyRewards = async () => {
      try {
        const res = await api.get("/rewards/daily");
        setDays(res.data.days);
        setTodayIndex(res.data.today);
      } catch (err) {
        console.error("Failed to load daily rewards", err);
        toast.error("Failed to load daily rewards");
      }
    };

    fetchDailyRewards();
  }, []);

const claimTodayReward = async () => {
  try {
    const res = await api.post("/rewards/daily/claim");
    toast.success(`🎉 Claimed ${res.data.rewardAmount} coins!`);

    // Update Zustand rewardBalance
    if (profile) {
      updateProfileStats({
        rewardBalance: profile.rewardBalance + res.data.rewardAmount,
      });
    }

    // Refresh daily rewards
    const refreshed = await api.get("/rewards/daily");
    setDays(refreshed.data.days);
    setTodayIndex(refreshed.data.today);
  } catch (err) {
    toast.error("Failed to claim reward");
    console.error(err);
  }
};


  const getStatus = (day: DailyDay): "claimed" | "claim" | "expired" | "upcoming" => {
    if (day.claimed) return "claimed";
    if (day.isToday) return "claim";
    if (day.day < todayIndex!) return "expired";
    return "upcoming";
  };

  return (
    <div className="grid grid-cols-3 gap-4">
      {days.map((day, idx) => {
        const status = getStatus(day);

        return (
          <div
            key={idx}
            className="flex font-alatsi flex-col items-center justify-center bg-[#0f1d0f] rounded-xl py-4 border border-green-800"
          >
            <p className="text-lg font-alatsi font-bold mb-2">Day {day.day + 1}</p>
            <img src="/Drishti.png" alt="coin" className="w-10 h-10 mb-2" />
            <button
              className={`px-3 py-0.5 text-xs rounded-full font-semibold ${
                status === "claimed"
                  ? "bg-gray-500 text-white"
                  : status === "expired"
                  ? "bg-red-500 text-white"
                  : status === "claim"
                  ? "bg-green-500 text-white"
                  : "bg-black/30 text-gray-400"
              }`}
              disabled={status !== "claim"}
              onClick={claimTodayReward}
            >
              {status === "claimed"
                ? "Claimed"
                : status === "expired"
                ? "Expired"
                : status === "claim"
                ? "Claim"
                : day.rewardAmount}
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default DailyRewardsTab;
