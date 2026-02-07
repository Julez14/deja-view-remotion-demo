import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { SafeVideo } from "../components/SafeVideo";
import { Colors, Fonts } from "../constants";
import { Zap, Box, Layout } from "lucide-react";

const FeatureCard: React.FC<{ icon: React.ReactNode; text: string; index: number }> = ({ icon, text, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Stagger entrance based on index
  const delay = index * 20;
  const activeFrame = Math.max(0, frame - delay);

  const entrance = spring({
    frame: activeFrame,
    fps,
    config: { damping: 14 },
  });

  const opacity = interpolate(activeFrame, [0, 10], [0, 1]);
  const translateY = interpolate(entrance, [0, 1], [100, 0]);

  return (
    <div
      style={{
        width: 800,
        height: 120,
        backgroundColor: "white",
        borderRadius: 24,
        display: "flex",
        alignItems: "center",
        padding: "0 40px",
        gap: 32,
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        opacity,
        transform: `translateY(${translateY}px)`,
        marginBottom: 24,
      }}
    >
      <div style={{ color: Colors.primary }}>{icon}</div>
      <div style={{ fontFamily: Fonts.heading, fontSize: 32, color: Colors.text, fontWeight: "bold" }}>{text}</div>
    </div>
  );
};

export const FeaturePunch: React.FC = () => {
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      {/* Blurred Background */}
      <AbsoluteFill>
         <SafeVideo
           src="assets/world.mp4"
           style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(20px)", opacity: 0.5 }} 
           muted
           loop
         />
      </AbsoluteFill>
      
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
        <FeatureCard index={0} icon={<Zap size={48} />} text="Realtime 3D updates" />
        <FeatureCard index={1} icon={<Box size={48} />} text="From saves → objects" />
        <FeatureCard index={2} icon={<Layout size={48} />} text="Generate a room in seconds" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
