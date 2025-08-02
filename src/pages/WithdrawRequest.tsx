import React, { useEffect, useState } from 'react';
import HeaderBar from '../components/HeaderBar';
import BottomNav from '../components/BottomNav';
import { fetchWithdrawLimits, postWithdrawRequest } from '../api/user';
import { useUserStore } from '../stores/useUserStore';
import { toast } from 'react-hot-toast';

const WithdrawRequest = () => {
  const [amount, setAmount] = useState('');
  const [limits, setLimits] = useState<{ min: number; max: number; fee: number } | null>(null);
  const { profile } = useUserStore();

  useEffect(() => {
    fetchWithdrawLimits()
      .then(setLimits)
      .catch((err) => {
        console.error(err);
        toast.error("Failed to load withdrawal limits");
      });
  }, []);

  const handleSubmit = async () => {
    const amt = parseFloat(amount);
    if (!amt || amt <= 0) return toast.error("Enter a valid amount");
    if (!profile?.wallet) return toast.error("No wallet found");

    try {
      const res = await postWithdrawRequest(amt);
      toast.success(res.message || "Withdrawal requested!");
      setAmount('');
    } catch (err: any) {
      const message = err?.response?.data?.error || "Withdrawal failed";
      toast.error(message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f1d0f] to-[#1b331b] text-white pb-24">
      <HeaderBar />

      <div className="px-4 mt-6">
        <h2 className="text-green-400 text-xl font-bold text-center mb-4">Withdraw Request</h2>

        {/* Display Info */}
        <div className="bg-[#0f1d0f] border border-green-700 rounded-xl p-4 text-sm space-y-2 font-akshar">
          <p><span className="text-green-300">Available Balance:</span> {profile?.rewardBalance?.toFixed(2) ?? '0.00'} $DRISHTI</p>
          <p><span className="text-green-300">Min Withdrawal:</span> {limits?.min ?? '--'} $DRISHTI</p>
          <p><span className="text-green-300">Max Withdrawal:</span> {limits?.max ?? '--'} $DRISHTI</p>
          <p><span className="text-green-300">Fee:</span> {limits?.fee ?? '--'}%</p>
        </div>

        {/* Form */}
        <div className="mt-6 space-y-4">
          <div>
            <label className="block text-sm text-green-400 mb-1">Amount to Withdraw</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-4 py-2 rounded-md bg-[#0f1d0f] border border-green-700 outline-none text-white"
              placeholder={`Min ${limits?.min}, Max ${limits?.max}`}
            />
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-green-500 text-white py-2 rounded-full font-semibold hover:bg-green-600 transition"
          >
            Request Withdrawal
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default WithdrawRequest;
