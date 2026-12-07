// "COMPUTE · NIVEL POR NIVELES" — formato D (historia por niveles) en mundo synthwave 3D.
// El gato avatar corre por islas flotantes: una por nivel. Cámara en persecución, monedas, HUD, jefe final.
import React, {useLayoutEffect} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate, spring} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import '@fontsource/press-start-2p/400.css';
import {FPS, W, H, sec, lerp, rng, ampAt} from '../kit/core';
import {Stars} from '../kit/World';
import {ChunkSubs, Punch, Flash, Whip, Vignette, Grain, Sparkles} from '../kit/Overlay';
import amp from '../../public/amp.json';
import {WORDS_EN} from './computeWords';

export const COMPUTE_DUR = sec(44.7);
const PX = "'Press Start 2P', monospace";
const MONO = "'Press Start 2P', monospace";

// ---------- utilidades ----------
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const sm = (t: number, a: number, b: number) => { const u = cl((t - a) / (b - a)); return u * u * (3 - 2 * u); };
type V3 = [number, number, number];

// ---------- recorrido del gato (eje -z) ----------
const ZI = [0, -60, -120, -180]; // centro de cada isla
const P: [number, number][] = [
  [0, 16], [6.6, 6], [15.0, 3], [16.4, -54], [22.0, -57], [23.2, -114], [31.8, -118], [33.0, -172], [36.4, -172], [40.5, -177], [44.8, -177],
];
const catZ = (t: number) => {
  if (t <= P[0][0]) return P[0][1];
  for (let i = 0; i < P.length - 1; i++) {
    const [a, za] = P[i], [b, zb] = P[i + 1];
    if (t <= b) { const u = (t - a) / (b - a); const dash = Math.abs(zb - za) > 20; const e = dash ? u * u * (3 - 2 * u) : u; return za + (zb - za) * e; }
  }
  return P[P.length - 1][1];
};
const catSpeed = (t: number) => Math.abs(catZ(t + 0.03) - catZ(t - 0.03)) / 0.06;

// monedas: se recogen cuando el gato pasa
const COINS = Array.from({length: 24}, (_, k) => ({z: 14 - 8 * k, x: ((k % 3) - 1) * 0.9}));
const COIN_F = COINS.map((c) => { for (let f = 0; f < COMPUTE_DUR; f++) if (catZ(f / FPS) <= c.z) return f; return COMPUTE_DUR; });
const COIN_SFX = COIN_F.filter((f, i) => i === 0 || f - COIN_F[i - 1] > 5).slice(0, 24);

// ---------- cámara ----------
type Cam = {pos: V3; look: V3; fov: number; roll?: number; shake?: number};
const SHOTS: {a: number; b: number; fn: (t: number, u: number) => Cam}[] = [
  {a: 0, b: 3.4, fn: (t, u) => ({pos: [lerp(3.4, 1.6, u), lerp(2.8, 3.6, u), catZ(t) + lerp(10, 12, u)], look: [0, 2.4, catZ(t) - 12], fov: 56, roll: lerp(0.08, 0, u)})},
  {a: 3.4, b: 6.6, fn: (t, u) => ({pos: [lerp(-3, 0, u), 4.4, catZ(t) + 12], look: [0, 2.8, -14], fov: 52})},
  {a: 6.6, b: 10.6, fn: (t, u) => ({pos: [0, lerp(6, 4.6, u), catZ(t) + lerp(15, 11, u)], look: [0, 3.2, -10], fov: 52})},
  {a: 10.6, b: 15.0, fn: (t, u) => ({pos: [lerp(8, 6.5, u), 3.6, catZ(t) + lerp(4, 1, u)], look: [0, 2.6, catZ(t) - 8], fov: 54})},
  {a: 15.0, b: 16.4, fn: (t, u) => ({pos: [lerp(1.5, 0, u), 2.0, catZ(t) + lerp(5, 9, u)], look: [0, 2, catZ(t) - 20], fov: lerp(55, 80, Math.sin(u * Math.PI)), roll: lerp(0.12, 0, u), shake: 0.07})},
  {a: 16.4, b: 19.8, fn: (t, u) => ({pos: [0, 5.5, catZ(t) + lerp(17, 12, u)], look: [0, 3.8, -72], fov: 58})},
  {a: 19.8, b: 22.0, fn: (t, u) => ({pos: [3.4, 4.2, lerp(catZ(t) + 12, -64, u * u)], look: [0, 3.8, -72], fov: lerp(52, 70, u), shake: 0.06})},
  {a: 22.0, b: 23.2, fn: (t, u) => ({pos: [lerp(1.5, 0, u), 2.0, catZ(t) + lerp(5, 9, u)], look: [0, 2, catZ(t) - 20], fov: lerp(55, 80, Math.sin(u * Math.PI)), roll: lerp(-0.12, 0, u), shake: 0.07})},
  {a: 23.2, b: 27.0, fn: (t, u) => ({pos: [lerp(-1, 1, u), lerp(4.5, 6, u), catZ(t) + 13], look: [0, 5, -128], fov: 55})},
  {a: 27.0, b: 30.0, fn: (t, u) => ({pos: [4.5, 1.5, -112], look: [2.8, Math.max(2, landY(t) * 0.6 + 2), -128], fov: lerp(60, 54, u), shake: t > 29.7 && t < 30.2 ? 0.12 : 0.02})},
  {a: 30.0, b: 31.8, fn: (t, u) => ({pos: [lerp(0, 1.5, u), 6, catZ(t) + 14], look: [0, 4, -128], fov: 55})},
  {a: 31.8, b: 33.0, fn: (t, u) => ({pos: [lerp(1.5, 0, u), 2.0, catZ(t) + lerp(5, 9, u)], look: [0, 2, catZ(t) - 20], fov: lerp(55, 80, Math.sin(u * Math.PI)), roll: lerp(0.12, 0, u), shake: 0.07})},
  {a: 33.0, b: 34.6, fn: (t, u) => ({pos: [lerp(3.4, 2.2, u), 1.2, catZ(t) + 5], look: [0, lerp(4, 6, u), catZ(t) - 16], fov: 60, shake: 0.03})},
  {a: 34.6, b: 36.1, fn: (t, u) => ({pos: [lerp(1.2, 0.6, u), 2.2, catZ(t) + lerp(5, 3.8, u)], look: [0, 3, -192], fov: lerp(50, 44, u), shake: lerp(0.03, 0.12, u)})},
  {a: 36.1, b: 38.5, fn: (t, u) => ({pos: [lerp(0, -3, u), 3.5, catZ(t) + lerp(10, 4, u)], look: [0, 4, -206], fov: 55, shake: 0.14 * (1 - u)})},
  {a: 38.5, b: 41.5, fn: (t, u) => ({pos: [lerp(4, 2.5, u), 2.8, catZ(t) - 4], look: [0, 3, catZ(t) - 16], fov: 50})},
  {a: 41.5, b: 44.8, fn: (t, u) => { const e = u * u * (3 - 2 * u); return {pos: [lerp(3, 26, e), lerp(3, 70, e), lerp(catZ(t) + 6, 60, e)], look: [0, lerp(3, 0, e), lerp(catZ(t) - 8, -90, e)], fov: lerp(50, 58, e), shake: 0.01}; }},
];
const camAt = (t: number): Cam => {
  const s = SHOTS.find((x) => t >= x.a && t < x.b) ?? SHOTS[SHOTS.length - 1];
  return s.fn(t, cl((t - s.a) / (s.b - s.a)));
};
const RigCamera: React.FC = () => {
  const f = useCurrentFrame(); const {camera} = useThree(); const t = f / FPS;
  useLayoutEffect(() => {
    const c = camAt(t); const sh = c.shake ?? 0.02;
    const hx = Math.sin(f * 0.21) * sh + Math.sin(f * 0.53) * sh * 0.5, hy = Math.cos(f * 0.17) * sh;
    camera.position.set(c.pos[0] + hx, c.pos[1] + hy, c.pos[2]);
    camera.lookAt(new THREE.Vector3(...c.look));
    if (c.roll) camera.rotateZ(c.roll);
    const pc = camera as THREE.PerspectiveCamera; pc.fov = c.fov; pc.updateProjectionMatrix();
  });
  return null;
};

