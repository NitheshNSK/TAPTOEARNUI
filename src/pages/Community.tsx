//import React from 'react';
import HeaderBar from '../components/HeaderBar';
import BottomNav from '../components/BottomNav';

const platforms = [
  {
    name: 'Facebook',
    icon: '/fb.png',
    button: 'Join',
    description: 'Like our page and join the community to stay informed about updates, events, and giveaways.',
  },
  {
    name: 'X',
    icon: '/x.png',
    button: 'Follow',
    description: 'Follow us on X for the latest news, announcements, and token drops. Get rewarded with 200 $Drishti Tokens instantly!',
  },
  {
    name: 'Instagram',
    icon: '/insta.png',
    button: 'Follow',
    description: 'Follow us on Instagram for community highlights. Claim your 200 $Drishti Tokens after joining!',
  },
  {
    name: 'LinkedIn',
    icon: '/linkedin.png',
    button: 'Connect',
    description: 'Connect with us on LinkedIn and be part of our professional blockchain journey. Join now and receive 200 $Drishti Tokens as a welcome gift!',
  },
  {
    name: 'Telegram',
    icon: '/telegram.png',
    button: 'Join',
    description: 'Join our Telegram channel for news, support, and token alerts. Get 200 $Drishti Tokens for being part of our growing community!',
  },
  {
    name: 'Telegram',
    icon: '/yt.png',
    button: 'Join',
    description: 'Join our Telegram channel for news, support, and token alerts. Get 200 $Drishti Tokens for being part of our growing community!',
  },
  {
    name: 'Telegram',
    icon: '/discord.png',
    button: 'Join',
    description: 'Join our Telegram channel for news, support, and token alerts. Get 200 $Drishti Tokens for being part of our growing community!',
  },
];

const Community = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f1d0f] to-[#1b331b] text-white pb-24">
      <HeaderBar />

      <h2 className="text-center text-green-400 text-xl font-bold mt-6 font-alatsi">Join and Earn Rewards</h2>

      <div className="mt-6 px-4 space-y-4">
        {platforms.map((platform, idx) => (
          <div key={idx} className="bg-[#0f1d0f] border border-green-700 rounded-xl p-4 flex items-center justify-center gap-4">
            <img src={platform.icon} alt={platform.name} className="w-10 h-10 mt-1" />
            <div className="flex items-center">
              <p className="text-sm font-poppins">{platform.description}</p>
              <button className=" px-4 py-2 bg-gradient-to-b from-[#4FE34F] to-[#263326] rounded-full text-white text-sm font-semibold">
                {platform.button}
              </button>
            </div>
          </div>
        ))}
      </div>

      <BottomNav />
    </div>
  );
};

export default Community;
