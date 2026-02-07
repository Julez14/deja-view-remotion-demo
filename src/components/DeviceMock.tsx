import React from "react";
import { AbsoluteFill } from "remotion";

type DeviceMockProps = {
  children: React.ReactNode;
  width?: number;
  height?: number;
};

export const DeviceMock: React.FC<DeviceMockProps> = ({ children, width = 360, height = 640 }) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 40,
        overflow: "hidden",
        boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
        border: `8px solid white`,
        position: "relative",
        backgroundColor: "black",
      }}
    >
      <AbsoluteFill>{children}</AbsoluteFill>
    </div>
  );
};