// ---------- piezas 3D básicas ----------
const Bx: React.FC<{p: V3; s: V3; c: string; e?: string; ei?: number; r?: V3; rough?: number}> = ({p, s, c, e, ei = 0, r, rough = 0.7}) => (
  <mesh position={p} rotation={r}><boxGeometry args={s} /><meshStandardMaterial color={c} emissive={e ?? '#000'} emissiveIntensity={ei} roughness={rough} flatShading /></mesh>
);
const Glow: React.FC<{p: V3; r: number; c: string; o?: number}> = ({p, r, c, o = 0.35}) => (
  <mesh position={p}><sphereGeometry args={[r, 16, 12]} /><meshBasicMaterial color={c} transparent opacity={o} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
);

// ---------- gato avatar (voxel, negro, ojos ámbar, lentes, gorro gris con huella) ----------
const Cat: React.FC<{f: number}> = ({f}) => {
  const t = f / FPS; const z = catZ(t); const sp = catSpeed(t);
  const run = cl(sp / 2.2); const dash = cl(sp / 20); const moving = sp > 0.3;
  const sw = moving ? Math.sin(f * 0.55) * (0.35 + 0.75 * run) : 0;
  const cast = t >= 34.3 && t < 36.4; const cheer = t > 42.4;
  const bob = (moving ? Math.abs(Math.sin(f * 0.55)) * 0.12 : Math.sin(f * 0.12) * 0.03) + (cheer ? Math.abs(Math.sin(f * 0.35)) * 0.5 : 0);
  const armL = cheer ? 2.7 : cast ? 1.5 : -sw * 1.1 - dash * 0.9, armR = cheer ? 2.7 : cast ? 1.5 : sw * 1.1 - dash * 0.9;
  const mouth = cl(ampAt(amp as number[], f) * 1.1); const blink = f % 90 < 4;
  const K = '#15131c', G = '#3d3d46', CR = '#e8dcc0';
  return (
    <group position={[0, bob, z]} rotation={[dash * 0.5, Math.PI + (cheer ? Math.sin(f * 0.1) * 0.5 : 0), 0]} scale={1.15}>
      <Bx p={[-0.17, 0.27, 0]} s={[0.26, 0.54, 0.3]} c={K} r={[sw, 0, 0]} />
      <Bx p={[0.17, 0.27, 0]} s={[0.26, 0.54, 0.3]} c={K} r={[-sw, 0, 0]} />
      <Bx p={[0, 0.9, 0]} s={[0.74, 0.7, 0.42]} c={K} />
      <Bx p={[0, 0.9, 0.22]} s={[0.4, 0.4, 0.04]} c="#2a2733" />
      {/* mochila GPU con ventiladores cian (se lee bien de espaldas) */}
      <Bx p={[0, 0.95, -0.34]} s={[0.56, 0.6, 0.26]} c="#221d36" />
      <Bx p={[-0.14, 1.0, -0.48]} s={[0.17, 0.17, 0.04]} c="#001a1f" e="#00f0ff" ei={3} />
      <Bx p={[0.14, 1.0, -0.48]} s={[0.17, 0.17, 0.04]} c="#001a1f" e="#ff2bd6" ei={3} />
      <Bx p={[0, 0.8, -0.48]} s={[0.4, 0.06, 0.04]} c="#001a1f" e="#00f0ff" ei={3} />
      <group position={[-0.47, 1.2, 0]} rotation={[-armL, 0, 0.1]}><Bx p={[0, -0.28, 0]} s={[0.2, 0.58, 0.24]} c={K} /><Bx p={[0, -0.6, 0]} s={[0.2, 0.14, 0.22]} c="#2a2733" /></group>
      <group position={[0.47, 1.2, 0]} rotation={[-armR, 0, -0.1]}><Bx p={[0, -0.28, 0]} s={[0.2, 0.58, 0.24]} c={K} /><Bx p={[0, -0.6, 0]} s={[0.2, 0.14, 0.22]} c="#2a2733" /></group>
      <group position={[0, 1.75, 0]}>
        <Bx p={[0, 0, 0]} s={[1.0, 0.9, 0.9]} c={K} />
        {/* ojos ámbar */}
        <Bx p={[-0.24, 0.06, 0.46]} s={[0.2, blink ? 0.03 : 0.22, 0.04]} c="#7a4a00" e="#ffb000" ei={1.6} />
        <Bx p={[0.24, 0.06, 0.46]} s={[0.2, blink ? 0.03 : 0.22, 0.04]} c="#7a4a00" e="#ffb000" ei={1.6} />
        {!blink && <Bx p={[-0.19, 0.12, 0.49]} s={[0.05, 0.05, 0.02]} c="#fff" e="#fff" ei={2} />}
        {!blink && <Bx p={[0.29, 0.12, 0.49]} s={[0.05, 0.05, 0.02]} c="#fff" e="#fff" ei={2} />}
        {/* lentes plateados */}
        {[-0.24, 0.24].map((x) => (
          <group key={x} position={[x, 0.06, 0.5]}>
            <Bx p={[0, 0.15, 0]} s={[0.36, 0.04, 0.03]} c="#cfd6e6" e="#cfd6e6" ei={0.5} /><Bx p={[0, -0.15, 0]} s={[0.36, 0.04, 0.03]} c="#cfd6e6" e="#cfd6e6" ei={0.5} />
            <Bx p={[-0.17, 0, 0]} s={[0.04, 0.3, 0.03]} c="#cfd6e6" e="#cfd6e6" ei={0.5} /><Bx p={[0.17, 0, 0]} s={[0.04, 0.3, 0.03]} c="#cfd6e6" e="#cfd6e6" ei={0.5} />
          </group>
        ))}
        <Bx p={[0, -0.2, 0.47]} s={[0.4, 0.2, 0.1]} c="#4a4958" />
        <Bx p={[0, -0.1, 0.53]} s={[0.1, 0.06, 0.04]} c="#8a3a5a" />
        <Bx p={[0, -0.3, 0.5]} s={[0.22, 0.03 + mouth * 0.14, 0.04]} c="#2a0a12" />
        {[-1, 1].map((d) => [0, 1].map((k) => <Bx key={`${d}${k}`} p={[d * 0.52, -0.16 - k * 0.07, 0.44]} s={[0.3, 0.015, 0.015]} c="#fff" />))}
        {/* gorro gris con ribete crema, orejeras, pompón y huella blanca */}
        <Bx p={[0, 0.5, 0]} s={[1.08, 0.36, 0.98]} c={G} />
        <Bx p={[0, 0.33, 0]} s={[1.12, 0.14, 1.02]} c={CR} />
        <Bx p={[0, 0.76, 0]} s={[0.24, 0.16, 0.24]} c={CR} />
        <Bx p={[-0.57, -0.02, 0]} s={[0.1, 0.5, 0.5]} c={G} /><Bx p={[0.57, -0.02, 0]} s={[0.1, 0.5, 0.5]} c={G} />
        <Bx p={[-0.57, -0.34, 0]} s={[0.14, 0.14, 0.14]} c={CR} /><Bx p={[0.57, -0.34, 0]} s={[0.14, 0.14, 0.14]} c={CR} />
        <Bx p={[0, 0.5, 0.5]} s={[0.16, 0.12, 0.03]} c="#fff" e="#fff" ei={0.6} />
        {[-0.12, 0, 0.12].map((x) => <Bx key={x} p={[x, 0.63, 0.5]} s={[0.05, 0.05, 0.03]} c="#fff" e="#fff" ei={0.6} />)}
      </group>
      <pointLight position={[0, 2.2, 1.6]} intensity={9} distance={9} color="#ffe2b0" />
    </group>
  );
};

