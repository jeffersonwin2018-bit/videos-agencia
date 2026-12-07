import { Composition } from "remotion";
import { ComputeNiveles } from "./ComputeNiveles";
import { VOICE_SECONDS } from "./words";

const FPS = 30;
// Duración = audio real (44.2 s) + 0.5 s de cola
const DURATION = Math.ceil(VOICE_SECONDS * FPS) + 15;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ComputeNiveles"
      component={ComputeNiveles}
      durationInFrames={DURATION}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
