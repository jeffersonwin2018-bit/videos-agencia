// Mundo 3D de la historia por niveles: synthwave + islas voxel flotantes, una por nivel.
import React, {useLayoutEffect, useMemo} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {useCurrentFrame, spring} from 'remotion';
import {FPS, T, ISL, camAt, p01, lerp, inR} from './timeline';

type V3 = [number, number, number];
const rng = (seed: number) => {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0; let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const useT = () => useCurrentFrame() / FPS;
const pop = (t: number, at: number, damping = 11) => (t < at ? 0 : spring({frame: Math.round((t - at) * FPS), fps: FPS, config: {damping, stiffness: 170}}));

// ---------- primitivas
const Box: React.FC<{p?: V3; s: V3; c: string; e?: string; ei?: number; r?: V3; o?: number; metal?: number}> = ({p = [0, 0, 0], s, c, e, ei = 0, r, o = 1, metal = 0}) => (
  <mesh position={p} rotation={r}>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} emissive={e ?? '#000'} emissiveIntensity={ei} roughness={0.7} metalness={metal} flatShading transparent={o < 1} opacity={o} />
  </mesh>
);

// Texto en 3D con textura de canvas (fuente ya cargada antes de montar el canvas)
export const Label: React.FC<{text: string; p: V3; h?: number; color?: string; bg?: string; font?: string; r?: V3; glow?: number; border?: string}> = ({
  text, p, h = 0.8, color = '#ffffff', bg, font = 'Archivo Black', r, glow = 0.9, border,
}) => {
  const {tex, aspect} = useMemo(() => {
    const c = document.createElement('canvas'); const g = c.getContext('2d')!;
    const fs = 120; g.font = `${fs}px "${font}"`;
    const w = Math.ceil(g.measureText(text).width) + 80; c.width = w; c.height = fs + 70;
    if (bg) { g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); }
    if (border) { g.strokeStyle = border; g.lineWidth = 14; g.strokeRect(7, 7, c.width - 14, c.height - 14); }
    g.font = `${fs}px "${font}"`; g.textBaseline = 'middle'; g.textAlign = 'center';
    g.lineWidth = 16; g.strokeStyle = 'rgba(0,0,0,0.85)'; if (!bg) g.strokeText(text, c.width / 2, c.height / 2 + 6);
    g.fillStyle = color; g.fillText(text, c.width / 2, c.height / 2 + 6);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return {tex: t, aspect: c.width / c.height};
  }, [text, color, bg, font, border]);
  return (
    <mesh position={p} rotation={r}>
      <planeGeometry args={[h * aspect, h]} />
      <meshBasicMaterial map={tex} transparent toneMapped={false} opacity={glow > 0 ? 1 : 1} />
    </mesh>
  );
};

function windowTex(seed: number, cols: number, rows: number, lit: string, off = '#1b1730', litRatio = 0.55) {
  const c = document.createElement('canvas'); c.width = cols * 16; c.height = rows * 16;
  const g = c.getContext('2d')!; g.fillStyle = '#0d0a18'; g.fillRect(0, 0, c.width, c.height);
  const r = rng(seed);
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    g.fillStyle = r() < litRatio ? lit : off; g.globalAlpha = 0.75 + r() * 0.25; g.fillRect(x * 16 + 4, y * 16 + 3, 8, 10);
  }
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t;
}

// Edificio con ventanas. grow escala la altura desde el piso.
export const Building: React.FC<{p: V3; w: number; h: number; d: number; color: string; lit?: string; label?: string; labelColor?: string; grow?: number; seed?: number; shake?: number; tint?: number; opacity?: number; glow?: number}> = ({
  p, w, h, d, color, lit = '#FFC870', label, labelColor = '#fff', grow = 1, seed = 1, shake = 0, tint = 0, opacity = 1, glow = 0,
}) => {
  const tex = useMemo(() => windowTex(seed, Math.max(2, Math.round(w * 1.6)), Math.max(3, Math.round(h * 1.4)), lit), [seed, w, h, lit]);
  if (grow <= 0.001) return null;
  const hh = h * grow;
  const col = new THREE.Color(color).lerp(new THREE.Color('#ff2a3d'), tint).getStyle();
  return (
    <group position={[p[0] + shake, p[1], p[2]]}>
      <mesh position={[0, hh / 2, 0]}>
        <boxGeometry args={[w, hh, d]} />
        <meshStandardMaterial color={col} roughness={0.8} flatShading transparent={opacity < 1} opacity={opacity} emissive={glow > 0 ? '#3dffa0' : '#000'} emissiveIntensity={glow * 0.6} />
      </mesh>
      {/* fachada con ventanas */}
      <mesh position={[0, hh / 2, d / 2 + 0.01]}>
        <planeGeometry args={[w * 0.86, hh * 0.9]} />
        <meshStandardMaterial map={tex} emissiveMap={tex} emissive="#ffffff" emissiveIntensity={0.9} transparent opacity={opacity} />
      </mesh>
      <Box p={[0, hh + 0.12, 0]} s={[w + 0.25, 0.24, d + 0.25]} c="#2a2440" />
      {label && <Label text={label} p={[0, hh + 0.75, d / 2 - 0.2]} h={Math.min(0.9, w * 0.26)} color={labelColor} />}
    </group>
  );
};

