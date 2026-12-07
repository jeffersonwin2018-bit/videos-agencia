// Mundos 3D low-poly: ciudad nocturna, lluvia, edificio con pisos, cuarto interior.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {useCurrentFrame} from 'remotion';
import {rng, PAL, FPS} from './core';

// Textura de ventanas (compartida). lit = proporción de ventanas encendidas.
export function useWindowTexture(seed = 1, lit = 0.45, cols = 6, rows = 14, warm = PAL.window) {
  return useMemo(() => {
    const c = document.createElement('canvas');
    c.width = cols * 16; c.height = rows * 16;
    const g = c.getContext('2d')!;
    g.fillStyle = '#0a0c16'; g.fillRect(0, 0, c.width, c.height);
    const r = rng(seed);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const on = r() < lit;
      g.fillStyle = on ? (r() < 0.15 ? PAL.windowCool : warm) : '#151a2c';
      g.globalAlpha = on ? 0.55 + r() * 0.45 : 1;
      g.fillRect(x * 16 + 4, y * 16 + 4, 8, 9);
    }
    const t = new THREE.CanvasTexture(c);
    t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [seed, lit, cols, rows, warm]);
}

const Building: React.FC<{p: [number, number, number]; s: [number, number, number]; seed: number}> = ({p, s, seed}) => {
  const tex = useWindowTexture(seed, 0.4, Math.max(2, Math.round(s[0] * 1.2)), Math.max(3, Math.round(s[1] * 1.2)));
  return (
    <mesh position={[p[0], p[1] + s[1] / 2, p[2]]}>
      <boxGeometry args={s} />
      <meshStandardMaterial color="#0c0f1c" map={tex} emissiveMap={tex} emissive="#ffffff" emissiveIntensity={1.1} roughness={0.9} />
    </mesh>
  );
};

// Skyline de fondo. spread = ancho, depth = de dónde a dónde en z
export const NightCity: React.FC<{seed?: number; count?: number; spread?: number; zFrom?: number; zTo?: number}> = ({
  seed = 7, count = 40, spread = 60, zFrom = -18, zTo = -70,
}) => {
  const items = useMemo(() => {
    const r = rng(seed);
    return Array.from({length: count}, (_, i) => {
      const w = 2 + r() * 4, h = 4 + r() * 22, d = 2 + r() * 4;
      return {p: [(r() - 0.5) * spread, 0, zFrom + (zTo - zFrom) * r()] as [number, number, number], s: [w, h, d] as [number, number, number], seed: seed * 100 + i};
    });
  }, [seed, count, spread, zFrom, zTo]);
  return <group>{items.map((b, i) => <Building key={i} {...b} />)}</group>;
};

export const Stars: React.FC<{seed?: number; n?: number}> = ({seed = 3, n = 400}) => {
  const geo = useMemo(() => {
    const r = rng(seed); const pts = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { pts[i * 3] = (r() - 0.5) * 300; pts[i * 3 + 1] = 20 + r() * 120; pts[i * 3 + 2] = -90 - r() * 20; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pts, 3)); return g;
  }, [seed, n]);
  return <points geometry={geo}><pointsMaterial size={0.5} color="#cfd8ff" sizeAttenuation /></points>;
};

export const Sky: React.FC<{top?: string; bottom?: string}> = ({top = PAL.nightTop, bottom = '#1a2350'}) => {
  const tex = useMemo(() => {
    const c = document.createElement('canvas'); c.width = 4; c.height = 256;
    const g = c.getContext('2d')!; const gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, top); gr.addColorStop(1, bottom); g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }, [top, bottom]);
  return <mesh position={[0, 30, -100]}><planeGeometry args={[400, 200]} /><meshBasicMaterial map={tex} /></mesh>;
};

export const Ground: React.FC<{color?: string; y?: number}> = ({color = '#11131c', y = 0}) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]}>
    <planeGeometry args={[400, 400]} />
    <meshStandardMaterial color={color} roughness={0.35} metalness={0.5} />
  </mesh>
);