// ---------- mundo: cielo, sol, rejilla ----------
const SUN_V = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }';
const SUN_F = 'varying vec2 vUv; void main(){ float y = vUv.y; vec3 col = mix(vec3(1.0,0.15,0.65), vec3(1.0,0.9,0.25), y); float band = fract(y*14.0); float th = (0.55 - y)*0.9; if (y < 0.55 && band < th) discard; gl_FragColor = vec4(col,1.0); }';
const SkyRig: React.FC<{t: number}> = ({t}) => {
  const c = camAt(t);
  return (
    <group position={[0, 0, c.pos[2]]}>
      <mesh position={[0, 75, -820]}><circleGeometry args={[110, 64]} /><shaderMaterial vertexShader={SUN_V} fragmentShader={SUN_F} transparent /></mesh>
      <Stars seed={7} n={500} />
    </group>
  );
};
const Floor: React.FC = () => (
  <group position={[0, -16, -90]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}><planeGeometry args={[2600, 2600]} /><meshBasicMaterial color="#0a0418" /></mesh>
    <gridHelper args={[2600, 520, '#ff2bd6', '#5b2bd6']} />
  </group>
);

// ---------- islas, puentes, balizas ----------
const Island: React.FC<{z: number; color: string; lit: number}> = ({z, color, lit}) => {
  const f = useCurrentFrame(); const bob = Math.sin(f * 0.03 + z) * 0.12; const ei = 0.7 + lit * 1.8;
  return (
    <group position={[0, bob, z]}>
      <Bx p={[0, -0.6, 0]} s={[22, 1.2, 44]} c="#170e30" rough={0.5} />
      <Bx p={[0, -2.0, 0]} s={[18, 1.6, 38]} c="#100a22" /><Bx p={[0, -3.6, 0]} s={[12, 1.6, 28]} c="#0c081a" /><Bx p={[0, -5.3, 0]} s={[6, 1.8, 16]} c="#09061a" />
      {Array.from({length: 12}, (_, i) => <Bx key={'l' + i} p={[-11 + i * 2, 0.02, 0]} s={[0.07, 0.03, 44]} c={color} e={color} ei={ei * 0.6} />)}
      {Array.from({length: 23}, (_, i) => <Bx key={'t' + i} p={[0, 0.02, -22 + i * 2]} s={[22, 0.03, 0.07]} c={color} e={color} ei={ei * 0.6} />)}
      <Bx p={[-11, 0.1, 0]} s={[0.22, 0.2, 44]} c={color} e={color} ei={ei * 1.6} /><Bx p={[11, 0.1, 0]} s={[0.22, 0.2, 44]} c={color} e={color} ei={ei * 1.6} />
      <Bx p={[0, 0.1, -22]} s={[22, 0.2, 0.22]} c={color} e={color} ei={ei * 1.6} /><Bx p={[0, 0.1, 22]} s={[22, 0.2, 0.22]} c={color} e={color} ei={ei * 1.6} />
    </group>
  );
};
const Bridge: React.FC<{z: number}> = ({z}) => (
  <group position={[0, -0.25, z]}>
    <Bx p={[0, 0, 0]} s={[3.4, 0.3, 16]} c="#120a28" />
    <Bx p={[-1.7, 0.2, 0]} s={[0.12, 0.12, 16]} c="#00f0ff" e="#00f0ff" ei={2.4} /><Bx p={[1.7, 0.2, 0]} s={[0.12, 0.12, 16]} c="#ff2bd6" e="#ff2bd6" ei={2.4} />
    {Array.from({length: 8}, (_, i) => <Bx key={i} p={[0, 0.17, -7 + i * 2]} s={[0.2, 0.03, 0.9]} c="#fff" e="#ffd23f" ei={1.6} />)}
  </group>
);
const Streaks: React.FC = () => {
  const items = React.useMemo(() => {
    const r = rng(21); const out: {p: V3; c: string}[] = [];
    [-30, -90, -150].forEach((zc) => { for (let i = 0; i < 26; i++) out.push({p: [(r() - 0.5) * 13, 0.6 + r() * 6, zc + (r() - 0.5) * 18], c: r() < 0.5 ? '#00f0ff' : '#ff2bd6'}); });
    return out;
  }, []);
  return <group>{items.map((s, i) => <Bx key={i} p={s.p} s={[0.06, 0.06, 5]} c={s.c} e={s.c} ei={2.6} />)}</group>;
};
const Beacon: React.FC<{z: number; at: number; color: string; t: number}> = ({z, at, color, t}) => {
  const k = sm(t, at, at + 0.9); if (k <= 0.01) return null;
  return (
    <group position={[10.2, 0, z]}>
      <mesh position={[0, 16 * k, 0]} scale={[1, k, 1]}><cylinderGeometry args={[0.4, 0.4, 32, 12]} /><meshBasicMaterial color={color} transparent opacity={0.55} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      <Glow p={[0, 0.5, 0]} r={1.6 * k} c={color} o={0.5} />
    </group>
  );
};
const Coins: React.FC<{f: number}> = ({f}) => (
  <group>
    {COINS.map((c, i) => {
      const cf = COIN_F[i];
      if (f < cf) return <mesh key={i} position={[c.x, 1.5 + Math.sin(f * 0.1 + i) * 0.15, c.z]} rotation={[0, f * 0.12, 0]}><boxGeometry args={[0.55, 0.55, 0.12]} /><meshStandardMaterial color="#ffd23f" emissive="#ffb000" emissiveIntensity={1.5} /></mesh>;
      const d = f - cf; if (d > 12) return null;
      return <mesh key={i} position={[c.x, 1.8, c.z]} rotation={[Math.PI / 2, 0, 0]} scale={1 + d * 0.4}><torusGeometry args={[0.6, 0.06, 6, 24]} /><meshBasicMaterial color="#ffd23f" transparent opacity={1 - d / 12} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>;
    })}
  </group>
);

