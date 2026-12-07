// MOTOR DE SKETCH 3D (formato principal de las referencias v0/v1/v5/v6).
// Le das: personajes, líneas {who, s, e, text} y la amplitud de voz -> arma planos, bocas,
// subtítulos, tarjetas de app y palabras-golpe con cortes en cada cambio de quien habla.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {FPS, W, H, sec, ampAt} from './core';
import {NightCity, Sky, Stars, Ground, Room, Desk} from './World';
import {Human, HumanProps, Robot, RobotProps, BoxMascot} from './Characters';
import {ShotCamera, Shot} from './Camera';
import {SkitSubs, Punch, UICard, CardRow, Grain, Vignette, Flash, Whip} from './Overlay';

export type ShotKind = 'close' | 'xclose' | 'wide' | 'two' | 'low' | 'ots';
export type SketchLine = {
  who: 'A' | 'B'; s: number; e: number; text: string;
  shot?: ShotKind;            // si no se da, se elige solo
  punch?: string;             // palabra-golpe grande
  card?: {title?: string; rows?: CardRow[]; big?: string; bigSub?: string; footer?: string; dur?: number};
  mood?: 'normal' | 'shock' | 'angry' | 'sad' | 'happy' | 'glow' | 'dead';
  flash?: boolean;
};
export type SketchConfig = {
  set?: 'room' | 'rooftop';
  A: HumanProps;                                       // humano
  B: {kind: 'robot'; props?: RobotProps} | {kind: 'human'; props?: HumanProps} | {kind: 'box'; color?: string};
  lines: SketchLine[];
  amp?: number[];
  voice?: string;            // archivo en public/
  music?: number;            // volumen pad (0 = sin música)
  endHold?: number;          // segundos extra al final
};

const POS = {A: [-0.95, 0, 0] as [number, number, number], B: [0.95, 0, 0] as [number, number, number]};

function autoShot(l: SketchLine, i: number, lines: SketchLine[]): ShotKind {
  if (l.shot) return l.shot;
  if (i === 0) return 'two';
  if (l.mood === 'shock' || l.mood === 'glow') return 'xclose';
  if (i % 4 === 3) return 'two';
  return lines[i - 1]?.who === l.who ? 'xclose' : 'close';
}

function shotFor(kind: ShotKind, who: 'A' | 'B', from: number, to: number): Shot {
  const x = POS[who][0]; const side = who === 'A' ? -1 : 1; const hy = 2.05;
  switch (kind) {
    case 'close': return {from, to, pos: [x + side * -0.5, hy + 0.05, 3.6], pos2: [x + side * -0.45, hy + 0.02, 3.2], look: [x, hy - 0.15, 0], fov: 46};
    case 'xclose': return {from, to, pos: [x + side * -0.2, hy, 2.6], pos2: [x + side * -0.18, hy, 2.25], look: [x, hy - 0.05, 0], fov: 44};
    case 'low': return {from, to, pos: [x + side * -0.4, 0.7, 3.4], look: [x, 1.9, 0], fov: 50};
    case 'ots': return {from, to, pos: [-x * 1.9, 2.4, 2.2], pos2: [-x * 1.8, 2.35, 2.0], look: [x, 1.8, 0], fov: 48};
    case 'wide': return {from, to, pos: [0, 3.0, 9.5], pos2: [0, 2.8, 8.6], look: [0, 1.3, 0], fov: 50};
    default: return {from, to, pos: [0, 2.3, 7.0], pos2: [0, 2.25, 6.4], look: [0, 1.5, 0], fov: 50};
  }
}

export const sketchDuration = (c: SketchConfig) => sec((c.lines[c.lines.length - 1]?.e ?? 5) + (c.endHold ?? 0.8));

