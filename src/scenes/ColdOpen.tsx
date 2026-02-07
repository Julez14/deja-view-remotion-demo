import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { Background } from "../components/Background";
import { Colors, Fonts } from "../constants";

export const ColdOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleEntrance = spring({
    frame,
    fps,
    config: { damping: 200, stiffness: 100, mass: 3 },
  });

  const subtitleEntrance = spring({
    frame: frame - 20, // Delay by ~0.66s
    fps,
    config: { damping: 200, stiffness: 100, mass: 3 },
  });

  const titleOpacity = interpolate(frame, [0, 40], [0, 1]);
  const subtitleOpacity = interpolate(frame, [20, 60], [0, 1]);

  return (
    <Background>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <h1
          style={{
            fontFamily: Fonts.heading,
            fontSize: 120,
            color: Colors.text,
            margin: 0,
            opacity: titleOpacity,
            transform: `translateY(${interpolate(titleEntrance, [0, 1], [50, 0])}px)`,
          }}
        >
          Déjà View
        </h1>
        <h2
          style={{
            fontFamily: Fonts.body,
            fontSize: 40,
            color: Colors.text,
            marginTop: 20,
            opacity: subtitleOpacity,
            transform: `translateY(${interpolate(subtitleEntrance, [0, 1], [30, 0])}px)`,
            fontWeight: 400,
          }}
        >
          Turn your Pinterest saves into 3D objects in your room
        </h2>
      </AbsoluteFill>
    </Background>
  );
};
