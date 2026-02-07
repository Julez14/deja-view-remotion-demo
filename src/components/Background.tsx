import React from "react";
import { AbsoluteFill } from "remotion";
import { Colors, GRID_SIZE } from "../constants";

export const Background: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: Colors.background,
        backgroundImage: `radial-gradient(${Colors.grid} 1px, transparent 1px)`,
        backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