// ---------- NIVEL 1: ASCI Red ----------
const AsciRed: React.FC<{t: number; f: number}> = ({t, f}) => {
  const cols = 8, rows = 3, n = cols * rows; const lit = Math.floor(sm(t, 6.7, 10.6) * n);
  return (
    <group position={[0, 0, -10]}>
      {Array.from({length: n}, (_, i) => {
        const c = i % cols, r = Math.floor(i / cols); const x = (c - (cols - 1) / 2) * 1.45, z = -r * 2.6;
        const on = i < lit; const wave = t > 10.7 && t < 15 ? 0.5 + 0.5 * Math.sin(f * 0.3 - i * 0.5) : 0.6;
        const col = i % 2 ? '#ff2bd6' : '#00f0ff';
        return (
          <group key={i} position={[x, 1.2, z]}>
            <Bx p={[0, 0, 0]} s={[1.2, 2.4, 1.0]} c="#cdbf9f" />
            <Bx p={[0, 0, 0.52]} s={[1.0, 2.0, 0.05]} c="#1a1626" />
            {[0, 1, 2, 3, 4].map((k) => <Bx key={k} p={[0, -0.8 + k * 0.4, 0.56]} s={[0.8, 0.09, 0.03]} c={on ? col : '#2a1a2e'} e={on ? col : '#000'} ei={on ? 1.2 + 1.6 * wave : 0} />)}
          </group>
        );
      })}
      <Glow p={[0, 2, -2]} r={9} c="#7c3aed" o={0.08 + 0.12 * sm(t, 6.7, 10.6)} />
      <pointLight position={[0, 4, 4]} intensity={40} distance={30} color="#b27cff" />
    </group>
  );
};

// ---------- NIVEL 2: El Capitan ----------
const ElCapitan: React.FC<{t: number; f: number}> = ({t, f}) => {
  const cols = 12, rows = 6; const flash = t > 20.7 ? 1 + 3 * Math.exp(-(t - 20.7) * 3) : 1;
  const ring = cl((t - 20.7) / 1.4);
  return (
    <group position={[0, 0, ZI[1] - 12]}>
      {Array.from({length: cols * rows}, (_, i) => {
        const c = i % cols, r = Math.floor(i / cols); const x = (c - (cols - 1) / 2) * 1.3, y = 0.7 + r * 1.35;
        const dist = Math.hypot(c - (cols - 1) / 2, r - 2.5); const d0 = 15.9 + dist * 0.06; const k = sm(t, d0, d0 + 0.5);
        if (k <= 0) return null;
        const col = (c + r) % 2 ? '#00f0ff' : '#b27cff'; const w = 0.7 + 0.3 * Math.sin(f * 0.25 - dist);
        return (
          <group key={i} position={[x, y - (1 - k) * 12, 0]}>
            <Bx p={[0, 0, 0]} s={[1.2, 1.25, 1.0]} c="#0e0a1c" rough={0.35} />
            {[-0.35, 0, 0.35].map((yy) => <Bx key={yy} p={[0, yy, 0.52]} s={[1.0, 0.08, 0.03]} c={col} e={col} ei={1.4 * w * flash} />)}
          </group>
        );
      })}
      <mesh position={[0, 4.5, -1.5]}><planeGeometry args={[24, 13]} /><meshBasicMaterial color="#7c3aed" transparent opacity={0.22 + 0.2 * sm(t, 16, 19)} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      {ring > 0 && ring < 1 && <mesh position={[0, 4.5, 2]}><torusGeometry args={[ring * 46, 0.2, 8, 80]} /><meshBasicMaterial color="#ff2bd6" transparent opacity={1 - ring} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>}
      <pointLight position={[0, 5, 8]} intensity={80} distance={40} color="#00f0ff" />
    </group>
  );
};

