//import React from 'react';

const Preloader = () => {
  return (
    <div className="w-full h-screen flex flex-col justify-between items-center bg-gradient-to-b from-green-400 to-green-600 text-white px-4 py-8">
      <div className="w-full flex justify-center mt-8">
        <img src="public/logo.png" alt="Drishti Coin Logo" className="max-w-[300px] w-2/3 h-auto" />
      </div>
      <div className="w-full flex justify-center mt-20">
        <img src="public/Drishti.png" alt="Drishti Coin Logo" className="max-w-[300px] w-2/3 h-auto" />
      </div>

      <div className="text-center mt-auto mb-8">
        <p className="text-4xl font-bold">98%</p>
        <p className="text-sm mt-4">© Drishticoin.com</p>
      </div>
    </div>
  );
};

export default Preloader;
