import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { AnthropicNiveles, ANTHROPIC_DUR } from "./videos/anthropic/AnthropicNiveles";
import { LeerCodigo, LEER_CODIGO_DUR } from "./videos/leer-codigo/LeerCodigo";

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
      <Composition
        id="LeerCodigo"
        component={LeerCodigo}
        durationInFrames={LEER_CODIGO_DUR}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
