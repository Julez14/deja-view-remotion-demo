import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Sequence } from "remotion";
import { Background } from "../components/Background";
import { DeviceMock } from "../components/DeviceMock";
import { Callout } from "../components/Callout";
import { SafeVideo } from "../components/SafeVideo";
import { Colors, Fonts } from "../constants";

export const SideBySide: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEntrance = spring({ frame, fps, config: { damping: 14 } });
  const rightEntrance = spring({ frame: frame - 10, fps, config: { damping: 14 } });

  const leftX = interpolate(leftEntrance, [0, 1], [-500, 0]);
  const rightX = interpolate(rightEntrance, [0, 1], [500, 0]);

  return (
    <Background>
      <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 80 }}>
        
        {/* Left: Phone Mock */}
        <div style={{ transform: `translateX(${leftX}px)`, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
          <DeviceMock width={400} height={711}> {/* 9:16 ratio approx */}
             <SafeVideo
               src="assets/pinterest.mp4"
               style={{ width: "100%", height: "100%", objectFit: "cover" }}
               muted
             />
          </DeviceMock>
          <div style={{ fontFamily: Fonts.body, fontWeight: 600, fontSize: 24, color: Colors.text, opacity: interpolate(frame, [20, 40], [0, 1]) }}>
            1. Scroll Pinterest
          </div>
        </div>

        {/* Divider */}
        <div style={{ 
          width: 2, 
          height: 600, 
          backgroundColor: Colors.grid, 
          opacity: interpolate(frame, [30, 50], [0, 1]),
          transform: `scaleY(${interpolate(frame, [30, 50], [0, 1])})`
        }} />

        {/* Right: World View */}
        <div style={{ transform: `translateX(${rightX}px)`, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
          <div style={{ 
            width: 800, 
            height: 600, 
            borderRadius: 32, 
            overflow: "hidden", 
            boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
            backgroundColor: "white"
          }}>
            <SafeVideo
              src="assets/world.mp4"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              muted
            />
          </div>
          <div style={{ fontFamily: Fonts.body, fontWeight: 600, fontSize: 24, color: Colors.text, opacity: interpolate(frame, [30, 50], [0, 1]) }}>
            2. Objects appear in 3D
          </div>
        </div>

      </AbsoluteFill>

      {/* Callouts */}
      <Sequence from={60}>
        <Callout text="Tap to save" x={450} y={500} startFrame={0} side="right" />
      </Sequence>
      
      <Sequence from={150}>
        <Callout text="Detected: chair" x={1100} y={300} startFrame={0} side="left" />
      </Sequence>

      <Sequence from={240}>
        <Callout text="Spawned in room" x={1200} y={600} startFrame={0} side="top" />
      </Sequence>

    </Background>
  );
};
