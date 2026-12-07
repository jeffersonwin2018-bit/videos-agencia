// DEMO: narración "El sonido de la lluvia..." (voz de Jefferson) -> mini-documental 3D low-poly.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {FPS, W, H, sec, prog, lerp} from '../kit/core';
import {NightCity, Stars, Sky, Ground, Rain, HeroBuilding, Room, Desk} from '../kit/World';
import {Human} from '../kit/Characters';
import {ShotCamera, Shot} from '../kit/Camera';
import {SkitSubs, Punch, Grain, Vignette, Flash, Whip, Sparkles} from '../kit/Overlay';

export const LLUVIA_DUR = sec(42.2);

// --- guion en pantalla (texto corregido a mano, tiempos de whisper)
const LINES = [
  {s: 0.0, e: 3.55, text: 'El sonido de la lluvia golpeando contra la ventana'},
  {s: 3.55, e: 5.5, text: 'siempre tiene algo hipnótico.'},
  {s: 5.5, e: 8.5, text: 'Mientras la ciudad sigue su ritmo frenético afuera,'},
  {s: 8.5, e: 12.3, text: 'aquí adentro el tiempo parece detenerse por un instante.'},
  {s: 12.3, e: 14.58, text: '¿Alguna vez te has preguntado cuántas historias'},
  {s: 14.58, e: 17.2, text: 'ocurren al mismo tiempo en un solo edificio?'},
  {s: 17.2, e: 21.0, text: 'En el tercer piso, alguien prepara un café cargado'},
  {s: 21.0, e: 23.05, text: 'a las 7:15 de la mañana,'},
  {s: 23.05, e: 26.4, text: 'revisando sus notas antes de una reunión decisiva.'},
  {s: 26.4, e: 29.35, text: 'Dos pisos más arriba, un joven músico'},
  {s: 29.35, e: 31.5, text: 'intenta afinar una guitarra vieja'},
  {s: 31.5, e: 33.9, text: 'repitiendo el mismo acorde una y otra vez'},
  {s: 33.9, e: 36.65, text: 'hasta que por fin suena perfecto.'},
  {s: 36.65, e: 38.85, text: '¿Qué satisfacción da'},
  {s: 38.85, e: 42.2, text: 'cuando algo sale bien después de tanto esfuerzo?'},
];

// --- set por tramo
type SetId = 'room' | 'ext' | 'city' | 'office' | 'music';
const SETS: [number, number, SetId][] = [
  [0, 3.5, 'room'], [3.5, 5.5, 'ext'], [5.5, 8.5, 'city'], [8.5, 12.3, 'room'], [12.3, 19.0, 'ext'],
  [19.0, 26.4, 'office'], [26.4, 28.2, 'ext'], [28.2, 36.6, 'music'], [36.6, 43, 'city'],
];
const setAt = (t: number): SetId => (SETS.find(([a, b]) => t >= a && t < b) ?? SETS[SETS.length - 1])[2];

