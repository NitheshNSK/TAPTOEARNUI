import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const BottomNav = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const tabs = [
    { path: '/home', name: 'home' },
    { path: '/earnings', name: 'earnings' },
    { path: '/referral', name: 'team' },
    { path: '/info', name: 'info' },
  ];

  return (
    <div className="fixed bottom-0 w-full bg-[#0b1a0b] text-white flex justify-around items-center py-4 rounded-t-2xl shadow-md z-50">
      {tabs.map((tab) => {
        const isActive = location.pathname === tab.path;
        return (
          <button
            key={tab.path}
            onClick={() => navigate(tab.path)}
            className={`relative flex items-center justify-center ${
              isActive ? 'bg-gradient-to-b from-[#091509] to-[#175617] border border-[#175617] text-white w-12 h-12 rounded-xl' : ''
            }`}
          >
            {/* Placeholder for icon/image */}
            <span
              className={`text-xl ${
                isActive ? '' : 'text-gray-400'
              }`}
            >
              {/* You will replace these spans with actual images/icons */}
              {tab.name === 'home' && <img className='w-5 h-5' src='./Home.png'/>}
              {tab.name === 'earnings' && <img className='w-5 h-5' src='./doller_icon_selection.png'/>}
              {tab.name === 'team' && <img className=' h-5' src='./referal_selection.png'/>}
              {tab.name === 'info' && <img className='w-5 h-5' src='./info_icon_selection.png'/>}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default BottomNav;
