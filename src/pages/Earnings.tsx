import React, { useState } from 'react';
import HeaderBar from '../components/HeaderBar';
import BottomNav from '../components/BottomNav';
import EarningTab from '../components/earnings/EarningTab';
import DailyRewardsTab from '../components/earnings/DailyRewardsTab';
import HistoryTab from '../components/earnings/HistoryTab';

const Earnings = () => {
  const [activeTab, setActiveTab] = useState<'earnings' | 'daily' | 'history'>('earnings');

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f1d0f] to-[#1b331b] text-white pb-24">
      <HeaderBar />

      {/* Tab Buttons */}
      <div className="flex justify-center gap-3 mt-4">
        {['earnings', 'daily', 'history'].map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 font-akshar rounded-full text-sm font-semibold ${
              activeTab === tab
                ? 'bg-gradient-to-b from-[#4FE34F] to-[#263326]  text-white'
                : 'bg-black/30 text-gray-300'
            }`}
            onClick={() => setActiveTab(tab as any)}
          >
            {tab === 'earnings' && 'Earnings'}
            {tab === 'daily' && 'Daily Rewards'}
            {tab === 'history' && 'History'}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-4 px-4 py-8">
        {activeTab === 'earnings' && <EarningTab />}
        {activeTab === 'daily' && <DailyRewardsTab />}
        {activeTab === 'history' && <HistoryTab />}
      </div>

      <BottomNav />
    </div>
  );
};

export default Earnings;