// Lluvia: líneas instanciadas. speed 0 = tiempo congelado.
export const Rain: React.FC<{n?: number; area?: [number, number, number]; center?: [number, number, number]; speed?: number; seed?: number}> = ({
  n = 700, area = [30, 30, 30], center = [0, 10, 0], speed = 1, seed = 11,
}) => {
  const f = useCurrentFrame();
  const base = useMemo(() => { const r = rng(seed); return Array.from({length: n}, () => [r(), r(), r()]); }, [n, seed]);
  const ref = React.useRef<THREE.InstancedMesh>(null);
  const m = new THREE.Matrix4();
  React.useLayoutEffect(() => {
    if (!ref.current) return;
    const t = (f / FPS) * speed;
    base.forEach(([a, b, c], i) => {
      const y = ((b - t * 1.6) % 1 + 1) % 1;
      m.makeTranslation(center[0] + (a - 0.5) * area[0], center[1] + (y - 0.5) * area[1], center[2] + (c - 0.5) * area[2]);
      ref.current!.setMatrixAt(i, m);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined as any, undefined as any, n]}>
      <boxGeometry args={[0.02, 0.6 * Math.max(0.15, Math.min(1, speed)), 0.02]} />
      <meshBasicMaterial color="#9fb6e8" transparent opacity={0.45} />
    </instancedMesh>
  );
};

// Edificio protagonista con pisos. litFloors: {piso: intensidad 0..1}
export const HeroBuilding: React.FC<{floors?: number; width?: number; position?: [number, number, number]; litMap?: (floor: number, col: number) => number}> = ({
  floors = 8, width = 6, position = [0, 0, 0], litMap = () => 0.2,
}) => {
  const cols = 4, fh = 1.6;
  const wins: JSX.Element[] = [];
  for (let fl = 0; fl < floors; fl++) for (let c = 0; c < cols; c++) {
    const v = litMap(fl, c);
    wins.push(
      <mesh key={fl + '-' + c} position={[-width / 2 + (c + 0.5) * (width / cols), fh * fl + fh * 0.55, 2.01]}>
        <planeGeometry args={[width / cols * 0.62, fh * 0.55]} />
        <meshStandardMaterial color="#1a1f33" emissive={v > 0.5 ? '#FFB561' : PAL.window} emissiveIntensity={0.15 + v * 1.0} />
      </mesh>,
      <mesh key={'m' + fl + '-' + c} position={[-width / 2 + (c + 0.5) * (width / cols), fh * fl + fh * 0.55, 2.03]}>
        <boxGeometry args={[0.05, fh * 0.55, 0.02]} /><meshStandardMaterial color="#2a2438" />
      </mesh>,
      <mesh key={'s' + fl + '-' + c} position={[-width / 2 + (c + 0.5) * (width / cols) + 0.25, fh * fl + fh * 0.42, 2.025]}>
        <boxGeometry args={[0.32, fh * 0.3, 0.01]} /><meshStandardMaterial color="#000" transparent opacity={v > 0.5 ? 0.35 : 0} />
      </mesh>,
    );
  }
  return (
    <group position={position}>
      <mesh position={[0, (floors * fh) / 2, 0]}>
        <boxGeometry args={[width, floors * fh, 4]} />
        <meshStandardMaterial color="#2a2438" roughness={0.85} />
      </mesh>
      {Array.from({length: floors}, (_, i) => (
        <mesh key={'l' + i} position={[0, fh * i, 2.05]}><boxGeometry args={[width + 0.2, 0.12, 0.2]} /><meshStandardMaterial color="#3b3350" /></mesh>
      ))}
      <mesh position={[0, floors * fh + 0.15, 0]}><boxGeometry args={[width + 0.3, 0.3, 4.3]} /><meshStandardMaterial color="#3b3350" /></mesh>
      {wins}
    </group>
  );
};

// Cuarto interior: pared trasera con ventana a la ciudad, piso, lámpara cálida.
export const Room: React.FC<{wall?: string; floor?: string; lamp?: boolean; windowX?: number; children?: React.ReactNode}> = ({
  wall = '#3a2e3f', floor = '#2b2026', lamp = true, windowX = 1.6, children,
}) => (
  <group>
    {/* pared con hueco de ventana: 4 paneles */}
    <mesh position={[windowX - 4.2, 3, -3]}><boxGeometry args={[6, 8, 0.2]} /><meshStandardMaterial color={wall} roughness={0.95} /></mesh>
    <mesh position={[windowX + 4.2, 3, -3]}><boxGeometry args={[6, 8, 0.2]} /><meshStandardMaterial color={wall} roughness={0.95} /></mesh>
    <mesh position={[windowX, 0.6, -3]}><boxGeometry args={[2.4, 1.6, 0.2]} /><meshStandardMaterial color={wall} /></mesh>
    <mesh position={[windowX, 5.6, -3]}><boxGeometry args={[2.4, 3.2, 0.2]} /><meshStandardMaterial color={wall} /></mesh>
    {/* marco */}
    <mesh position={[windowX, 1.45, -2.85]}><boxGeometry args={[2.5, 0.12, 0.35]} /><meshStandardMaterial color="#c9b9a6" /></mesh>
    <mesh position={[windowX, 2.8, -2.88]}><boxGeometry args={[0.06, 2.6, 0.1]} /><meshStandardMaterial color="#c9b9a6" /></mesh>
    <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[20, 12]} /><meshStandardMaterial color={floor} roughness={0.8} /></mesh>
    <mesh position={[-6, 3, 0]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[12, 8]} /><meshStandardMaterial color={wall} /></mesh>
    {lamp && (
      <group position={[-1.6, 0, -1.6]}>
        <mesh position={[0, 1.1, 0]}><cylinderGeometry args={[0.05, 0.05, 2.2]} /><meshStandardMaterial color="#222" /></mesh>
        <mesh position={[0, 2.3, 0]}><coneGeometry args={[0.35, 0.4, 16, 1, true]} /><meshStandardMaterial color="#ffcf8a" emissive="#ffb35c" emissiveIntensity={1.5} side={THREE.DoubleSide} /></mesh>
        <pointLight position={[0, 2.1, 0.2]} intensity={14} distance={9} color="#ffb35c" />
      </group>
    )}
    {children}
  </group>
);

export const Desk: React.FC<{position?: [number, number, number]}> = ({position = [0, 0, 0]}) => (
  <group position={position}>
    <mesh position={[0, 0.95, 0]}><boxGeometry args={[2.4, 0.1, 1.1]} /><meshStandardMaterial color="#5b3a2a" /></mesh>
    {[[-1.1, -0.45], [1.1, -0.45], [-1.1, 0.45], [1.1, 0.45]].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.45, z]}><boxGeometry args={[0.08, 0.9, 0.08]} /><meshStandardMaterial color="#3d271c" /></mesh>
    ))}
  </group>
);