// ---------- gato voxel (narrador = negro con gorro y lentes; fundadores = otros colores, sin gorro)
export const Cat: React.FC<{p: V3; ry?: number; s?: number; color: string; walk?: number; beanie?: boolean; glasses?: boolean; look?: number; jump?: number}> = ({
  p, ry = 0, s = 1, color, walk = 0, beanie = false, glasses = false, look = 0, jump = 0,
}) => {
  const lg = (ph: number) => Math.sin(walk * 10 + ph) * 0.12;
  const dark = new THREE.Color(color).multiplyScalar(0.7).getStyle();
  return (
    <group position={[p[0], p[1] + Math.abs(Math.sin(walk * 10)) * 0.06 + jump, p[2]]} rotation={[0, ry, 0]} scale={s}>
      {[[-0.2, 0.28], [0.2, 0.28], [-0.2, -0.28], [0.2, -0.28]].map(([x, z], i) => (
        <Box key={i} p={[x, 0.17, z + lg(i * 1.6)]} s={[0.17, 0.34, 0.17]} c={dark} />
      ))}
      <Box p={[0, 0.55, 0]} s={[0.66, 0.5, 0.9]} c={color} />
      <group position={[0, 0.95, 0.42]} rotation={[-look, 0, 0]}>
        <Box p={[0, 0.25, 0]} s={[0.84, 0.72, 0.7]} c={color} />
        <Box p={[-0.27, 0.7, -0.05]} s={[0.22, 0.26, 0.14]} c={color} r={[0, 0, 0.25]} />
        <Box p={[0.27, 0.7, -0.05]} s={[0.22, 0.26, 0.14]} c={color} r={[0, 0, -0.25]} />
        <Box p={[-0.19, 0.3, 0.36]} s={[0.15, 0.19, 0.03]} c="#FFB020" e="#FFB020" ei={0.5} />
        <Box p={[0.19, 0.3, 0.36]} s={[0.15, 0.19, 0.03]} c="#FFB020" e="#FFB020" ei={0.5} />
        <Box p={[-0.19, 0.3, 0.375]} s={[0.06, 0.15, 0.02]} c="#120c08" />
        <Box p={[0.19, 0.3, 0.375]} s={[0.06, 0.15, 0.02]} c="#120c08" />
        <Box p={[-0.15, 0.35, 0.39]} s={[0.035, 0.035, 0.01]} c="#fff" e="#fff" ei={1} />
        <Box p={[0.23, 0.35, 0.39]} s={[0.035, 0.035, 0.01]} c="#fff" e="#fff" ei={1} />
        <Box p={[0, 0.1, 0.37]} s={[0.32, 0.17, 0.04]} c="#55525e" />
        <Box p={[0, 0.16, 0.395]} s={[0.09, 0.06, 0.02]} c="#b04a62" />
        {[-1, 1].map((sd) => <Box key={sd} p={[sd * 0.38, 0.1, 0.38]} s={[0.3, 0.02, 0.01]} c="#ffffff" r={[0, 0, sd * 0.12]} />)}
        {glasses && [-0.19, 0.19].map((x) => (
          <group key={x} position={[x, 0.3, 0.4]}>
            <Box p={[0, 0.12, 0]} s={[0.28, 0.035, 0.03]} c="#c9cdd6" metal={0.8} />
            <Box p={[0, -0.12, 0]} s={[0.28, 0.035, 0.03]} c="#c9cdd6" metal={0.8} />
            <Box p={[-0.13, 0, 0]} s={[0.035, 0.25, 0.03]} c="#c9cdd6" metal={0.8} />
            <Box p={[0.13, 0, 0]} s={[0.035, 0.25, 0.03]} c="#c9cdd6" metal={0.8} />
          </group>
        ))}
        {beanie && <>
          <Box p={[0, 0.68, 0]} s={[0.88, 0.3, 0.74]} c="#3b3d45" />
          <Box p={[0, 0.54, 0]} s={[0.92, 0.1, 0.78]} c="#e8dcc0" />
          <Box p={[0, 0.9, 0]} s={[0.18, 0.16, 0.18]} c="#e8dcc0" />
          <Box p={[0, 0.7, 0.38]} s={[0.16, 0.14, 0.02]} c="#ffffff" />
        </>}
      </group>
      <Box p={[0, 0.85, -0.5]} s={[0.12, 0.7, 0.12]} c={color} r={[-0.5 + Math.sin(walk * 6) * 0.2, 0, Math.sin(walk * 4) * 0.2]} />
    </group>
  );
};
export const CAT_COLORS = ['#E8873A', '#8A8F98', '#EDE6DA', '#D9B88C', '#7A5236', '#4A4E58', '#C46B4C'];

