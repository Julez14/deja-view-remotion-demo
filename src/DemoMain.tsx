import React from "react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { SideBySide } from "./scenes/SideBySide";
import { FullscreenFlow } from "./scenes/FullscreenFlow";

export const DemoMain: React.FC = () => {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={1290}>
        <SideBySide />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 30 })}
      />

      <TransitionSeries.Sequence durationInFrames={1200}>
        <FullscreenFlow />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
