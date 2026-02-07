import React from "react";
import { AbsoluteFill } from "remotion";
import { Background } from "../components/Background";
import { BrowserWindow } from "../components/BrowserWindow";
import { SafeVideo } from "../components/SafeVideo";
import { Colors } from "../constants";

export const FullscreenFlow: React.FC = () => {
  // No zoom animations - static scale
  const scale = 1;

  // Fade In/Out
  const opacity = 1;

  return (
    <Background>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity }}>
        
        {/* Browser Window with Video */}
        <div style={{
          boxShadow: Colors.glow,
          borderRadius: 16,
        }}>
          <BrowserWindow width={1820} height={980}>
             <div style={{ width: "100%", height: "100%", transform: `scale(${scale})`, transformOrigin: "center center" }}>
               <SafeVideo
                 src="assets/flow.mp4"
                 style={{ width: "100%", height: "100%", objectFit: "cover" }}
                 muted
               />
             </div>
          </BrowserWindow>
        </div>

      </AbsoluteFill>
    </Background>
  );
};