// ---------- NIVEL 3: Shuttle vs Falcon 9 ----------
const landY = (t: number) => { const p = cl((t - 27.0) / 2.7); return 0.4 + 38 * (1 - p) * (1 - p); };
const Cyl: React.FC<{p: V3; r: number; h: number; c: string; e?: string; ei?: number}> = ({p, r, h, c, e, ei = 0}) => (
  <mesh position={p}><cylinderGeometry args={[r, r, h, 20]} /><meshStandardMaterial color={c} emissive={e ?? '#000'} emissiveIntensity={ei} roughness={0.5} /></mesh>
);
const Pad: React.FC<{t: number; f: number}> = ({t, f}) => {
  const zc = ZI[2] - 8; const hot = sm(t, 30.4, 31.2);
  const p = cl((t - 27.0) / 2.7); const y = landY(t); const speed = 76 * (1 - p) / 2.7; const landed = t >= 29.7;
  const flame = landed ? Math.max(0, 1 - (t - 29.7) / 0.2) : cl(0.5 + speed * 0.12, 0, 4);
  const leg = sm(t, 28.7, 29.6);
  const dust = cl((t - 29.7) / 1.2);
  return (
    <group position={[0, 0, zc]}>
      <Bx p={[0, 0.2, 0]} s={[13, 0.4, 12]} c="#2b2540" /><Bx p={[0, 0.41, 0]} s={[13, 0.03, 0.2]} c="#ffd23f" e="#ffd23f" ei={1.4} /><Bx p={[0, 0.41, 5.8]} s={[13, 0.03, 0.2]} c="#ffd23f" e="#ffd23f" ei={1.4} />
      <Bx p={[-6.5, 7, -1]} s={[0.5, 14, 0.5]} c="#6c6a80" />{[3.5, 7, 10.5].map((y0) => <Bx key={y0} p={[-4.7, y0, -1]} s={[3.6, 0.25, 0.25]} c="#6c6a80" />)}
      {/* SHUTTLE */}
      {t > 23.1 && (
        <group position={[-2.6, 0, 0]} scale={sm(t, 23.1, 23.6)}>
          <Cyl p={[0, 4.9, 0]} r={0.55} h={9} c="#d9701f" e={hot > 0 ? '#ff2040' : '#3a1500'} ei={hot > 0 ? hot * 1.8 : 0.4} />
          <mesh position={[0, 10.1, 0]}><coneGeometry args={[0.55, 1.4, 20]} /><meshStandardMaterial color="#d9701f" /></mesh>
          {[-0.95, 0.95].map((x) => <group key={x}><Cyl p={[x, 4.2, 0]} r={0.3} h={7.5} c="#e6e8f0" /><mesh position={[x, 8.35, 0]}><coneGeometry args={[0.3, 0.9, 16]} /><meshStandardMaterial color="#e6e8f0" /></mesh></group>)}
          <Bx p={[0, 4.6, 0.95]} s={[0.55, 4.2, 0.5]} c="#e6e8f0" /><Bx p={[0, 2.6, 1.1]} s={[3.0, 0.1, 1.5]} c="#e6e8f0" /><Bx p={[0, 3.3, 1.3]} s={[0.1, 1.1, 0.8]} c="#2a2a33" />
        </group>
      )}
      {/* FALCON 9 aterrizando */}
      {t > 26.8 && (
        <group position={[2.8, y, 0]}>
          <Cyl p={[0, 3.5, 0]} r={0.4} h={7} c="#f1f3f8" /><Cyl p={[0, 6.8, 0]} r={0.405} h={0.5} c="#15131c" />
          {[0, 1, 2, 3].map((i) => <Bx key={i} p={[Math.cos(i * Math.PI / 2) * 0.55, 6.6, Math.sin(i * Math.PI / 2) * 0.55]} s={[0.5, 0.05, 0.35]} c="#15131c" r={[0, -i * Math.PI / 2, 0]} />)}
          {[0, 1, 2, 3].map((i) => (
            <group key={i} position={[0, 0.3, 0]} rotation={[0, i * Math.PI / 2 + Math.PI / 4, 0]}>
              <group rotation={[0, 0, -0.15 - leg * 0.65]}><Bx p={[0.9, -0.1, 0]} s={[1.8, 0.07, 0.1]} c="#2a2a33" /></group>
            </group>
          ))}
          {flame > 0 && (
            <group position={[0, -0.2 - flame * 0.6, 0]} scale={[1 + 0.15 * Math.sin(f), flame, 1 + 0.15 * Math.cos(f)]}>
              <mesh rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.38, 2.4, 14]} /><meshBasicMaterial color="#ffa030" transparent opacity={0.9} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
              <mesh position={[0, 0.5, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.22, 1.6, 12]} /><meshBasicMaterial color="#fff2c0" transparent opacity={0.95} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
            </group>
          )}
          {flame > 0 && <pointLight position={[0, -1, 0]} intensity={60} distance={18} color="#ff9a40" />}
        </group>
      )}
      {landed && dust > 0 && dust < 1 && <mesh position={[2.8, 0.5, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={1 + dust * 6}><ringGeometry args={[0.8, 1.4, 32]} /><meshBasicMaterial color="#d8c8ff" transparent opacity={0.6 * (1 - dust)} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>}
      <pointLight position={[0, 6, 8]} intensity={50} distance={30} color="#ff7ad9" />
    </group>
  );
};

// ---------- NIVEL 4: jefe IMPOSIBLE + chip ----------
const BOSS = (() => { const r = rng(5); const out: {c: number; r: number; v: V3; s: number}[] = []; for (let c = 0; c < 7; c++) for (let rr = 0; rr < 9; rr++) out.push({c, r: rr, v: [(c - 3) * 1.1 + (r() - 0.5) * 3, (rr - 4) * 0.7 + 3 + r() * 4, 1 + r() * 3], s: r() - 0.5}); return out; })();
const Boss: React.FC<{t: number; f: number}> = ({t, f}) => {
  const zc = ZI[3] - 12; const dt = Math.max(0, t - 36.1); const gone = sm(t, 37.0, 38.0);
  if (gone >= 1) return null;
  return (
    <group position={[0, 0, zc]}>
      {BOSS.map((b, i) => {
        const x = (b.c - 3) * 1.3, y = 0.7 + b.r * 1.3;
        const hit = t > 35.5 && t < 36.1 ? 0.6 + 0.4 * Math.sin(f * 1.5) : 0;
        const pulse = 0.35 + 0.25 * Math.sin(f * 0.2 + i) + hit * 1.2;
        const pos: V3 = dt > 0 ? [x + b.v[0] * dt, y + b.v[1] * dt - 4.5 * dt * dt, b.v[2] * dt] : [x, y, 0];
        return (
          <mesh key={i} position={pos} rotation={[dt * b.s * 9, dt * b.s * 7, dt * b.s * 5]} scale={1 - gone}>
            <boxGeometry args={[1.2, 1.2, 1.2]} /><meshStandardMaterial color="#14081c" emissive={dt > 0 ? '#ffffff' : '#ff1e44'} emissiveIntensity={dt > 0 ? Math.max(0.2, 2 - dt * 3) : pulse} roughness={0.5} flatShading />
          </mesh>
        );
      })}
      <pointLight position={[0, 6, 6]} intensity={70} distance={30} color="#ff2040" />
    </group>
  );
};
const Chip: React.FC<{t: number; f: number}> = ({t, f}) => {
  const zc = ZI[3] - 17; const k = 0.18 + 0.82 * sm(t, 36.1, 37.2); const fl = 0.8 + 0.2 * Math.sin(f * 0.4);
  return (
    <group position={[0, 6.2, zc]} rotation={[0, Math.sin(f * 0.02) * 0.1, 0]}>
      <Bx p={[0, 0, 0]} s={[9, 9, 0.5]} c="#0b1c2e" />
      <Bx p={[0, 0, 0.4]} s={[4.4, 4.4, 0.7]} c="#142a4a" e="#00f0ff" ei={0.3 + 0.8 * k * fl} />
      <Bx p={[0, 0, 0.8]} s={[2.2, 2.2, 0.2]} c="#082030" e="#ff2bd6" ei={0.3 + 1.1 * k * fl} />
      {Array.from({length: 10}, (_, i) => {
        const o = -3.6 + i * 0.8; const col = i % 2 ? '#00f0ff' : '#ff2bd6';
        return (
          <group key={i}>
            <Bx p={[o, 3.3, 0.3]} s={[0.07, 1.8, 0.07]} c={col} e={col} ei={2 * k} /><Bx p={[o, -3.3, 0.3]} s={[0.07, 1.8, 0.07]} c={col} e={col} ei={2 * k} />
            <Bx p={[3.3, o, 0.3]} s={[1.8, 0.07, 0.07]} c={col} e={col} ei={2 * k} /><Bx p={[-3.3, o, 0.3]} s={[1.8, 0.07, 0.07]} c={col} e={col} ei={2 * k} />
            <Bx p={[o, 4.6, 0]} s={[0.3, 0.5, 0.2]} c="#d4b050" /><Bx p={[o, -4.6, 0]} s={[0.3, 0.5, 0.2]} c="#d4b050" />
            <Bx p={[4.6, o, 0]} s={[0.5, 0.3, 0.2]} c="#d4b050" /><Bx p={[-4.6, o, 0]} s={[0.5, 0.3, 0.2]} c="#d4b050" />
          </group>
        );
      })}
      <Glow p={[0, 0, 1.5]} r={7 * k} c="#00f0ff" o={0.1 + 0.25 * k} />
      <pointLight position={[0, 0, 5]} intensity={60 * k} distance={30} color="#00f0ff" />
    </group>
  );
};
const BeamFx: React.FC<{t: number; f: number}> = ({t, f}) => {
  const zc = catZ(t); const orb = sm(t, 34.4, 35.5); const on = t >= 35.5 && t < 36.3;
  const len = zc - 1.2 - (ZI[3] - 11.4); const w = 0.3 + 0.15 * Math.sin(f * 1.2);
  return (
    <group>
      {t > 34.3 && t < 36.3 && <Glow p={[0, 2.7, zc - 1.4]} r={0.15 + 0.8 * orb} c="#7ff6ff" o={0.9} />}
      {on && <mesh position={[0, 2.7, zc - 1.2 - len / 2]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[w * (1 - (t - 35.5) / 3), w, len, 12]} /><meshBasicMaterial color="#7ff6ff" transparent opacity={0.85} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>}
    </group>
  );
};

