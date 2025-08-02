// components/LevelUpToast.tsx
import React, { useEffect } from "react";
import "./LevelUpToast.css"; // import animation styles

type Props = {
  level: number;
  onClose: () => void;
};

const LevelUpToast: React.FC<Props> = ({ level, onClose }) => {
  useEffect(() => {
    const timeout = setTimeout(() => {
      onClose();
    }, 3000); // Auto-dismiss after 3s

    return () => clearTimeout(timeout);
  }, [onClose]);

  return (
    <div className="level-up-toast">
      <img src="/level-up-badge.webp" alt="Level Up" className="toast-image" />
      <p className="toast-text">Level {level} Reached!</p>
    </div>
  );
};

export default LevelUpToast;
