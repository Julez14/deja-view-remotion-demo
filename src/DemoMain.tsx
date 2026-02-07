import React from "react";
import { Series } from "remotion";
import { ColdOpen } from "./scenes/ColdOpen";
import { SideBySide } from "./scenes/SideBySide";
import { FullscreenFlow } from "./scenes/FullscreenFlow";
import { FeaturePunch } from "./scenes/FeaturePunch";
import { EndCard } from "./scenes/EndCard";

export const DemoMain: React.FC = () => {
  return (
    <Series>
      <Series.Sequence durationInFrames={90}>
        <ColdOpen />
      </Series.Sequence>
      
      <Series.Sequence durationInFrames={750}>
        <SideBySide />
      </Series.Sequence>
      
      <Series.Sequence durationInFrames={1110}>
        <FullscreenFlow />
      </Series.Sequence>
      
      <Series.Sequence durationInFrames={300}>
        <FeaturePunch />
      </Series.Sequence>
      
      <Series.Sequence durationInFrames={150}>
        <EndCard />
      </Series.Sequence>
    </Series>
  );
};
