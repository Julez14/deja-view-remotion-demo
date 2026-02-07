import React from "react";
import { AbsoluteFill } from "remotion";

type BrowserWindowProps = {
  children: React.ReactNode;
  width?: number;
  height?: number;
};

export const BrowserWindow: React.FC<BrowserWindowProps> = ({ children, width = 1600, height = 900 }) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "0 20px 60px rgba(0,0,0,0.1)",
        backgroundColor: "white",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Browser Bar */}
      <div
        style={{
          height: 48,
          backgroundColor: "#F1F5F9", // Slate-100
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          gap: 8,
          borderBottom: "1px solid #E2E8F0",
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#EF4444" }} />
        <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#F59E0B" }} />
        <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#10B981" }} />
      </div>
      
      {/* Content */}
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <AbsoluteFill>{children}</AbsoluteFill>
      </div>
    </div>
  );
};
