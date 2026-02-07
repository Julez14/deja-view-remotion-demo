import { Composition } from "remotion";
import { DemoMain } from "./DemoMain";
import "./index.css";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

loadPlayfair();
loadInter();

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DemoMain"
        component={DemoMain}
        durationInFrames={2460}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