// ---------- isla voxel flotante
const Island: React.FC<{x: number; w?: number; d?: number; seed?: number; children?: React.ReactNode}> = ({x, w = 16, d = 12, seed = 1, children}) => {
  const t = useT();
  const bob = Math.sin(t * 1.1 + seed) * 0.15;
  return (
    <group position={[x, bob, 0]}>
      <Box p={[0, -0.5, 0]} s={[w, 1, d]} c="#3b2a6e" />
      <Box p={[0, -0.02, 0]} s={[w + 0.02, 0.06, d + 0.02]} c="#4b3a86" />
      {/* borde neón */}
      <Box p={[0, -0.02, d / 2]} s={[w, 0.09, 0.09]} c="#ff3df0" e="#ff3df0" ei={1.4} />
      <Box p={[0, -0.02, -d / 2]} s={[w, 0.09, 0.09]} c="#ff3df0" e="#ff3df0" ei={1.4} />
      <Box p={[w / 2, -0.02, 0]} s={[0.09, 0.09, d]} c="#ff3df0" e="#ff3df0" ei={1.4} />
      <Box p={[-w / 2, -0.02, 0]} s={[0.09, 0.09, d]} c="#ff3df0" e="#ff3df0" ei={1.4} />
      {[[w * 0.85, 1.4, d * 0.85], [w * 0.62, 1.8, d * 0.62], [w * 0.38, 2.2, d * 0.38], [w * 0.16, 2.4, d * 0.16]].map(([a, h, b], i, arr) => {
        const y = -1 - arr.slice(0, i).reduce((acc, v) => acc + v[1], 0) - h / 2;
        return <Box key={i} p={[0, y, 0]} s={[a, h, b]} c={i % 2 ? '#24164a' : '#2c1b58'} />;
      })}
      {children}
    </group>
  );
};

// ---------- monedas
const Coin: React.FC<{p: V3; r?: number; s?: number}> = ({p, r = 0, s = 1}) => (
  <mesh position={p} rotation={[Math.PI / 2, 0, r]} scale={s}>
    <cylinderGeometry args={[0.32, 0.32, 0.08, 12]} />
    <meshStandardMaterial color="#FFC83D" emissive="#FFA400" emissiveIntensity={0.55} metalness={0.6} roughness={0.3} />
  </mesh>
);
const CoinRain: React.FC<{t: number; a: number; b: number; n?: number; center: V3; spread?: number; top?: number; floor?: number; seed?: number}> = ({t, a, b, n = 40, center, spread = 3, top = 13, floor = 4, seed = 3}) => {
  const base = useMemo(() => { const r = rng(seed); return Array.from({length: n}, () => [r(), r(), r(), r()]); }, [n, seed]);
  if (t < a || t > b + 1.2) return null;
  return <group>{base.map(([u, v, w, ph], i) => {
    const st = a + ph * (b - a); const dt = t - st; if (dt < 0) return null;
    const y = top - dt * dt * 9; if (y < floor) return null;
    return <Coin key={i} p={[center[0] + (u - 0.5) * spread, y, center[2] + (v - 0.5) * spread]} r={dt * 8 + w * 6} />;
  })}</group>;
};
const CoinArc: React.FC<{t: number; a: number; b: number; from: V3; to: V3; n?: number; h?: number}> = ({t, a, b, from, to, n = 16, h = 5}) => {
  if (t < a || t > b + 0.9) return null;
  return <group>{Array.from({length: n}, (_, i) => {
    const st = a + (i / n) * (b - a); const k = (t - st) / 0.9; if (k < 0 || k > 1) return null;
    const x = lerp(from[0], to[0], k), z = lerp(from[2], to[2], k), y = lerp(from[1], to[1], k) + Math.sin(k * Math.PI) * h;
    return <Coin key={i} p={[x, y, z]} r={k * 12} />;
  })}</group>;
};

// ---------- objetos de nivel
const Shield: React.FC<{p: V3; s: number; t: number}> = ({p, s, t}) => {
  const geo = useMemo(() => {
    const sh = new THREE.Shape();
    sh.moveTo(0, 1.25); sh.lineTo(1.05, 0.85); sh.lineTo(0.95, -0.2); sh.quadraticCurveTo(0.7, -0.95, 0, -1.35);
    sh.quadraticCurveTo(-0.7, -0.95, -0.95, -0.2); sh.lineTo(-1.05, 0.85); sh.lineTo(0, 1.25);
    return new THREE.ExtrudeGeometry(sh, {depth: 0.3, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 1});
  }, []);
  if (s <= 0.01) return null;
  return (
    <group position={p} scale={s} rotation={[0, Math.sin(t * 2) * 0.35, 0]}>
      <mesh geometry={geo}><meshStandardMaterial color="#3fd0ff" emissive="#1aa8ff" emissiveIntensity={0.8} metalness={0.4} roughness={0.3} flatShading /></mesh>
      <Box p={[-0.22, -0.1, 0.42]} s={[0.5, 0.16, 0.05]} c="#fff" e="#fff" ei={1} r={[0, 0, -0.8]} />
      <Box p={[0.22, 0.05, 0.42]} s={[0.85, 0.16, 0.05]} c="#fff" e="#fff" ei={1} r={[0, 0, 0.9]} />
      <pointLight position={[0, 0, 1.5]} intensity={18 * s} distance={9} color="#3fd0ff" />
    </group>
  );
};
const Bulb: React.FC<{p: V3; s: number}> = ({p, s}) => s <= 0.01 ? null : (
  <group position={p} scale={s}>
    <mesh position={[0, 0.5, 0]}><sphereGeometry args={[0.95, 14, 12]} /><meshStandardMaterial color="#fff3a0" emissive="#ffd34a" emissiveIntensity={2.2} toneMapped={false} /></mesh>
    <Box p={[0, -0.55, 0]} s={[0.7, 0.5, 0.7]} c="#9aa0ad" metal={0.7} />
    <Box p={[0, -0.88, 0]} s={[0.45, 0.2, 0.45]} c="#5b6070" />
    <pointLight position={[0, 0.5, 1.5]} intensity={40 * s} distance={14} color="#ffd34a" />
  </group>
);
const EmptyBox: React.FC<{p: V3; s: number; x: number}> = ({p, s, x}) => s <= 0.01 ? null : (
  <group position={p} scale={s}>
    <Box p={[0, 0.05, 0]} s={[1.6, 0.1, 1.2]} c="#a87a49" />
    <Box p={[0, 0.5, 0.6]} s={[1.6, 1, 0.08]} c="#c8955c" />
    <Box p={[0, 0.5, -0.6]} s={[1.6, 1, 0.08]} c="#c8955c" />
    <Box p={[0.8, 0.5, 0]} s={[0.08, 1, 1.2]} c="#b9884f" />
    <Box p={[-0.8, 0.5, 0]} s={[0.08, 1, 1.2]} c="#b9884f" />
    <Box p={[0, 1.15, 0.85]} s={[1.6, 0.06, 0.5]} c="#d6a46a" r={[0.9, 0, 0]} />
    {x > 0.01 && <group position={[0, 2.1, 0.3]} scale={x}>
      <Box s={[1.7, 0.3, 0.2]} c="#ff2a3d" e="#ff2a3d" ei={0.9} r={[0, 0, 0.785]} />
      <Box s={[1.7, 0.3, 0.2]} c="#ff2a3d" e="#ff2a3d" ei={0.9} r={[0, 0, -0.785]} />
    </group>}
  </group>
);