const Scene: React.FC<{f: number}> = ({f}) => {
  const t = f / FPS;
  return (
    <>
      <color attach="background" args={['#0a0418']} />
      <fog attach="fog" args={['#1a0a3a', 180, 1000]} />
      <ambientLight intensity={0.9} color="#7a66c8" />
      <directionalLight position={[-12, 24, 14]} intensity={1.1} color="#ff7ad9" />
      <directionalLight position={[14, 10, -10]} intensity={0.8} color="#00f0ff" />
      <RigCamera />
      <SkyRig t={t} />
      <Floor />
      <Island z={ZI[0]} color="#b27cff" lit={sm(t, 6.4, 8)} /><Island z={ZI[1]} color="#00f0ff" lit={sm(t, 15.4, 17)} />
      <Island z={ZI[2]} color="#ff9a40" lit={sm(t, 22.3, 24)} /><Island z={ZI[3]} color="#ff2bd6" lit={sm(t, 32.2, 34)} />
      {[-30, -90, -150].map((z) => <Bridge key={z} z={z} />)}
      <Streaks />
      <Beacon z={ZI[0]} at={6.4} color="#b27cff" t={t} /><Beacon z={ZI[1]} at={15.4} color="#00f0ff" t={t} />
      <Beacon z={ZI[2]} at={22.3} color="#ff9a40" t={t} /><Beacon z={ZI[3]} at={36.1} color="#ff2bd6" t={t} />
      <Coins f={f} />
      <AsciRed t={t} f={f} /><ElCapitan t={t} f={f} /><Pad t={t} f={f} />
      {t > 31.5 && <><Boss t={t} f={f} /><Chip t={t} f={f} /></>}<BeamFx t={t} f={f} />
      <Cat f={f} />
    </>
  );
};

