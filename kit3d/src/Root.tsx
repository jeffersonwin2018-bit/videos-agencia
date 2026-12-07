import React from 'react';
import {Composition} from 'remotion';
import {Lluvia, LLUVIA_DUR} from './videos/Lluvia';
import {ArenaDemo, ARENA_DUR} from './videos/ArenaDemo';
import {SketchEjemplo, SKETCH_DUR} from './videos/SketchEjemplo';
import {Compute, COMPUTE_DUR} from './videos/Compute';

export const Root: React.FC = () => (
  <>
    <Composition id="Lluvia" component={Lluvia} durationInFrames={LLUVIA_DUR} fps={30} width={1080} height={1920} />
    <Composition id="ArenaDemo" component={ArenaDemo} durationInFrames={ARENA_DUR} fps={30} width={1080} height={1920} />
    <Composition id="SketchEjemplo" component={SketchEjemplo} durationInFrames={SKETCH_DUR} fps={30} width={1080} height={1920} />
    <Composition id="Compute" component={Compute} durationInFrames={COMPUTE_DUR} fps={30} width={1080} height={1920} />
  </>
);
