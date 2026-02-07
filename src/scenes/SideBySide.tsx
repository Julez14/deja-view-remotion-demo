import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { Background } from "../components/Background";
import { DeviceMock } from "../components/DeviceMock";
import { SafeVideo } from "../components/SafeVideo";
import { Colors } from "../constants";

export const SideBySide: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance animation (Slide + Fade In) - Slower, no overshoot
  const entrance = spring({
    frame,
    fps,
    config: { damping: 200, stiffness: 100, mass: 3 },
  });

  const leftX = interpolate(entrance, [0, 1], [-500, 0]);
  const rightX = interpolate(entrance, [0, 1], [500, 0]);

  const opacity = interpolate(frame, [0, 45], [0, 1]);

  const leftOpacity = opacity;
  const rightOpacity = opacity;

  // Focus World Animation
  // Delayed by +2s (60 frames at 30fps)
  const focusWorldStart = 720;
  const focusWorld = spring({
    frame: frame - focusWorldStart,
    fps,
    config: { damping: 200, stiffness: 100, mass: 3 },
  });

  // Left Element
  // Fade-out driven by the same spring curve as the exit motion
  // so fade and movement happen in perfect sync.
  const leftExitOpacity = interpolate(focusWorld, [0, 1], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const finalLeftOpacity = leftOpacity * leftExitOpacity;
  // Move the left screen out while fading (synced to `focusWorld`)
  const leftExitX = interpolate(focusWorld, [0, 1], [0, -320]);
  const leftExitRotation = interpolate(focusWorld, [0, 1], [15, 28]);

  // Right Element
  // Move to center (-270px shift) and straighten (0deg rotation)
  const centerShift = interpolate(focusWorld, [0, 1], [0, -270]);
  const finalRightX = rightX + centerShift;

  const rightRotation = interpolate(focusWorld, [0, 1], [-15, 0]);
  // Enlarge more noticeably while moving to center
  const rightScale = interpolate(focusWorld, [0, 1], [1, 1.24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const finalRightOpacity = rightOpacity;

  return (
    <Background>
      <AbsoluteFill
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 60,
          perspective: "2000px", // Add perspective for 3D effect
        }}
      >
        {/* Left: Phone Mock */}
        <div
          style={{
            transform: `translateX(${leftX + leftExitX}px) rotateY(${leftExitRotation}deg)`, // exit + angle
            opacity: finalLeftOpacity,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              borderRadius: 40,
              boxShadow: Colors.glow, // Glow effect
            }}
          >
            <DeviceMock width={480} height={853}>
              <SafeVideo
                src="assets/pinterest.mp4"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                muted
              />
            </DeviceMock>
          </div>
        </div>

        {/* Right: World View */}
        <div
          style={{
            transform: `translateX(${finalRightX}px) rotateY(${rightRotation}deg) scale(${rightScale})`, // move + straighten + enlarge
            transformOrigin: "center center",
            opacity: finalRightOpacity,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              width: 1000,
              height: 750,
              borderRadius: 32,
              overflow: "hidden",
              boxShadow: `${Colors.glow}, 0 20px 40px rgba(0,0,0,0.5)`, // Glow + Shadow
              backgroundColor: "white",
              border: `1px solid ${Colors.glassBorder}`,
            }}
          >
            <SafeVideo
              src="assets/world.mp4"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              muted
            />
          </div>
        </div>
      </AbsoluteFill>
    </Background>
  );
};
