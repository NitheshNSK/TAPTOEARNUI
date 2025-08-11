//import React from 'react';
import HeaderBar from '../components/HeaderBar';
import BottomNav from '../components/BottomNav';

const GameInfo = () => {
  return (
    <div className="min-h-screen font-poppins bg-gradient-to-b from-[#0f1d0f] to-[#1b331b] text-white pb-24">
      <HeaderBar />

      <h2 className="text-center text-green-400 text-xl font-alatsi font-bold mt-6">Game Information</h2>

      <div className="bg-[#0f1d0f] border border-green-700 rounded-xl p-4 mt-4 mx-4 space-y-4 text-sm leading-relaxed">
        <div>
          <h3 className="text-green-400 font-alatsi  font-bold mb-1">What is Tap to Earn?</h3>
          <p>
            Tap to Earn: <strong>Drishti Quest</strong> is a fun and rewarding casual game where every tap helps you earn real <strong>$DRISHTI</strong> tokens. Whether you're on mobile or desktop, simply tap the button, level up, and grow your crypto wallet!
          </p>
        </div>

        <div>
          <h3 className="text-green-400 font-alatsi font-bold mb-1">How It Works:</h3>
          <ul className="list-disc list-inside space-y-1">
            <li>Login with MetaMask – Secure Web3 wallet login</li>
            <li>Tap to Earn – Each tap gives you energy, which converts to $DRISHTI</li>
            <li>Level Up – Higher levels unlock better rewards</li>
            <li>Stake or Withdraw – Use your tokens to earn more or cash out weekly</li>
            <li>Refer & Earn – Invite friends and earn bonus tokens when they tap</li>
          </ul>
        </div>

        <div>
          <h3 className="text-green-400 font-alatsi font-bold mb-1">Token Utility – $DRISHTI</h3>
          <ul className="list-disc list-inside space-y-1">
            <li>Earned directly from taps</li>
            <li>Stake to earn passive income</li>
            <li>Withdraw (weekly limit applies)</li>
            <li>Used for boosts, upgrades & more (future update)</li>
          </ul>
        </div>

        <div>
          <h3 className="text-green-400 font-alatsi font-bold mb-1">Fair Play & Security</h3>
          <ul className="list-disc list-inside space-y-1">
            <li>Daily tap limits to ensure fairness</li>
            <li>Anti-bot systems with device verification</li>
            <li>Referral system with fraud protection</li>
            <li>Transparent tokenomics and verifiable rewards</li>
          </ul>
        </div>

        <div>
          <h3 className="text-green-400 font-alatsi font-bold mb-1">Staking Pools (Grow Your Earnings)</h3>
          <table className="w-full text-xs border-collapse mt-2">
            <thead>
              <tr className="text-left text-green-300 border-b border-green-700">
                <th className="py-1">Pool</th>
                <th className="py-1">APY</th>
                <th className="py-1">Lock Period</th>
                <th className="py-1">Requirements</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-green-700">
                <td className="py-1">Starter</td>
                <td>2%/week</td>
                <td>3 days</td>
                <td>Open to all</td>
              </tr>
              <tr className="border-b border-green-700">
                <td className="py-1 font-alatsi">Growth</td>
                <td>5%/week</td>
                <td>7 days</td>
                <td>Level 10+</td>
              </tr>
              <tr className="border-b border-green-700">
                <td className="py-1 font-alatsi">Power</td>
                <td>10%/week</td>
                <td>14 days</td>
                <td>Level 20+</td>
              </tr>
              <tr>
                <td className="py-1 font-alatsi">VIP</td>
                <td>15%/week</td>
                <td>30 days</td>
                <td>Invite only</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div>
          <h3 className="text-green-400 font-bold font-alatsi mb-1">Withdrawal Info</h3>
          <ul className="list-disc list-inside space-y-1">
            <li>Withdraw once per 7 days (up to 1000 $DRISHTI)</li>
            <li>Small fee (3%) supports charity, liquidity, and platform upkeep</li>
            <li>Transparent fee breakdown before every withdrawal</li>
          </ul>
        </div>

        <div className="mt-4 font-alatsi  text-sm text-green-300 ">
          Ready to Tap? <br />
          <span className="text-white font-poppins text-start">Join thousands of players tapping, leveling, and earning in a fair Web3-powered ecosystem. The journey starts with a single tap — let’s go!</span>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default GameInfo;
