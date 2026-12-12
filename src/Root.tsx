import { Composition, Folder } from "remotion";
import { MyComposition } from "./Composition";
import { CuantoCosto } from "./costo/CuantoCosto";
import { FIN_VIDEO } from "./costo/data";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Folder name="Jefferson">
        <Composition
          id="JeffersonCuantoCostoEsteVideo"
          component={CuantoCosto}
          durationInFrames={Math.ceil(FIN_VIDEO * 30)}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
    </>
  );
};
