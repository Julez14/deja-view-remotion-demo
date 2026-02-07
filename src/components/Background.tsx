import React from "react";
import { AbsoluteFill } from "remotion";
import { Colors, GRID_SIZE } from "../constants";

export const Background: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: Colors.background }}>
      {/* Avoid CSS `background-image` (can flicker in Remotion). Use an SVG pattern instead. */}
      <AbsoluteFill style={{ opacity: 0.35, pointerEvents: "none" }}>
        <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="none">
          <defs>
            <pattern
              id="dot-grid"
              width={GRID_SIZE}
              height={GRID_SIZE}
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r="1" fill={Colors.grid} />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dot-grid)" />
        </svg>
      </AbsoluteFill>
      {children}
    </AbsoluteFill>
  );
};