export const Sketch: React.FC<{config: SketchConfig}> = ({config: c}) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const lines = c.lines;
  // planos: cada línea va de su inicio al inicio de la siguiente
  const shots: Shot[] = lines.map((l, i) => shotFor(autoShot(l, i, lines), l.who, i === 0 ? 0 : sec(l.s - 0.08), i < lines.length - 1 ? sec(lines[i + 1].s - 0.08) : sketchDuration(c) + 1));
  const cur = lines.find((l, i) => t >= (i === 0 ? 0 : l.s - 0.08) && (i === lines.length - 1 || t < lines[i + 1].s - 0.08)) ?? lines[0];
  const speaking = (who: 'A' | 'B') => lines.some((l) => l.who === who && t >= l.s && t <= l.e);
  const amp = ampAt(c.amp, f);
  const moodOf = (who: 'A' | 'B') => {
    const last = [...lines].reverse().find((l) => l.who === who && t >= l.s - 0.08);
    return last && t <= last.e + 0.5 ? last.mood ?? 'normal' : 'normal';
  };
  const mA = moodOf('A'), mB = moodOf('B');
  const blink = (k: number) => (f + k) % 97 < 4;

  const Bchar = () => {
    const talk = speaking('B') ? amp : 0;
    if (c.B.kind === 'robot') {
      const glow = mB === 'glow' ? 1 : 0;
      return <Robot position={POS.B} rotationY={-0.35} talk={talk} glow={glow} eyes={mB === 'happy' ? 'happy' : mB === 'dead' ? 'dead' : mB === 'shock' ? 'wide' : 'normal'} bob={Math.sin(f * 0.12) * 0.02} {...c.B.props} />;
    }
    if (c.B.kind === 'box') return <BoxMascot position={POS.B} rotationY={-0.35} color={c.B.color} squash={talk * 0.6} eyes={blink(40) ? 'closed' : mB === 'shock' ? 'wide' : 'normal'} />;
    return <Human position={POS.B} rotationY={-0.35} mouth={talk} blink={blink(40)} eyesWide={mB === 'shock'} brows={mB === 'angry' ? 'angry' : mB === 'sad' ? 'sad' : 'none'} {...c.B.props} />;
  };

  const set = c.set ?? 'room';
  const cutTimes = lines.slice(1).map((l) => l.s - 0.08);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <ThreeCanvas width={W} height={H} camera={{fov: 45, near: 0.1, far: 400}}>
        <ShotCamera shots={shots} />
        {set === 'room' ? (
          <>
            <group position={[0, 0, -10]}><Sky /><NightCity seed={12} count={30} zFrom={-6} zTo={-40} spread={50} /></group>
            <Room lamp windowX={0} wall="#2f2a3e" floor="#221c26"><Desk position={[0, 0, -1.9]} /></Room>
          </>
        ) : (
          <><Sky /><Stars /><NightCity seed={9} count={55} zFrom={-8} zTo={-70} spread={80} /><Ground color="#1a1620" /></>
        )}
        <Human position={POS.A} rotationY={0.35} mouth={speaking('A') ? amp : 0} blink={mA !== 'shock' && blink(0)} eyesWide={mA === 'shock'} brows={mA === 'angry' ? 'angry' : mA === 'sad' ? 'sad' : 'none'} armR={mA === 'angry' ? 0.6 : 0} {...c.A} />
        <Bchar />
        <ambientLight intensity={0.3} color="#7f8be0" />
        <pointLight position={[0, 1.2, 3]} intensity={16} distance={9} color="#ffb070" />
        <pointLight position={[0, 4, -2.5]} intensity={8} distance={9} color="#8fa8ff" />
      </ThreeCanvas>
      {cutTimes.map((ct, i) => (lines[i + 1].flash ? <Flash key={i} at={ct} dur={0.3} peak={0.4} /> : null))}
      {lines.filter((l) => l.shot === 'wide').map((l, i) => <Whip key={'w' + i} at={l.s - 0.08} />)}
      <Vignette strength={0.55} />
      <Grain amount={0.05} />
      <SkitSubs lines={lines.map((l, i) => ({s: l.s - 0.05, e: lines[i + 1] ? lines[i + 1].s - 0.05 : l.e + 0.8, text: l.text}))} top={0.24} />
      {lines.filter((l) => l.punch).map((l, i) => <Punch key={'p' + i} text={l.punch!} at={l.s + 0.15} dur={Math.min(1.4, l.e - l.s + 0.4)} />)}
      {lines.filter((l) => l.card).map((l, i) => <UICard key={'c' + i} at={l.s} dur={l.card!.dur ?? l.e - l.s + 0.6} {...l.card!} />)}
      {c.voice && <Audio src={staticFile(c.voice)} />}
      {!!c.music && <Audio src={staticFile('sfx/pad.wav')} volume={c.music} loop />}
      {cutTimes.map((ct, i) => <Sequence key={'s' + i} from={Math.max(0, sec(ct) - 2)} durationInFrames={sec(0.5)}><Audio src={staticFile('sfx/whoosh.wav')} volume={0.12} /></Sequence>)}
      {lines.filter((l) => l.punch).map((l, i) => <Sequence key={'h' + i} from={sec(l.s + 0.15)} durationInFrames={sec(0.6)}><Audio src={staticFile('sfx/hit.wav')} volume={0.45} /></Sequence>)}
      {lines.filter((l) => l.card).map((l, i) => <Sequence key={'k' + i} from={sec(l.s)} durationInFrames={sec(0.3)}><Audio src={staticFile('sfx/pop.wav')} volume={0.4} /></Sequence>)}
    </AbsoluteFill>
  );
};
