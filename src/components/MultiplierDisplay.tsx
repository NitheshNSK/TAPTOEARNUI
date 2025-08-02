import React, { forwardRef, useImperativeHandle, useState } from "react";
import "./MultiplierDisplay.css";

type Props = {
  multiplier: number;
};

export type MultiplierDisplayHandle = {
  triggerZoom: () => void;
};

const MultiplierDisplay = forwardRef<MultiplierDisplayHandle, Props>(
  ({ multiplier }, ref) => {
    const [zooming, setZooming] = useState(false);

    useImperativeHandle(ref, () => ({
      triggerZoom() {
        setZooming(true);
        setTimeout(() => setZooming(false), 300);
      },
    }));

    return (
      <span className={`multiplier-text ${zooming ? "zoom" : ""}`}>
        x{multiplier}
      </span>
    );
  }
);

export default MultiplierDisplay;