const s = (a: number, b: number, o: Omit<Shot, 'from' | 'to'>): Shot => ({from: sec(a), to: sec(b), ...o});
const F3 = 4.08, F5 = 7.28; // altura de ventanas piso 3 y 5
const SHOTS: Shot[] = [
  s(0, 3.5, {pos: [1.6, 2.7, 1.2], pos2: [1.6, 2.75, -1.2], look: [1.6, 2.8, -6], fov: 40}),
  s(3.5, 5.5, {pos: [4, 0.6, 15], pos2: [3, 0.9, 12], look: [0, 7, 0], fov: 46}),
  s(5.5, 8.5, {pos: [-6, 20, 34], pos2: [8, 14, 26], look: [0, 4, -15], fov: 45}),
  s(8.5, 12.3, {pos: [-1.2, 2.3, 4.4], pos2: [-0.6, 2.2, 3.8], look: [1.0, 1.9, -2.0], fov: 50, shake: 0.004}),
  s(12.3, 17.2, {pos: [0, 1.2, 16], pos2: [0, 9, 17], look: [0, 3, 0], look2: [0, 9.5, 0], fov: 50}),
  s(17.2, 19.0, {pos: [-0.2, F3 + 0.4, 14], pos2: [-0.75, F3, 7.5], look: [-0.75, F3, 0], fov: 40}),
  // oficina piso 3 (en vertical usar fov 45-55: el campo horizontal es estrecho)
  s(19.0, 21.6, {pos: [-2.0, 2.5, 5.2], pos2: [-1.5, 2.4, 4.6], look: [0, 1.6, -0.3], fov: 52}),
  s(21.6, 23.05, {pos: [0.6, 2.2, 3.6], pos2: [0.5, 2.15, 3.2], look: [0, 1.85, 0], fov: 46}),
  s(23.05, 26.4, {pos: [2.2, 3.8, 3.8], pos2: [1.6, 3.5, 3.3], look: [-0.1, 1.2, -0.3], fov: 50}),
  // subir dos pisos
  s(26.4, 28.2, {pos: [-0.75, F3, 8], pos2: [0.75, F5, 7.5], look: [-0.75, F3, 0], look2: [0.75, F5, 0], fov: 44, roll: 0.06, roll2: 0}),
  // músico
  s(28.2, 31.5, {pos: [2.0, 2.2, 5.6], pos2: [1.4, 2.1, 4.9], look: [0, 1.4, -0.3], fov: 52}),
  s(31.5, 33.9, {pos: [1.5, 1.3, 3.2], pos2: [1.3, 1.3, 2.9], look: [0.05, 1.0, 0], fov: 50}),
  s(33.9, 36.6, {pos: [0.4, 2.2, 3.9], pos2: [0.3, 2.15, 3.3], look: [0, 1.75, 0], fov: 46}),
  // final: salir de la ciudad
  s(36.6, 43, {pos: [2, 6, 10], pos2: [10, 26, 44], look: [0, 6, -4], look2: [0, 6, -12], fov: 45, shake: 0.006}),
];

const Cars: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <group>
      {Array.from({length: 10}, (_, i) => {
        const dir = i % 2 ? 1 : -1; const x = ((f * 0.35 * (1 + (i % 3) * 0.3) + i * 13) % 80 - 40) * dir;
        return (
          <group key={i} position={[x, 0.25, 5 + (i % 2) * 1.6]}>
            <mesh><boxGeometry args={[1.6, 0.4, 0.8]} /><meshStandardMaterial color="#222" /></mesh>
            <mesh position={[dir * 0.81, 0, 0]}><boxGeometry args={[0.02, 0.12, 0.6]} /><meshStandardMaterial emissive={dir > 0 ? '#fff3c4' : '#ff3030'} emissiveIntensity={4} color="#000" /></mesh>
          </group>
        );
      })}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 5.8]}><planeGeometry args={[200, 4.5]} /><meshStandardMaterial color="#0d0e14" roughness={0.25} metalness={0.6} /></mesh>
    </group>
  );
};

