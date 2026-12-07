import { Composition } from "remotion";
import { AmarokTio, DURATION_FRAMES, FPS } from "./AmarokTio";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AmarokTio"
        component={AmarokTio}
        durationInFrames={DURATION_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