const Monitor: React.FC<{p: V3; s: number}> = ({p, s}) => {
  const tex = useMemo(() => {
    const c = document.createElement('canvas'); c.width = 640; c.height = 440; const g = c.getContext('2d')!;
    const gr = g.createLinearGradient(0, 0, 0, 440); gr.addColorStop(0, '#1d1530'); gr.addColorStop(1, '#2b1d3d'); g.fillStyle = gr; g.fillRect(0, 0, 640, 440);
    g.fillStyle = '#F4E3D3'; g.font = '86px "Archivo Black"'; g.textAlign = 'center'; g.fillText('CLAUDE', 320, 120);
    g.font = '30px "Press Start 2P"'; g.fillStyle = '#ffb27a'; g.fillText('2023', 320, 175);
    const bub = (x: number, y: number, w: number, txt: string, mine: boolean) => {
      g.fillStyle = mine ? '#3a6df0' : '#f4efe8'; g.beginPath(); g.roundRect(x, y, w, 62, 20); g.fill();
      g.fillStyle = mine ? '#fff' : '#222'; g.font = '600 28px Inter'; g.textAlign = 'left'; g.fillText(txt, x + 22, y + 41);
    };
    bub(250, 215, 350, '¿Me ayudas con esto?', true);
    bub(40, 300, 420, 'Claro. Vamos paso a paso.', false);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }, []);
  if (s <= 0.01) return null;
  return (
    <group position={p} scale={s}>
      <Box p={[0, 0, -0.1]} s={[4.4, 3.1, 0.3]} c="#15121f" />
      <mesh position={[0, 0, 0.06]}><planeGeometry args={[4.1, 2.82]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
      <Box p={[0, -2.2, -0.1]} s={[0.4, 1.4, 0.3]} c="#2b2838" />
      <Box p={[0, -2.9, 0]} s={[2, 0.15, 1.2]} c="#2b2838" />
      <pointLight position={[0, 0, 2]} intensity={14} distance={8} color="#ffb27a" />
    </group>
  );
};

const Giant: React.FC<{p: V3; color: string; label: string; drop: number; t: number}> = ({p, color, label, drop, t}) => {
  if (t < drop - 0.05) return null;
  const k = Math.min(1, (t - drop) / 0.45); const y = p[1] + (1 - k * k) * 26;
  const land = t - drop - 0.45; const squash = land > 0 && land < 0.3 ? Math.sin((land / 0.3) * Math.PI) * 0.12 : 0;
  return (
    <group position={[p[0], y, p[2]]} scale={[1 + squash, 1 - squash, 1 + squash]}>
      <Box p={[-0.8, 0.9, 0]} s={[1, 1.8, 1.2]} c="#22202c" />
      <Box p={[0.8, 0.9, 0]} s={[1, 1.8, 1.2]} c="#22202c" />
      <Box p={[0, 3.5, 0]} s={[3.6, 3.6, 2.4]} c={color} />
      <Box p={[-2.2, 3.8, 0]} s={[0.8, 2.6, 0.9]} c={color} r={[0, 0, 0.15]} />
      <Box p={[2.2, 3.8, 0]} s={[0.8, 2.6, 0.9]} c={color} r={[0, 0, -0.15]} />
      <Box p={[0, 6.6, 0]} s={[2.8, 2.6, 2.2]} c={new THREE.Color(color).multiplyScalar(1.25).getStyle()} />
      <Box p={[-0.6, 6.8, 1.12]} s={[0.5, 0.4, 0.05]} c="#fff" e="#fff" ei={1.5} />
      <Box p={[0.6, 6.8, 1.12]} s={[0.5, 0.4, 0.05]} c="#fff" e="#fff" ei={1.5} />
      <Label text={label} p={[0, 3.6, 1.25]} h={0.75} color="#ffffff" />
    </group>
  );
};

const TickerBoard: React.FC<{p: V3; s: number}> = ({p, s}) => {
  const tex = useMemo(() => {
    const c = document.createElement('canvas'); c.width = 800; c.height = 360; const g = c.getContext('2d')!;
    g.fillStyle = '#06110c'; g.fillRect(0, 0, 800, 360);
    g.strokeStyle = '#3dffa0'; g.lineWidth = 8; g.strokeRect(6, 6, 788, 348);
    g.fillStyle = '#3dffa0'; g.font = '130px "Archivo Black"'; g.textAlign = 'left'; g.fillText('ANT', 40, 150);
    g.font = '34px "Press Start 2P"'; g.fillText('NASDAQ', 50, 215);
    g.font = '90px "Archivo Black"'; g.fillText('▲', 600, 150);
    g.beginPath(); g.lineWidth = 7; const pts = [10, 30, 22, 48, 40, 62, 58, 85, 100];
    pts.forEach((v, i) => { const x = 50 + i * 88, y = 330 - v * 0.9; if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.stroke();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }, []);
  if (s <= 0.01) return null;
  return (
    <group position={p} scale={s}>
      <Box p={[0, 0, -0.12]} s={[6.4, 3, 0.2]} c="#0b0f14" />
      <mesh><planeGeometry args={[6.2, 2.8]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
    </group>
  );
};

// Barra 3D con etiquetas
const Bar: React.FC<{x: number; h: number; k: number; color: string; top: string; base: string; w?: number; crown?: boolean}> = ({x, h, k, color, top, base, w = 2.4, crown}) => {
  const hh = Math.max(0.05, h * k);
  return (
    <group position={[x, 0, 0]}>
      <mesh position={[0, hh / 2, 0]}><boxGeometry args={[w, hh, w]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} roughness={0.4} flatShading /></mesh>
      <Box p={[0, hh + 0.06, 0]} s={[w + 0.1, 0.12, w + 0.1]} c="#ffffff" e={color} ei={1.5} />
      {k > 0.02 && <Label text={top} p={[0, hh + 1.0, w / 2]} h={Math.max(0.8, h * 0.06)} color="#ffffff" />}
      <Label text={base} p={[0, -0.05 + 0.0, w / 2 + 0.6]} h={0.55} color="#E9E3FF" r={[-0.35, 0, 0]} />
      {crown && k > 0.95 && <group position={[0, hh + 2.3, 0]}>
        <Box s={[1.6, 0.5, 0.4]} c="#FFD23F" e="#FFB000" ei={0.8} />
        {[-0.6, 0, 0.6].map((cx) => <Box key={cx} p={[cx, 0.45, 0]} s={[0.3, 0.5, 0.3]} c="#FFD23F" e="#FFB000" ei={0.8} />)}
      </group>}
    </group>
  );
};

// ---------- cielo synthwave (sigue a la cámara en x)
const Synthwave: React.FC<{camX: number; t: number}> = ({camX, t}) => {
  const sky = useMemo(() => {
    const c = document.createElement('canvas'); c.width = 4; c.height = 512; const g = c.getContext('2d')!;
    const gr = g.createLinearGradient(0, 0, 0, 512);
    gr.addColorStop(0, '#05010f'); gr.addColorStop(0.45, '#1c0638'); gr.addColorStop(0.75, '#5a0f6b'); gr.addColorStop(0.92, '#ff3d8b'); gr.addColorStop(1, '#ff8a5c');
    g.fillStyle = gr; g.fillRect(0, 0, 4, 512); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  }, []);
  const sun = useMemo(() => {
    const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d')!;
    const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#ffe76a'); gr.addColorStop(0.55, '#ff8a3d'); gr.addColorStop(1, '#ff2d95');
    g.fillStyle = gr; g.beginPath(); g.arc(256, 256, 250, 0, Math.PI * 2); g.fill();
    g.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 9; i++) { const y = 290 + i * 26; g.fillRect(0, y, 512, 4 + i * 1.6); }
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  }, []);
  const grid = useMemo(() => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!;
    g.fillStyle = '#12052a'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#ff3df0'; g.lineWidth = 5; g.strokeRect(0, 0, 128, 128);
    const tx = new THREE.CanvasTexture(c); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(140, 140); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return tx;
  }, []);
  grid.offset.set(camX / 1400 * 140 % 1, (t * 0.35) % 1);
  const stars = useMemo(() => {
    const r = rng(9); const pts = new Float32Array(500 * 3);
    for (let i = 0; i < 500; i++) { pts[i * 3] = (r() - 0.5) * 1400; pts[i * 3 + 1] = 120 + r() * 380; pts[i * 3 + 2] = -470 + r() * 30; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pts, 3)); return g;
  }, []);
  const mountains = useMemo(() => { const r = rng(4); return Array.from({length: 16}, (_, i) => ({x: -700 + i * 95 + r() * 40, h: 40 + r() * 70, w: 60 + r() * 50})); }, []);
  return (
    <group position={[camX, 0, 0]}>
      <mesh position={[0, 150, -480]}><planeGeometry args={[2400, 900]} /><meshBasicMaterial map={sky} fog={false} toneMapped={false} /></mesh>
      <points geometry={stars}><pointsMaterial size={1.6} color="#e9e2ff" fog={false} sizeAttenuation={false} /></points>
      <mesh position={[0, 45, -460]}><planeGeometry args={[300, 300]} /><meshBasicMaterial map={sun} transparent fog={false} toneMapped={false} /></mesh>
      {mountains.map((m, i) => (
        <mesh key={i} position={[m.x, -22 + m.h / 2, -430]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[m.w, m.h, 4]} /><meshBasicMaterial color="#14052a" fog={false} />
        </mesh>
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -22, -100]}>
        <planeGeometry args={[1400, 1400]} /><meshBasicMaterial map={grid} toneMapped={false} />
      </mesh>
    </group>
  );
};

// ---------- cámara
const CamRig: React.FC<{t: number}> = ({t}) => {
  const {camera} = useThree();
  useLayoutEffect(() => {
    const c = camAt(t); const pc = camera as THREE.PerspectiveCamera;
    pc.position.set(...c.pos); pc.lookAt(new THREE.Vector3(...c.look));
    if (c.roll) pc.rotateZ(c.roll);
    pc.fov = c.fov; pc.near = 0.1; pc.far = 2200; pc.updateProjectionMatrix();
  });
  return null;
};

// ====================== ESCENA
export const Scene3D: React.FC = () => {
  const t = useT();
  const cam = camAt(t);
  const fly = inR(t, T.flyover - 0.1, T.l1 + 0.1);
  const near = (x: number, r = 75) => fly || Math.abs(cam.pos[0] - x) < r || Math.abs(cam.look[0] - x) < r;

  // --- isla 1: salir de OpenAI
  const walkProg = t < T.flyover ? p01(t, T.past + 0.2, T.past + 3.6) : t < T.l1 ? 1 : t < T.remate ? p01(t, T.leave, T.leave + 2.3) : p01(t, T.remate, T.remate + 1.9);
  const walking = (t < T.flyover && t < T.past + 3.6) || inR(t, T.leave, T.leave + 2.3) || inR(t, T.remate, T.remate + 1.9);
  const lookUp = inR(t, T.why, T.found) ? 0.45 : 0;
  const foundGrow = t < T.found ? 0 : pop(t, T.found + 0.15, 12);
  const shieldS = inR(t, T.safe - 0.2, T.found + 0.6) ? pop(t, T.safe - 0.2, 9) * (t > T.found + 0.3 ? 1 - p01(t, T.found + 0.3, T.found + 0.6) : 1) : 0;

  // --- isla 3: FTX
  const colAt = T.collapse + 0.6;
  const collapsed = t > colAt;
  const ftxShake = inR(t, T.collapse, colAt) ? Math.sin(t * 60) * 0.12 : 0;
  const antShake = inR(t, T.sink, T.no) ? Math.sin(t * 45) * 0.1 : 0;
  const antTint = inR(t, T.sink, T.no) ? 0.5 + 0.4 * Math.sin(t * 14) : 0;
  const antInside = inR(t, T.inside - 0.2, T.put500 + 0.2) ? 0.35 : 1;
  const antGlow = inR(t, T.no, T.inside) ? 1 - p01(t, T.no, T.inside) : 0;

  // --- isla 5: IPO
  const towerK = t < T.past ? 1 : t < T.ipo + 0.1 ? 0 : spring({frame: Math.round((t - T.ipo - 0.1) * FPS), fps: FPS, config: {damping: 14, stiffness: 60}});
  const towerH = 4 + 20 * towerK;

  return (
    <>
      <CamRig t={t} />
      <fog attach="fog" args={['#2a0a4a', 70, 460]} />
      <ambientLight intensity={0.55} color="#9a8cff" />
      <hemisphereLight args={['#ff8ad8', '#1a0b40', 0.9]} />
      <directionalLight position={[25, 40, 30]} intensity={2.2} color="#ffd0a0" />
      <directionalLight position={[-30, 12, 15]} intensity={1.0} color="#4fc3ff" />
      <Synthwave camX={cam.pos[0]} t={t} />

      {/* ISLA 1 · 2021 */}
      {near(ISL.i1) && <Island x={ISL.i1} seed={1}>
        <Building p={[-3.5, 0, -1.5]} w={4.4} h={5.2} d={3.2} color="#c9ccd8" lit="#cfe3ff" label="OPENAI" labelColor="#ffffff" seed={11} />
        <Box p={[-3.5, 0.8, 0.12]} s={[1.1, 1.6, 0.1]} c="#1b1830" />
        <Building p={[4.5, 0, -1.5]} w={3.4} h={4.2} d={3} color="#D9775A" label="ANTHROPIC" labelColor="#FFF1E6" grow={foundGrow} seed={21} />
        <Shield p={[1.8, 4.6, 1]} s={shieldS} t={t} />
        {CAT_COLORS.map((c, j) => {
          const k = Math.max(0, Math.min(1, walkProg * 1.9 - j * 0.15));
          if (k <= 0.001) return null;
          const tx = -1.9 + j * 0.85, tz = 3.6 - (j % 2) * 0.5;
          const x = lerp(-3.5, tx, k), z = lerp(0.6, tz, Math.min(1, k * 1.6));
          return <Cat key={j} p={[x, 0, z]} ry={k < 1 ? Math.PI / 2 - 0.4 : 0} color={c} walk={walking && k < 1 ? t + j : 0} look={lookUp} s={0.95} />;
        })}
        {inR(t, T.flyover - 0.2, T.l1 + 0.2) && <Label r={[0, -0.95, 0]} text="NIVEL 1" p={[0, 8, 0]} h={2.2} font="Press Start 2P" color="#FFD23F" />}
      </Island>}

      {/* ISLA 2 · mayo 2021 */}
      {near(ISL.i2) && <Island x={ISL.i2} seed={2}>
        <Building p={[0, 0, -1.5]} w={3.4} h={4.2} d={3} color="#D9775A" label="ANTHROPIC" labelColor="#FFF1E6" seed={22} />
        <CoinRain t={t} a={T.raise} b={T.noprod - 0.3} center={[0, 0, -1.5]} floor={4.4} n={55} />
        <EmptyBox p={[-4.5, 0, 1.6]} s={t > T.noprod - 0.1 ? pop(t, T.noprod - 0.1) : 0} x={t > T.noprod + 0.25 ? pop(t, T.noprod + 0.25, 8) : 0} />
        <Bulb p={[0, 7.2, -1]} s={t > T.idea ? pop(t, T.idea, 8) : 0} />
        {CAT_COLORS.map((c, j) => <Cat key={j} p={[-2.7 + j * 0.9, 0, 3.4 - (j % 2) * 0.35]} color={c} s={0.9} look={inR(t, T.idea, T.names) ? 0.4 : 0} jump={inR(t, T.raise + 0.5, T.noprod) ? Math.abs(Math.sin((t + j * 0.3) * 7)) * 0.3 : 0} />)}
        {inR(t, T.flyover - 0.2, T.l1 + 0.2) && <Label r={[0, -0.95, 0]} text="NIVEL 2" p={[0, 9, 0]} h={2.2} font="Press Start 2P" color="#FFD23F" />}
      </Island>}

      {/* ISLA 3 · 2022 · FTX */}
      {near(ISL.i3) && <Island x={ISL.i3} seed={3}>
        <FTXTower t={t} colAt={colAt} collapsed={collapsed} shake={ftxShake} />
        <Building p={[4, 0, -1.5]} w={3.4} h={4.6} d={3} color="#D9775A" label="ANTHROPIC" labelColor="#FFF1E6" seed={23} shake={antShake} tint={antTint} opacity={antInside} glow={antGlow} />
        {antInside < 1 && <group position={[4, 1.6, -1.5]}>
          {Array.from({length: 12}, (_, i) => <Coin key={i} p={[((i % 3) - 1) * 0.7, Math.floor(i / 3) * 0.25, ((i % 2) - 0.5) * 0.5]} r={i} s={1.2} />)}
          <pointLight intensity={25} distance={7} color="#FFC83D" />
        </group>}
        <CoinArc t={t} a={T.round + 0.4} b={T.ftx - 0.3} from={[-4, 9.5, -1]} to={[4, 4.8, -1.5]} n={18} />
        {inR(t, T.ftx, T.go) && Array.from({length: 8}, (_, i) => {
          const a = t * 2 + (i / 8) * Math.PI * 2;
          return <Coin key={i} p={[-4 + Math.cos(a) * 2.6, 5 + Math.sin(a * 2) * 1.2 + i * 0.45, -1 + Math.sin(a) * 2.6]} r={a * 3} s={1.3} />;
        })}
        {inR(t, T.flyover - 0.2, T.l1 + 0.2) && <Label r={[0, -0.95, 0]} text="NIVEL 3" p={[0, 12, 0]} h={2.2} font="Press Start 2P" color="#FFD23F" />}
      </Island>}

      {/* GRÁFICO: la apuesta de FTX */}
      {near(ISL.chart, 90) && t > T.put500 - 1 && t < T.l4 + 0.5 && <Island x={ISL.chart} w={14} d={8} seed={6}>
        <Bar x={-4} h={1.25} k={p01(t, T.put500 + 0.3, T.put500 + 1.4)} color="#ff4d6d" top="US$500M" base="2022 · PUSO" />
        <Bar x={0} h={3.25} k={p01(t, T.sold + 1.0, T.sold + 2.2)} color="#ffb020" top="US$1.300M" base="2024 · VENDIÓ" />
        <Bar x={4} h={75} k={p01(t, T.today + 0.5, T.today + 2.2)} color="#3dffa0" top="+US$30.000M" base="HOY · VALDRÍA" />
      </Island>}

      {/* ISLA 4 · 2023 */}
      {near(ISL.i4) && <Island x={ISL.i4} seed={4}>
        <Monitor p={[-4, 4.2, 0.5]} s={t > T.claude - 0.1 ? pop(t, T.claude - 0.1, 10) : t > T.l4 ? 1 : 0} />
        <Building p={[3.5, 0, -1.5]} w={3.4} h={5.4} d={3} color="#D9775A" label="ANTHROPIC" labelColor="#FFF1E6" seed={24} />
        <Giant p={[-5.5, 0, -3.5]} color="#3d4a6b" label="AMAZON" drop={T.giants + 0.3} t={t} />
        <Giant p={[7.5, 0, -3.5]} color="#2e5e5a" label="GOOGLE" drop={T.giants + 0.75} t={t} />
        <CoinArc t={t} a={T.amzgoo} b={T.l5 - 0.6} from={[-5.5, 7, -3]} to={[3.5, 5.8, -1.5]} n={14} h={3} />
        <CoinArc t={t} a={T.amzgoo + 0.2} b={T.l5 - 0.4} from={[7.5, 7, -3]} to={[3.5, 5.8, -1.5]} n={14} h={3} />
        {inR(t, T.flyover - 0.2, T.l1 + 0.2) && <Label r={[0, -0.95, 0]} text="NIVEL 4" p={[0, 10, 0]} h={2.2} font="Press Start 2P" color="#FFD23F" />}
      </Island>}

      {/* ISLA 5 · 2026 · IPO */}
      {near(ISL.i5) && <Island x={ISL.i5} seed={5}>
        <Building p={[0, 0, -1.5]} w={4} h={towerH} d={3.6} color="#D9775A" lit="#FFE29A" label="ANTHROPIC" labelColor="#FFF1E6" seed={25} />
        <TickerBoard p={[0, 15.5, 1.0]} s={t < T.hook2 ? 0 : towerK > 0.6 ? Math.min(1, (towerK - 0.6) / 0.3) : 0} />
        {towerK > 0.5 && <pointLight position={[0, 14, 6]} intensity={60} distance={30} color="#FFD27A" />}
        <Cat p={[-3.2, 0, 3.2]} ry={0.4} color="#18171d" beanie glasses s={1.1} />
        {CAT_COLORS.map((c, j) => <Cat key={j} p={[-1.6 + j * 0.85, 0, 3.6 - (j % 2) * 0.4]} color={c} s={0.85} jump={t > T.amount ? Math.abs(Math.sin((t + j * 0.27) * 6)) * 0.35 : 0} look={t > T.ipo ? 0.35 : 0} />)}
        {inR(t, T.flyover - 0.2, T.l1 + 0.2) && <Label r={[0, -0.95, 0]} text="FINAL" p={[0, 11, 0]} h={2.2} font="Press Start 2P" color="#FFD23F" />}
      </Island>}

      {/* CARRERA DE IPOs */}
      {near(ISL.race, 60) && t > T.biggest - 1 && t < T.remate && <Island x={ISL.race} w={14} d={8} seed={7}>
        <Bar x={-3.8} h={2.56} k={p01(t, T.biggest + 0.2, T.biggest + 1.0)} color="#4f6fd1" top="US$25.600M" base="ARAMCO 2019" w={2.2} />
        <Bar x={0} h={7.5} k={p01(t, T.biggest + 0.9, T.biggest + 1.9)} color="#7a5cff" top="US$75.000M" base="SPACEX 2026" w={2.2} />
        <Bar x={3.8} h={8.13} k={p01(t, T.spacex - 0.2, T.spacex + 0.9)} color="#FF7A3C" top="US$81.300M" base="ANTHROPIC 2026" w={2.2} crown />
      </Island>}
    </>
  );
};

// Torre FTX: 9 bloques que se derrumban
const FTXTower: React.FC<{t: number; colAt: number; collapsed: boolean; shake: number}> = ({t, colAt, collapsed, shake}) => {
  const rnd = useMemo(() => { const r = rng(77); return Array.from({length: 9}, () => [r(), r(), r(), r()]); }, []);
  const red = collapsed ? p01(t, colAt, colAt + 1.2) : 0;
  const col = new THREE.Color('#1c2f57').lerp(new THREE.Color('#5a0d16'), red).getStyle();
  const stripe = red > 0.5 ? '#ff2a3d' : '#2ee6ff';
  return (
    <group position={[-4 + shake, 0, -1]}>
      {rnd.map(([a, b, c, d], i) => {
        const y0 = 0.5 + i;
        if (!collapsed) return (
          <group key={i} position={[0, y0, 0]}>
            <Box s={[3, 0.96, 3]} c={col} />
            <Box p={[0, 0, 1.51]} s={[2.6, 0.12, 0.02]} c={stripe} e={stripe} ei={1.6} />
          </group>
        );
        const dt = t - colAt - (8 - i) * 0.06;
        const yF = 0.5 + (i % 3) * 0.5 * b;
        const y = dt <= 0 ? y0 : Math.max(yF, y0 - 0.5 * 22 * dt * dt);
        const landed = y <= yF + 0.001;
        const sx = (a - 0.5) * 7 * Math.min(1, Math.max(0, dt) * 1.4), sz = (c - 0.2) * 4 * Math.min(1, Math.max(0, dt) * 1.4);
        const rot = Math.min(1, Math.max(0, dt) * 1.5) * (d - 0.5) * 2.5;
        return (
          <group key={i} position={[sx, y, sz]} rotation={[rot * 0.6, rot, landed ? rot * 0.3 : rot]}>
            <Box s={[3, 0.96, 3]} c={col} />
            <Box p={[0, 0, 1.51]} s={[2.6, 0.12, 0.02]} c={stripe} e={stripe} ei={1.6} />
          </group>
        );
      })}
      {!collapsed && <Label text="FTX" p={[0, 9.9, 1.2]} h={1.3} color="#2ee6ff" />}
      {collapsed && <pointLight position={[0, 3, 3]} intensity={30 * red} distance={12} color="#ff2a3d" />}
    </group>
  );
};