const Scene3D: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS; const set = setAt(t);
  // ventanas que se encienden mientras dice "cuántas historias... edificio"
  const litMap = (fl: number, c: number) => {
    if (set === 'city' && t > 36) return 0.9;
    const order = (fl * 4 + c * 7) % 32; const on = 13.6 + (order / 32) * 2.6;
    const base = (fl * 3 + c) % 5 === 0 ? 0.6 : 0.08;
    const lit = t > 12.3 ? Math.max(base, prog(f, sec(on), sec(on + 0.15))) : base;
    return (fl === 2 && c === 1) || (fl === 4 && c === 2) ? Math.max(lit, 0.9) : lit;
  };
  // lluvia que se congela en "detenerse"
  const rainSpeed = set === 'room' && t > 8.5 ? interpolate(t, [9.6, 10.8], [1, 0.02], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
  const blink = (k: number) => (f + k) % 95 < 4;

  const exteriors = (
    <>
      <Sky /><Stars />
      <NightCity seed={9} count={55} zFrom={-14} zTo={-80} spread={90} />
      <NightCity seed={4} count={14} zFrom={-6} zTo={-12} spread={40} />
      <Ground />
      <HeroBuilding floors={8} position={[0, 0, 0]} litMap={litMap} />
      <Cars />
      <Rain n={1600} area={[40, 30, 30]} center={[0, 10, 6]} speed={set === 'city' && t > 36 ? 0.6 : 1} />
      <ambientLight intensity={0.35} color="#7d8bd6" />
      <directionalLight position={[-10, 20, 10]} intensity={0.4} color="#9fb3ff" />
      <pointLight position={[0, 6, 8]} intensity={30} distance={25} color="#ffb070" />
    </>
  );
  const interiorBack = (
    <group position={[0, 0, -10]}>
      <Sky /><NightCity seed={12} count={30} zFrom={-6} zTo={-40} spread={50} />
    </group>
  );

  if (set === 'ext' || set === 'city') return exteriors;
  if (set === 'room') {
    return (
      <>
        {interiorBack}
        <Rain n={900} area={[10, 10, 8]} center={[1.6, 3, -8]} speed={rainSpeed} />
        <Room lamp windowX={1.6} wall="#2f2a3a" floor="#221c22">
          <Human position={[1.0, 0, -1.6]} rotationY={-0.55} shirt="#4a4f78" hair="#4a3326" />
          <pointLight position={[-1, 2.6, 1]} intensity={9} distance={7} color="#ffbf80" />
        </Room>
        <ambientLight intensity={0.22} color="#6f7fd6" />
        <pointLight position={[1.6, 3, -4]} intensity={10} distance={8} color="#8fa8ff" />
      </>
    );
  }
  if (set === 'office') {
    const sip = interpolate(t, [19.6, 20.2, 21.0, 21.5], [0, 1.2, 1.2, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    const reading = t > 23.05;
    return (
      <>
        {interiorBack}
        <Rain n={600} area={[10, 10, 8]} center={[1.6, 3, -8]} />
        <Room lamp windowX={1.6} wall="#36405a" floor="#2a2a33">
          <Desk position={[0, 0, -0.9]} />
          <mesh position={[0.6, 1.12, -1.0]} rotation={[-0.2, -0.3, 0]}><boxGeometry args={[0.8, 0.5, 0.04]} /><meshStandardMaterial color="#222" emissive="#6fa0ff" emissiveIntensity={0.6} /></mesh>
          {[0, 1, 2].map((i) => <mesh key={i} position={[-0.6 + i * 0.12, 1.01 + i * 0.01, -0.7]} rotation={[-Math.PI / 2, 0, i * 0.2]}><planeGeometry args={[0.42, 0.56]} /><meshStandardMaterial color="#f3efe4" /></mesh>)}
          {/* reloj en la pared */}
          <group position={[-2.2, 3.4, -2.88]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.45, 0.45, 0.06, 24]} /><meshStandardMaterial color="#f5f0e6" /></mesh>
            <mesh position={[0, 0.12, 0.05]}><boxGeometry args={[0.04, 0.28, 0.02]} /><meshStandardMaterial color="#111" /></mesh>
            <mesh position={[-0.12, -0.08, 0.05]} rotation={[0, 0, -2.0]}><boxGeometry args={[0.04, 0.22, 0.02]} /><meshStandardMaterial color="#c0392b" /></mesh>
          </group>
          <Human position={[0, 0, 0.1]} glasses shirt="#3b5f9e" hair="#2b1d16" hairStyle="short" holding={reading ? 'papers' : 'mug'} armR={reading ? 0.9 : 0.5 + sip} armL={reading ? 0.9 : 0} headTilt={reading ? 0.05 : 0} blink={blink(0)} />
        </Room>
        <ambientLight intensity={0.3} color="#8fa0e0" />
        <pointLight position={[1.6, 3, -4]} intensity={14} distance={9} color="#a8c0ff" />
        <pointLight position={[1.5, 3, 3]} intensity={12} distance={8} color="#ffd9a8" />
      </>
    );
  }
  // music
  const fast = t > 31.5 && t < 34.5;
  const strum = Math.sin(f * (fast ? 1.3 : 0.6)) * 0.35;
  const happy = t > 35.4;
  return (
    <>
      {interiorBack}
      <Rain n={600} area={[10, 10, 8]} center={[1.6, 3, -8]} />
      <Room lamp windowX={1.6} wall="#4a2b3a" floor="#2a1d22">
        {/* posters */}
        <mesh position={[-2.6, 3.2, -2.88]}><planeGeometry args={[1.0, 1.4]} /><meshStandardMaterial color="#d9534f" /></mesh>
        <mesh position={[-1.3, 3.6, -2.88]}><planeGeometry args={[0.8, 0.8]} /><meshStandardMaterial color="#f0ad4e" /></mesh>
        <Human position={[0, 0, 0]} hairStyle="spiky" hair="#161212" shirt="#9b2d3a" skin="#d9a27a" holding="guitar" armR={0.7} strum={happy ? 0 : strum} armL={1.0} blink={happy || blink(30)} headTilt={happy ? -0.15 : Math.sin(f * 0.05) * 0.05} mouth={happy ? 0.5 : 0} />
        {/* amplificador */}
        <mesh position={[1.4, 0.4, -0.6]}><boxGeometry args={[0.8, 0.8, 0.5]} /><meshStandardMaterial color="#1c1c1c" /></mesh>
        <mesh position={[1.4, 0.45, -0.34]}><circleGeometry args={[0.25, 16]} /><meshStandardMaterial color="#333" /></mesh>
      </Room>
      <ambientLight intensity={0.28} color="#a08ad6" />
      <pointLight position={[1.6, 3, -4]} intensity={10} distance={8} color="#8fa8ff" />
      <pointLight position={[1.5, 3, 3]} intensity={happy ? 22 : 12} distance={9} color="#ffcc88" />
    </>
  );
};

export const Lluvia: React.FC = () => {
  const f = useCurrentFrame();
  const musicVol = interpolate(f, [0, sec(2), LLUVIA_DUR - sec(2), LLUVIA_DUR], [0, 0.11, 0.11, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cuts = [3.5, 5.5, 8.5, 12.3, 17.2, 19.0, 26.4, 28.2, 36.6];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <ThreeCanvas width={W} height={H} camera={{fov: 40, near: 0.1, far: 400}}>
        <ShotCamera shots={SHOTS} />
        <Scene3D />
      </ThreeCanvas>
      {/* efectos de corte */}
      {cuts.map((c) => <Whip key={c} at={c} dir={c > 20 ? -1 : 1} />)}
      <Flash at={35.45} dur={0.45} color="#ffd38a" peak={0.4} />
      <Sparkles at={35.5} dur={1.4} cy={0.5} />
      <Vignette strength={0.6} />
      <Grain amount={0.06} />
      {/* texto */}
      <SkitSubs lines={LINES} top={0.25} />
      <Punch text="HISTORIAS" at={14.1} dur={1.3} />
      <Punch text="7:15" at={21.7} dur={1.3} size={190} />
      <Punch text="PERFECTO" at={35.5} dur={1.1} rotate={3} />
      {/* audio */}
      <Audio src={staticFile('voz.wav')} />
      <Audio src={staticFile('sfx/pad.wav')} volume={musicVol} loop />
      <Sequence from={0} durationInFrames={sec(12.3)}><Audio src={staticFile('sfx/rain.wav')} volume={(fr) => interpolate(fr / FPS, [0, 1, 9.6, 10.8], [0, 0.22, 0.22, 0.03], {extrapolateRight: 'clamp'})} /></Sequence>
      <Sequence from={sec(12.3)}><Audio src={staticFile('sfx/rain.wav')} volume={0.12} loop /></Sequence>
      {cuts.map((c) => <Sequence key={c} from={Math.max(0, sec(c) - 5)} durationInFrames={sec(0.6)}><Audio src={staticFile('sfx/whoosh.wav')} volume={0.32} /></Sequence>)}
      <Sequence from={sec(14.1)} durationInFrames={sec(0.7)}><Audio src={staticFile('sfx/hit.wav')} volume={0.5} /></Sequence>
      <Sequence from={sec(21.7)} durationInFrames={sec(0.2)}><Audio src={staticFile('sfx/pop.wav')} volume={0.5} /></Sequence>
      <Sequence from={sec(33.95)} durationInFrames={sec(1.5)}><Audio src={staticFile('sfx/riser.wav')} volume={0.25} /></Sequence>
      <Sequence from={sec(35.45)} durationInFrames={sec(1.2)}><Audio src={staticFile('sfx/sparkle.wav')} volume={0.4} /></Sequence>
    </AbsoluteFill>
  );
};