// ---------- 2D: HUD, tarjetas, subtítulos ----------
const levelAt = (t: number) => (t < 15.2 ? 1 : t < 22.1 ? 2 : t < 31.9 ? 3 : t < 37.1 ? 4 : 5);
const Hud: React.FC<{f: number}> = ({f}) => {
  const t = f / FPS; const lv = levelAt(t);
  const power = interpolate(t, [0, 6.4, 15.4, 22.4, 32.5, 37], [0.05, 0.15, 0.5, 0.72, 1, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const score = COIN_F.filter((c) => c <= f).length * 100;
  const blink = power > 0.97 && Math.floor(f / 6) % 2 === 0; const segs = 14;
  return (
    <AbsoluteFill style={{fontFamily: PX, color: '#fff'}}>
      <div style={{position: 'absolute', top: 262, left: 44, right: 44}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{width: 62, height: 62, background: '#15131c', border: '5px solid #FFD23F', position: 'relative'}}>
            <div style={{position: 'absolute', left: 6, top: 2, width: 40, height: 14, background: '#3d3d46'}} />
            <div style={{position: 'absolute', left: 10, top: 24, width: 10, height: 10, background: '#ffb000'}} /><div style={{position: 'absolute', left: 32, top: 24, width: 10, height: 10, background: '#ffb000'}} />
          </div>
          <div>
            <div style={{fontSize: 20, textShadow: '3px 3px 0 #000'}}>NARRADOR · LV {Math.min(lv, 4)}</div>
            <div style={{display: 'flex', gap: 4, marginTop: 10}}>
              {Array.from({length: segs}).map((_, i) => {
                const on = i < Math.round(power * segs); const hue = lerp(175, 315, i / segs);
                return <div key={i} style={{width: 26, height: 16, border: '2px solid #000', background: on ? `hsl(${hue} 100% ${blink ? 75 : 55}%)` : 'rgba(255,255,255,.14)', boxShadow: on ? `0 0 10px hsl(${hue} 100% 55%)` : 'none'}} />;
              })}
            </div>
          </div>
          <div style={{marginLeft: 'auto', textAlign: 'right'}}>
            <div style={{fontSize: 14, color: '#FFD23F'}}>SCORE</div>
            <div style={{fontSize: 26, marginTop: 8, textShadow: '3px 3px 0 #000'}}>{String(score).padStart(6, '0')}</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
const LevelCard: React.FC<{at: number; n: string; sub: string; color?: string}> = ({at, n, sub, color = '#FFD23F'}) => {
  const f = useCurrentFrame(); const d = f - sec(at); const dur = sec(1.6); if (d < 0 || d > dur) return null;
  const s = spring({frame: d, fps: FPS, config: {damping: 10, stiffness: 200}}); const out = interpolate(d, [dur - 6, dur], [1, 0], {extrapolateLeft: 'clamp'});
  return (
    <AbsoluteFill style={{alignItems: 'center', top: '22%', height: 'auto', opacity: out}}>
      <div style={{fontFamily: PX, fontSize: 88, color: '#fff', transform: `scale(${s})`, textShadow: '7px 7px 0 #000'}}>{n}</div>
      <div style={{fontFamily: PX, fontSize: 28, marginTop: 22, background: color, color: '#1a0a3a', padding: '14px 20px', border: '4px solid #000', transform: `translateX(${(1 - s) * -500}px)`}}>{sub}</div>
    </AbsoluteFill>
  );
};
const Card: React.FC<{at: number; dur: number; x: number; y?: number; w?: number; accent?: string; children: React.ReactNode}> = ({at, dur, x, y = 470, w = 560, accent = '#00f0ff', children}) => {
  const f = useCurrentFrame(); const a = sec(at), b = sec(at + dur); if (f < a || f > b) return null;
  const s = spring({frame: f - a, fps: FPS, config: {damping: 14, stiffness: 190}}); const out = interpolate(f, [b - 6, b], [1, 0], {extrapolateLeft: 'clamp'});
  return <div style={{position: 'absolute', left: x, top: y, width: w, background: 'rgba(10,4,24,.86)', border: `5px solid ${accent}`, boxShadow: `8px 8px 0 #000, 0 0 40px ${accent}88`, padding: '18px 22px', fontFamily: PX, color: '#fff', transform: `scale(${s})`, transformOrigin: 'top left', opacity: out}}>{children}</div>;
};
const Count: React.FC<{t: number; a: number; b: number; to: number; dec?: number}> = ({t, a, b, to, dec = 2}) => <>{(to * Math.pow(cl((t - a) / (b - a)), 0.5)).toFixed(dec)}</>;
const Overlay: React.FC<{f: number}> = ({f}) => {
  const t = f / FPS;
  const hook = t < 6.4;
  const bossHp = interpolate(t, [33.4, 35.5, 36.1], [1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const typed = '¿QUÉ ESTÁS CONSTRUYENDO?'; const n = Math.round(interpolate(t, [43.2, 44.6], [0, typed.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const lg = spring({frame: f - sec(42.4), fps: FPS, config: {damping: 8, stiffness: 200, mass: 0.7}});
  const swap = t >= 41.8;
  return (
    <>
      {hook && (
        <AbsoluteFill style={{fontFamily: PX, alignItems: 'center', top: 420, height: 'auto', transform: `translateX(${t < 0.5 ? 0 : Math.sin(f * 2.2) * 2}px)`, opacity: interpolate(t, [6.0, 6.4], [1, 0], {extrapolateLeft: 'clamp'})}}>
          <div style={{fontSize: 96, color: '#00f0ff', textShadow: '7px 7px 0 #000'}}>1997</div>
          <div style={{fontSize: 78, color: '#fff', marginTop: 22, textShadow: '7px 7px 0 #000'}}>1 TERAFLOP</div>
          <div style={{fontSize: 66, color: '#ff2bd6', marginTop: 22, textShadow: '7px 7px 0 #000'}}>= MILAGRO</div>
        </AbsoluteFill>
      )}
      <LevelCard at={6.4} n="NIVEL 1" sub="1997 · ASCI RED" color="#b27cff" />
      <LevelCard at={15.4} n="NIVEL 2" sub="HOY · EL CAPITAN" color="#00f0ff" />
      <LevelCard at={22.3} n="NIVEL 3" sub="ÓRBITA · COSTO POR KG" color="#ff9a40" />
      <LevelCard at={32.2} n="¡BOSS!" sub="LO IMPOSIBLE" color="#ff2bd6" />
      <Card at={8.3} dur={7} x={44} accent="#b27cff">
        <div style={{fontSize: 22, color: '#b27cff'}}>ASCI RED · TOP500 Nº1</div>
        <div style={{fontSize: 72, marginTop: 16, textShadow: '4px 4px 0 #000'}}><Count t={t} a={8.6} b={13} to={1.07} /> <span style={{fontSize: 30, color: '#FFD23F'}}>TFLOPS</span></div>
        <div style={{fontSize: 18, color: '#9e8cc9', marginTop: 12}}>9,152 PROCESADORES · 1997</div>
      </Card>
      <Card at={17.2} dur={5} x={44} accent="#00f0ff">
        <div style={{fontSize: 22, color: '#00f0ff'}}>EL CAPITAN · LLNL</div>
        <div style={{fontSize: 72, marginTop: 16, textShadow: '4px 4px 0 #000'}}><Count t={t} a={17.4} b={19.9} to={1.74} /> <span style={{fontSize: 30, color: '#FFD23F'}}>EFLOPS</span></div>
        <div style={{fontSize: 18, color: '#9e8cc9', marginTop: 12}}>10¹² → 10¹⁸ OPS/SEG</div>
      </Card>
      <Card at={24.3} dur={7.5} x={36} w={470} y={470} accent="#ff3b5c">
        <div style={{fontSize: 22, color: '#ff3b5c'}}>SPACE SHUTTLE</div>
        <div style={{fontSize: 52, marginTop: 14, textShadow: '4px 4px 0 #000'}}>$54,500</div><div style={{fontSize: 16, color: '#9e8cc9', marginTop: 8}}>POR KG A ÓRBITA</div>
      </Card>
      <Card at={28.8} dur={3} x={560} w={470} y={470} accent="#00f0ff">
        <div style={{fontSize: 22, color: '#00f0ff'}}>FALCON 9 · REUSO</div>
        <div style={{fontSize: 52, marginTop: 14, textShadow: '4px 4px 0 #000'}}>≈$2,700</div><div style={{fontSize: 16, color: '#9e8cc9', marginTop: 8}}>POR KG · FUENTE: NASA NTRS</div>
      </Card>
      {t >= 33.2 && t < 38.6 && (
        <div style={{position: 'absolute', left: 80, right: 80, top: 470, fontFamily: PX, opacity: t > 37.8 ? 0 : 1}}>
          <div style={{fontSize: 22, color: '#ff2bd6', textShadow: '4px 4px 0 #000', marginBottom: 12}}>BOSS · IMPOSIBLE</div>
          <div style={{height: 30, background: '#2a0a1e', border: '5px solid #000', boxShadow: '0 0 20px #ff2040'}}><div style={{width: `${bossHp * 100}%`, height: '100%', background: 'linear-gradient(90deg,#ff1e44,#ff9a40)'}} /></div>
        </div>
      )}
      <Punch text=">1,000,000×" at={20.6} dur={1.4} size={86} y={0.4} color="#ff2bd6" rotate={-3} />
      <Punch text="20× MENOS" at={30.6} dur={1.4} size={100} y={0.4} rotate={-5} />
      <Punch text="¡K.O.!" at={36.1} dur={1.5} size={150} y={0.34} color="#ff2040" rotate={4} />
      {t >= 37.1 && (
        <AbsoluteFill style={{fontFamily: PX, alignItems: 'center', top: 450, height: 'auto'}}>
          <div style={{fontSize: 40, color: '#00f0ff', textShadow: '5px 5px 0 #000'}}>1 TFLOPS</div>
          <div style={{position: 'relative', marginTop: 22}}>
            <div style={{fontSize: 34, color: swap ? '#7a6c99' : '#ff2bd6', textShadow: '5px 5px 0 #000'}}>= MILAGRO</div>
            {swap && <div style={{position: 'absolute', left: 0, top: '48%', height: 8, width: '100%', background: '#ff3b5c'}} />}
          </div>
          {swap && <div style={{fontSize: 26, color: '#FFD23F', marginTop: 20, textShadow: '4px 4px 0 #000'}}>= ERROR DE REDONDEO</div>}
        </AbsoluteFill>
      )}
      {t >= 42.4 && (
        <div style={{position: 'absolute', left: 90, right: 90, top: 790, transform: `scale(${0.5 + 0.5 * lg})`, opacity: Math.min(1, lg * 1.5), fontFamily: PX, background: 'rgba(10,4,24,.9)', border: '5px solid #FFD23F', boxShadow: '8px 8px 0 #000, 0 0 40px #FFD23F88', padding: '18px 22px', display: 'flex', alignItems: 'center', gap: 20}}>
          <svg width="64" height="64" viewBox="0 0 24 24"><polygon points="12,1 15,9 23,9 17,14 19,22 12,17.5 5,22 7,14 1,9 9,9" fill="#FFD23F" stroke="#000" strokeWidth="1.2" /></svg>
          <div><div style={{fontSize: 20, color: '#FFD23F'}}>LOGRO DESBLOQUEADO</div><div style={{fontSize: 13, color: '#cfeeff', marginTop: 10}}>COMPUTE ×1,000,000</div></div>
        </div>
      )}
      {t >= 43.1 && <div style={{position: 'absolute', left: 90, right: 90, top: 960, fontFamily: PX, fontSize: 20, color: '#58B7FF', background: '#0d0620', border: '4px solid #58B7FF', padding: '16px 18px'}}>{typed.slice(0, n)}{Math.floor(f / 10) % 2 ? '█' : ''}</div>}
    </>
  );
};

const ES: {s: number; e: number; t: string}[] = [
  {s: 0, e: 4.1, t: 'En 1997, una máquina llegó a 1 teraflop.'}, {s: 4.1, e: 6.6, t: 'El mundo lo llamó un milagro.'},
  {s: 6.6, e: 10.6, t: 'ASCI Red. Más de nueve mil procesadores.'}, {s: 10.6, e: 15.7, t: 'Un billón de operaciones por segundo. La más rápida del planeta.'},
  {s: 15.7, e: 20.0, t: 'Nivel dos. El Capitan. 1,7 exaflops.'}, {s: 20.0, e: 22.4, t: 'Más de un millón de veces más rápida.'},
  {s: 22.4, e: 27.5, t: 'Nivel tres. Un kilo a órbita costaba 54 mil dólares en el Shuttle.'}, {s: 27.5, e: 32.2, t: 'Con cohetes reutilizables, unos 2,700. Veinte veces menos.'},
  {s: 32.2, e: 37.1, t: 'Cuando algo se vuelve veinte veces más barato, alguien construye lo que antes era imposible.'},
  {s: 37.1, e: 40.8, t: 'En 1997, un teraflop era un milagro.'}, {s: 40.8, e: 42.9, t: 'Hoy es un error de redondeo.'}, {s: 42.9, e: 46, t: '¿Y tú, qué estás construyendo con eso?'},
];
const SubES: React.FC<{t: number}> = ({t}) => {
  const l = ES.find((x) => t >= x.s && t < x.e); if (!l) return null;
  return (
    <div style={{position: 'absolute', top: 1425, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{maxWidth: 920, textAlign: 'center', fontFamily: 'Inter', fontWeight: 600, fontSize: 38, lineHeight: 1.3, color: '#fff', background: 'rgba(10,4,24,.8)', border: '2px solid rgba(0,240,255,.55)', padding: '12px 26px', textShadow: '0 2px 6px #000'}}>{l.t}</div>
    </div>
  );
};

// ---------- SFX ----------
const sfx = (name: string, at: number, vol = 0.5, d = 1.2) => <Sequence key={`${name}${at}`} from={Math.max(0, sec(at))} durationInFrames={sec(d)}><Audio src={staticFile(`sfx/${name}.wav`)} volume={vol} /></Sequence>;

export const Compute: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS;
  const fade = interpolate(f, [COMPUTE_DUR - 12, COMPUTE_DUR], [1, 0], {extrapolateLeft: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#05020c', opacity: fade}}>
      <ThreeCanvas width={W} height={H} camera={{fov: 50, near: 0.1, far: 1800}}>
        <Scene f={f} />
      </ThreeCanvas>
      {[6.3, 15.0, 22.0, 31.8, 41.5].map((c) => <Whip key={c} at={c} dir={c > 20 ? -1 : 1} />)}
      {[6.4, 15.4, 22.3, 32.2].map((c) => <Flash key={c} at={c} dur={0.35} color="#00f0ff" peak={0.4} />)}
      <Flash at={20.7} dur={0.4} color="#ff2bd6" peak={0.42} /><Flash at={36.1} dur={0.5} color="#ffffff" peak={0.45} /><Flash at={29.7} dur={0.3} color="#ffd23f" peak={0.35} />
      <Sparkles at={36.2} dur={1.6} cy={0.5} color="#7ff6ff" /><Sparkles at={42.4} dur={1.6} cy={0.45} />
      <Vignette strength={0.45} /><Grain amount={0.04} />
      <Hud f={f} />
      <Overlay f={f} />
      <ChunkSubs words={WORDS_EN} keys={['teraflop', 'exaflops', 'million', 'twenty', 'cheaper', 'impossible', 'miracle', 'rounding', 'error']} bottom={0.54} size={80} keyColor="#FFD23F" />
      <SubES t={t} />
      <Audio src={staticFile('voz.wav')} />
      <Audio src={staticFile('sfx/pad.wav')} volume={0.09} loop />
      {COIN_SFX.map((c) => <Sequence key={c} from={c} durationInFrames={sec(0.5)}><Audio src={staticFile('sfx/coin.wav')} volume={0.22} /></Sequence>)}
      {sfx('hit', 0.0, 0.45)}{sfx('blip', 0.15)}{sfx('hit', 2.7, 0.4)}{sfx('whoosh', 6.2, 0.35)}{sfx('powerup', 6.5, 0.35)}
      {sfx('riser', 12.4, 0.25, 2.8)}{sfx('whoosh', 14.9, 0.45)}{sfx('powerup', 15.5, 0.35)}{sfx('hit', 20.7, 0.6)}{sfx('glitch', 20.7, 0.3)}
      {sfx('whoosh', 21.9, 0.45)}{sfx('blip', 24.3)}{sfx('coin', 28.8, 0.4)}{sfx('hit', 29.7, 0.65)}{sfx('powerup', 30.6, 0.4)}{sfx('whoosh', 31.7, 0.45)}
      {sfx('riser', 33.6, 0.3, 2.5)}{sfx('beam', 35.5, 0.5)}{sfx('hit', 36.1, 0.75)}{sfx('glitch', 36.1, 0.3)}{sfx('sparkle', 36.4, 0.4)}
      {sfx('whoosh', 41.2, 0.4)}{sfx('powerup', 42.4, 0.5)}{sfx('sparkle', 42.4, 0.4)}{sfx('pop', 43.1, 0.5)}
    </AbsoluteFill>
  );
};
