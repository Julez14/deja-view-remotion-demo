import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Colors, Fonts } from "../constants";
import { ArrowLeft, ArrowRight, ArrowUp, ArrowDown } from "lucide-react";

type CalloutProps = {
  text: string;
  x: number;
  y: number;
  startFrame?: number; // Relative to the parent sequence
  side?: "left" | "right" | "top" | "bottom";
  variant?: "arrow" | "box" | "pill";
};

export const Callout: React.FC<CalloutProps> = ({
  text,
  x,
  y,
  startFrame = 0,
  side = "left",
  variant = "arrow",
}) => {
  const frame = useCurrentFrame();

  // Delay the animation by startFrame
  const activeFrame = Math.max(0, frame - startFrame);

  const opacity = interpolate(activeFrame, [0, 10], [0, 1]);
  const scale = interpolate(activeFrame, [0, 10], [0.8, 1]);

  // Determine arrow component and position
  let ArrowIcon = ArrowRight;
  let flexDirection: React.CSSProperties["flexDirection"] = "row";
  
  if (side === "right") {
    ArrowIcon = ArrowLeft;
    flexDirection = "row-reverse";
  } else if (side === "top") {
    ArrowIcon = ArrowDown;
    flexDirection = "column-reverse";
  } else if (side === "bottom") {
    ArrowIcon = ArrowUp;
    flexDirection = "column";
  }

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity,
        transform: `scale(${scale})`,
        display: "flex",
        alignItems: "center",
        gap: 12,
        flexDirection,
        fontFamily: Fonts.body,
        zIndex: 100,
      }}
    >
      {variant === "arrow" && (
        <div style={{ color: Colors.primary }}>
          <ArrowIcon size={32} strokeWidth={3} />
        </div>
      )}
      
      <div
        style={{
          backgroundColor: Colors.glass,
          backdropFilter: "blur(10px)",
          padding: "8px 16px",
          borderRadius: 12,
          border: `1px solid ${Colors.glassBorder}`,
          boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
          color: Colors.text,
          fontWeight: 600,
          fontSize: 20,
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
    </div>
  );
};
