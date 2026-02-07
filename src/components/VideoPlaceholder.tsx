import React from "react";
import { Colors, Fonts } from "../constants";
import { AlertCircle } from "lucide-react";

type VideoPlaceholderProps = {
  filename: string;
  width?: number | string;
  height?: number | string;
};

export const VideoPlaceholder: React.FC<VideoPlaceholderProps> = ({ 
  filename, 
  width = "100%", 
  height = "100%" 
}) => {
  return (
    <div
      style={{
        width,
        height,
        backgroundColor: "#F1F5F9",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        padding: 40,
        textAlign: "center",
      }}
    >
      <AlertCircle size={64} color={Colors.primary} />
      <div style={{ fontFamily: Fonts.body, fontSize: 24, color: Colors.text, fontWeight: 600 }}>
        Video Missing
      </div>
      <div style={{ fontFamily: Fonts.body, fontSize: 16, color: "#64748B", maxWidth: 400 }}>
        Place <code style={{ backgroundColor: "#E2E8F0", padding: "2px 8px", borderRadius: 4 }}>{filename}</code> in the{" "}
        <code style={{ backgroundColor: "#E2E8F0", padding: "2px 8px", borderRadius: 4 }}>public/assets/</code> directory
      </div>
    </div>
  );
};
