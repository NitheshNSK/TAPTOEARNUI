import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SplashLoader = () => {
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();

  // Simulate asset loading
  useEffect(() => {
    const assets = [
      'public/logo.png',
      'public/Drishti.png',
      'public/game-music.mp3',
      'public/tap.mp3'
    ];

    let loaded = 0;

    const loadAsset = (src: string) => {
      return new Promise<void>((resolve) => {
        const ext = src.split('.').pop();

        if (ext === 'png' || ext === 'jpg' || ext === 'jpeg' || ext === 'webp') {
          const img = new Image();
          img.src = src;
          img.onload = () => resolve();
          img.onerror = () => resolve();
        } else if (ext === 'mp3' || ext === 'wav') {
          const audio = new Audio();
          audio.src = src;
          audio.onloadeddata = () => resolve();
          audio.onerror = () => resolve();
        } else {
          // Fallback for font or unknown
          fetch(src).then(() => resolve()).catch(() => resolve());
        }
      }).then(() => {
        loaded += 1;
        const percent = Math.floor((loaded / assets.length) * 100);
        setProgress(percent);
      });
    };

    Promise.all(assets.map(loadAsset)).then(() => {
      setTimeout(() => navigate('/home'), 500); // navigate after delay
    });
  }, [navigate]);

  return (
    <div className="w-full h-screen flex flex-col justify-between items-center bg-gradient-to-b from-green-400 to-green-600 text-white px-4 py-8">
      <div className="w-full flex justify-center mt-8">
        <img src="public/logo.png" alt="Drishti Coin Logo" className="max-w-[300px] w-2/3 h-auto" />
      </div>
      <div className="w-full flex justify-center mt-20">
        <img src="public/Drishti.png" alt="Drishti Coin Logo" className="max-w-[300px] w-2/3 h-auto" />
      </div>

      <div className="text-center mt-auto mb-8">
        <p className="text-4xl font-bold">{progress}%</p>
        <p className="text-sm mt-4">© Drishticoin.com</p>
      </div>
    </div>
  );
};

export default SplashLoader;
