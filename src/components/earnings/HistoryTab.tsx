import React, { useEffect, useState } from 'react';
import { fetchWithdrawHistory } from '../../api/user';
import { formatDistanceToNow } from 'date-fns';

type WithdrawHistoryItem = {
  _id: string;
  wallet: string;
  withdrawalRequest: number;
  finalUserAmount: number;
  charityFee: number;
  liquidityFee: number;
  platformFee: number;
  approved: boolean;
  approvedAt?: string;
  timestamp: string;
  status: 'approved' | 'pending' | 'failed';
};

const HistoryTab = () => {
  const [history, setHistory] = useState<WithdrawHistoryItem[]>([]);

  useEffect(() => {
    fetchWithdrawHistory()
      .then(setHistory)
      .catch((err) => {
        console.error('Failed to fetch history', err);
      });
  }, []);

  return (
    <div className="flex flex-col gap-3 font-alatsi">
      {history.length === 0 ? (
        <p className="text-center text-sm text-gray-400">No withdrawal history found.</p>
      ) : (
        history?.map((tx) => {
          const isSuccess = tx.approved || tx.status === 'approved';
          const statusLabel = isSuccess
            ? 'Success'
            : tx.status === 'pending'
            ? 'Pending'
            : 'Failed';

          const statusColor = isSuccess
            ? 'text-green-300'
            : tx.status === 'pending'
            ? 'text-yellow-400'
            : 'text-red-400';

          return (
            <div
              key={tx._id}
              className={`flex items-start justify-between px-4 py-3 rounded-xl border ${
                isSuccess
                  ? 'bg-gradient-to-b from-[#0E1F04] via-[#001100] to-[#000C00] border-[#4FE34F33]'
                  : 'bg-gradient-to-b from-[#1E201D] to-[#1E201D] border-[#4FE34F33]'
              }`}
            >
              <div className="flex flex-col">
                <span className={`capitalize font-bold ${statusColor}`}>{statusLabel}</span>
                <span className="text-xs mt-0.5">
                  Requested: {tx.withdrawalRequest} $DRISHTI
                </span>
                <span className="text-xs">Received: {tx.finalUserAmount} $DRISHTI</span>
                <span className="text-[10px] text-gray-400 mt-0.5">
                  {formatDistanceToNow(new Date(tx.timestamp), { addSuffix: true })}
                </span>
              </div>

              <div className="text-xs text-right space-y-0.5">
                <div className="text-gray-400">Fees:</div>
                <div>Charity: {tx.charityFee}</div>
                <div>LP: {tx.liquidityFee}</div>
                <div>Platform: {tx.platformFee}</div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default HistoryTab;
