import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Sequence } from "remotion";
import { Background } from "../components/Background";
import { BrowserWindow } from "../components/BrowserWindow";
import { SafeVideo } from "../components/SafeVideo";
import { Colors, Fonts } from "../constants";

const Chapter: React.FC<{ label: string; active: boolean; index: number }> = ({ label, active, index }) => {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, opacity: active ? 1 : 0.4 }}>
       <div style={{ 
         width: 24, 
         height: 24, 
         borderRadius: "50%", 
         backgroundColor: active ? Colors.primary : "#CBD5E1", 
         display: "flex", 
         alignItems: "center", 
         justifyContent: "center",
         color: "white",
         fontSize: 12,
         fontWeight: "bold"
       }}>
         {index + 1}
       </div>
       <span style={{ fontFamily: Fonts.body, fontWeight: 600, color: Colors.text }}>{label}</span>
    </div>
  );
};

export const FullscreenFlow: React.FC = () => {
  const frame = useCurrentFrame();

  // Zoom effect logic
  // Zoom in at 10s (300f) for 5s, then out.
  // Zoom in at 25s (750f) for 5s, then out.
  
  const zoom1 = interpolate(frame, [300, 330, 450, 480], [1, 1.08, 1.08, 1], { extrapolateRight: "clamp" });
  const zoom2 = interpolate(frame, [750, 780, 900, 930], [1, 1.08, 1.08, 1], { extrapolateRight: "clamp" });
  const scale = Math.max(zoom1, zoom2);

  const activeChapter = frame < 300 ? 0 : frame < 750 ? 1 : 2;

  return (
    <Background>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        
        {/* Chapters Header */}
        <div style={{ 
          position: "absolute", 
          top: 60, 
          display: "flex", 
          gap: 40,
          backgroundColor: Colors.glass,
          padding: "12px 32px",
          borderRadius: 100,
          border: `1px solid ${Colors.glassBorder}`,
          backdropFilter: "blur(10px)",
          zIndex: 10
        }}>
          <Chapter label="Landing" active={activeChapter === 0} index={0} />
          <Chapter label="Sign in" active={activeChapter === 1} index={1} />
          <Chapter label="Generate room" active={activeChapter === 2} index={2} />
        </div>

        {/* Browser Window with Video */}
        <BrowserWindow width={1600} height={850}>
           <div style={{ width: "100%", height: "100%", transform: `scale(${scale})`, transformOrigin: "center center" }}>
             <SafeVideo
               src="assets/flow.mp4"
               style={{ width: "100%", height: "100%", objectFit: "cover" }}
               muted
             />
           </div>
        </BrowserWindow>

        {/* Captions */}
        <Sequence from={60} durationInFrames={120}>
           <div style={{
             position: "absolute",
             bottom: 100,
             left: "50%",
             transform: "translateX(-50%)",
             backgroundColor: Colors.text,
             color: "white",
             padding: "12px 24px",
             borderRadius: 12,
             fontFamily: Fonts.body,
             fontSize: 24,
             fontWeight: 600,
             boxShadow: "0 10px 20px rgba(0,0,0,0.2)"
           }}>
             Connect your account
           </div>
        </Sequence>

        <Sequence from={350} durationInFrames={120}>
           <div style={{
             position: "absolute",
             bottom: 100,
             left: "50%",
             transform: "translateX(-50%)",
             backgroundColor: Colors.text,
             color: "white",
             padding: "12px 24px",
             borderRadius: 12,
             fontFamily: Fonts.body,
             fontSize: 24,
             fontWeight: 600,
             boxShadow: "0 10px 20px rgba(0,0,0,0.2)"
           }}>
             Choose a vibe
           </div>
        </Sequence>

         <Sequence from={800} durationInFrames={120}>
           <div style={{
             position: "absolute",
             bottom: 100,
             left: "50%",
             transform: "translateX(-50%)",
             backgroundColor: Colors.text,
             color: "white",
             padding: "12px 24px",
             borderRadius: 12,
             fontFamily: Fonts.body,
             fontSize: 24,
             fontWeight: 600,
             boxShadow: "0 10px 20px rgba(0,0,0,0.2)"
           }}>
             Generating 3D layout
           </div>
        </Sequence>

      </AbsoluteFill>
    </Background>
  );
};
