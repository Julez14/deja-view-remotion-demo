import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { Background } from "../components/Background";
import { Colors, Fonts } from "../constants";
import { Github } from "lucide-react";

export const EndCard: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 20], [0, 1]);
  const scale = interpolate(frame, [0, 100], [1, 1.05]);

  return (
    <Background>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          opacity,
          transform: `scale(${scale})`,
        }}
      >
        <h1
          style={{
            fontFamily: Fonts.heading,
            fontSize: 80,
            color: Colors.text,
            marginBottom: 40,
          }}
        >
          Built at UofTHack 13
        </h1>
        
        <div style={{ display: "flex", alignItems: "center", gap: 16, color: Colors.text }}>
          <Github size={40} />
          <span style={{ fontFamily: Fonts.body, fontSize: 32, fontWeight: 500 }}>
            github.com/alanxue1/deja-view
          </span>
        </div>
      </AbsoluteFill>
    </Background>
  );
};
