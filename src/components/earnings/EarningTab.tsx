import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import api from "../../api/api";
import { useUserStore } from "../../stores/useUserStore";
type Milestone = {
  milestone: number;
  reward: number;
  claimed: boolean;
};

const EarningTab = () => {
  const [milestones, setMilestones] = useState<Milestone[]>([]);
   const { profile, updateProfileStats } = useUserStore(); 
 const claimMilestoneReward = async (milestone: number) => {
    try {
      const res = await api.post("/rewards/earnings/claim", { milestone });
      toast.success(`🎉 Claimed ${res.data.reward} coins!`);

      // Refresh milestone list
      const updated = await api.get("/rewards/earnings");
      setMilestones(updated.data.milestones);

      // Also update local profile balance
      if (profile) {
        updateProfileStats({
          rewardBalance: profile.rewardBalance + res.data.reward,
        });
      }
    } catch (err) {
      toast.error("Claim failed.");
      console.error(err);
    }
  };

  useEffect(() => {
    const fetchMilestones = async () => {
      try {
        const res = await api.get("/rewards/earnings");
        setMilestones(res.data.milestones);
      } catch (err) {
        console.error("Failed to fetch earnings", err);
        toast.error("Failed to load earnings rewards.");
      }
    };

    fetchMilestones();
  }, []);

 return (
  <div className="flex flex-col gap-4">
    {milestones.map((level, idx) => {
      const userTaps = profile?.totalTaps || 0;

      const status: "claim" | "tap" | "lock" = level.claimed
        ? "lock"
        : userTaps >= level.milestone
        ? "claim"
        : "tap";

      return (
        <div
          key={idx}
          className={`rounded-xl p-4 border ${
            status === "lock"
              ? "bg-black/10 text-gray-400 border-gray-700"
              : "bg-[#0f1d0f] border-green-700"
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold font-alatsi">Milestone: {level.milestone}</p>
              {status !== "lock" && (
                <p className="text-xs text-green-400 font-alatsi">
                  {userTaps} / {level.milestone} Taps
                </p>
              )}
            </div>

            {status === "claim" && (
              <button
                className="px-4 py-2 font-akshar rounded-full bg-gradient-to-b from-[#4FE34F] to-[#263326] text-white text-sm font-bold"
                onClick={() => claimMilestoneReward(level.milestone)}
              >
                Claim Now
              </button>
            )}

            {status === "tap" && (
              <button
                className="px-4 py-2 font-akshar rounded-full bg-gradient-to-b from-[#F4C106] to-[#104F10] text-white text-sm font-bold"
                onClick={() => toast("Keep tapping to reach this milestone!")}
              >
                Tap Now
              </button>
            )}

            {status === "lock" && (
              <button className="px-4 py-1 font-akshar rounded-full bg-black/40 text-gray-500 text-sm">
                ✔ Claimed
              </button>
            )}
          </div>
        </div>
      );
    })}
  </div>
);

};

export default EarningTab;
