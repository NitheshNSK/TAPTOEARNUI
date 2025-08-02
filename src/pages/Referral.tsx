import React, { useEffect, useState } from 'react';
import HeaderBar from '../components/HeaderBar';
import BottomNav from '../components/BottomNav';
import { QRCodeCanvas } from 'qrcode.react';
import api from '../api/api';
import toast from 'react-hot-toast';

const Referral = () => {
  const [referralCode, setReferralCode] = useState('');
  const [referralEarnings, setReferralEarnings] = useState(0);

  useEffect(() => {
    const fetchReferralData = async () => {
      try {
        const res = await api.get('/rewards/referral');
        setReferralCode(res.data.referralCode);
        setReferralEarnings(res.data.totalBonus);
      } catch (err) {
        console.error('Failed to load referral data:', err);
      }
    };

    fetchReferralData();
  }, []);

  const referralLink = `https://drishticoin.com/referral/${referralCode}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f1d0f] to-[#1b331b] text-white pb-24">
      <HeaderBar />

      <div className='flex flex-col px-2'>
        {/* Total Earnings */}
        <div className="text-center mt-6">
          <p className="text-green-400 text-sm font-bold">Your Total Referral Earnings</p>
          <div className="flex items-center justify-center mt-2 space-x-2 text-3xl font-extrabold">
            <img src="/Drishti.png" alt="coin" className="w-8 h-8" />
            <span>{referralEarnings}</span>
          </div>
        </div>

        {/* QR and Share Section */}
        <div className="flex flex-row sm:flex-row items-center justify-between bg-[#0f1d0f] rounded-xl p-4 mt-6 gap-4">
          <div className="bg-black p-2 rounded-xl">
            <QRCodeCanvas
              value={referralLink}
              size={128}
              bgColor="#000000"
              fgColor="#ffffff"
              level="H"
              includeMargin={true}
            />
          </div>
          <div className="flex flex-col items-start sm:items-start text-center sm:text-left flex-1">
            <p className="text-4xl font-alatsi font-bold mb-1">Scan Me !</p>
            <p className="text-xs font-poppins text-start text-gray-300 mb-2">
              Earn 200 $Drishti Tokens for every friend you refer.
            </p>
            <button
              onClick={() => {
                navigator.clipboard.writeText(referralLink);
                alert('Referral link copied!');
              }}
              className="bg-gradient-to-b from-[#4FE34F] to-[#263326] text-white px-4 py-2 rounded-full text-xs font-semibold"
            >
              Share Now
            </button>
          </div>
        </div>

        {/* Referral Link */}
        <div className="mt-6 flex bg-[#0f1d0f] py-2 items-center justify-between px-2 gap-3 border border-green-700 rounded-lg">
          <label className="block text-green-400 font-alatsi font-bold text-md mb-1">Referral Link</label>
          <div className="flex items-center bg-[#0f1d0f] border border-green-700 rounded-full overflow-hidden">
            <input
              type="text"
              readOnly
              value={referralLink}
              className="flex-1 px-4 py-1.5 bg-transparent text-white text-xs outline-none"
            />
          
          </div>
          <img  onClick={() => {
                navigator.clipboard.writeText(referralLink);
                toast.success('Referral link copied!');
              }} src="/copy-vector.png" className='h-7 w-7' alt="" />
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Referral;
