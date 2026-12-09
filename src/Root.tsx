import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { AnthropicNiveles, ANTHROPIC_DUR } from "./videos/anthropic/AnthropicNiveles";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Composition
        id="AnthropicNiveles"
        component={AnthropicNiveles}
        durationInFrames={ANTHROPIC_DUR}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
