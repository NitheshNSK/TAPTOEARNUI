import React, { useEffect } from 'react';
import HeaderBar from '../components/HeaderBar';
import BottomNav from '../components/BottomNav';
import TapBody from '../components/TapBody';
import { useSearchParams } from 'react-router-dom';
import { useReferralStore } from '../stores/referralStore';

const Home = () => {
  const [searchParams] = useSearchParams();
  const setReferral = useReferralStore((state) => state.setReferralCode);

  useEffect(() => {
    const ref = searchParams.get("ref");
    if (ref) {
      setReferral(ref);
    }
  }, [searchParams]);
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f1d0f] to-[#1b331b] text-white pb-16">
      <HeaderBar />
      <TapBody/>
      <BottomNav />
    </div>
  );
};

export default Home;
