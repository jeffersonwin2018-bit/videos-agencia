// Mundo 3D cinematográfico: vacío oscuro con niebla, haces de luz, polvo y un monolito de código.
import React, {useLayoutEffect, useMemo} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {useCurrentFrame, spring} from 'remotion';
import {FPS, T, ZA, ZB, ZC, ZD, camAt, p01, lerp, inR, V3} from './timeline';
import {CODE, BUG_LINE, LINE_Y, LINE_X0, LINE_H} from './code';
import {Cat, Label} from '../anthropic/Scene3D';

const rng = (seed: number) => {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0; let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const useT = () => useCurrentFrame() / FPS;
const pop = (t: number, at: number, damping = 12, stiffness = 170) => (t < at ? 0 : spring({frame: Math.round((t - at) * FPS), fps: FPS, config: {damping, stiffness}}));
const ADD = THREE.AdditiveBlending;

const Box: React.FC<{p?: V3; s: V3; c: string; e?: string; ei?: number; r?: V3; o?: number; metal?: number; rough?: number}> = ({p = [0, 0, 0], s, c, e, ei = 0, r, o = 1, metal = 0.2, rough = 0.6}) => (
  <mesh position={p} rotation={r}>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} emissive={e ?? '#000'} emissiveIntensity={ei} roughness={rough} metalness={metal} transparent={o < 1} opacity={o} />
  </mesh>
);

// ---------- textura de una línea de código con color de sintaxis
const KW = new Set(['function', 'let', 'const', 'for', 'of', 'return']);
function lineTex(src: string) {
  const fs = 64, cw = fs * 0.6, H = 90;
  const c = document.createElement('canvas'); c.width = Math.max(64, Math.ceil(src.length * cw + 24)); c.height = H;
  const g = c.getContext('2d')!; g.font = `500 ${fs}px "JetBrains Mono"`; g.textBaseline = 'middle';
  const toks = src.match(/"[^"]*"?|[A-Za-z_]\w*|\d+|\s+|./g) ?? [];
  let x = 12;
  for (const tk of toks) {
    let col = '#d9e2f2';
    if (tk.startsWith('"')) col = '#ffb86b';
    else if (KW.has(tk)) col = '#c792ea';
    else if (/^\d+$/.test(tk)) col = '#f78c6c';
    else if (/^[{}()[\];=+*.,]$/.test(tk)) col = '#7fd8ff';
    else if (/^(cobrar|query)$/.test(tk)) col = '#82e0aa';
    g.fillStyle = col; g.fillText(tk, x, H / 2 + 3); x += tk.length * cw;
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return {tex: t, w: (c.width / H) * LINE_H};
}

type LineFx = {vis: number; dx: number; dy: number; dz: number; bar?: string; barO?: number};
const CodeLines: React.FC<{fx: (i: number) => LineFx; tint?: string; opacity?: number}> = ({fx, tint = '#ffffff', opacity = 1}) => {
  const tex = useMemo(() => CODE.map(lineTex), []);
  return (
    <group>
      {CODE.map((_, i) => {
        const f = fx(i);
        if (f.vis <= 0.01 && !(f.barO && f.barO > 0.01)) return null;
        const y = LINE_Y(i);
        return (
          <group key={i} position={[f.dx, y + f.dy, 0.24 + f.dz]}>
            {f.bar && (f.barO ?? 0) > 0.01 && (
              <mesh position={[0, 0, -0.02]}>
                <planeGeometry args={[11, 0.88]} />
                <meshBasicMaterial color={f.bar} transparent opacity={f.barO} blending={ADD} depthWrite={false} toneMapped={false} />
              </mesh>
            )}
            {f.vis > 0.01 && (
              <mesh position={[LINE_X0 + tex[i].w / 2, 0, 0]}>
                <planeGeometry args={[tex[i].w, LINE_H]} />
                <meshBasicMaterial map={tex[i].tex} color={tint} transparent opacity={f.vis * opacity} toneMapped={false} depthWrite={false} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
};

// ---------- monolito (cristal oscuro con borde de luz)
const Monolith: React.FC<{p?: V3; edge?: string; edgeI?: number; o?: number}> = ({p = [0, 0, 0], edge = '#3fd6ff', edgeI = 1, o = 1}) => (
  <group position={p}>
    <mesh position={[0, 7.4, -0.05]}>
      <boxGeometry args={[11.6, 13, 0.5]} />
      <meshStandardMaterial color="#0b1019" roughness={0.25} metalness={0.7} transparent={o < 1} opacity={o} />
    </mesh>
    {/* marco luminoso */}
    {[[0, 13.9, 11.8, 0.07], [0, 0.9, 11.8, 0.07], [-5.88, 7.4, 0.07, 13], [5.88, 7.4, 0.07, 13]].map(([x, y, w, h], i) => (
      <mesh key={i} position={[x, y, 0.22]}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial color={edge} transparent opacity={0.85 * edgeI * o} toneMapped={false} />
      </mesh>
    ))}
    {/* barra de título del editor */}
    <mesh position={[0, 13.45, 0.21]}>
      <planeGeometry args={[11.7, 0.8]} />
      <meshBasicMaterial color="#141c2b" transparent opacity={o} />
    </mesh>
    {['#ff5f57', '#febc2e', '#28c840'].map((c, i) => (
      <mesh key={c} position={[-5.3 + i * 0.45, 13.45, 0.23]}>
        <circleGeometry args={[0.13, 16]} />
        <meshBasicMaterial color={c} transparent opacity={o} />
      </mesh>
    ))}
  </group>
);

// ---------- haz de luz volumétrico (cono aditivo)
const Beam: React.FC<{p: V3; h: number; r: number; color?: string; o?: number; tilt?: V3}> = ({p, h, r, color = '#ffc98a', o = 0.06, tilt}) => (
  <group position={p} rotation={tilt}>
    {[1, 0.62, 0.33].map((k, i) => (
      <mesh key={i} position={[0, -h / 2, 0]}>
        <coneGeometry args={[r * k, h, 40, 1, true]} />
        <meshBasicMaterial color={color} transparent opacity={o * (i === 0 ? 0.6 : 1)} blending={ADD} depthWrite={false} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
    ))}
  </group>
);

// ---------- polvo en suspensión
const Dust: React.FC<{c: V3; n?: number; size?: V3; t: number; seed?: number; color?: string}> = ({c, n = 260, size = [26, 18, 26], t, seed = 5, color = '#ffd9a8'}) => {
  const base = useMemo(() => {
    const r = rng(seed); const a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { a[i * 3] = (r() - 0.5) * size[0]; a[i * 3 + 1] = r() * size[1]; a[i * 3 + 2] = (r() - 0.5) * size[2]; }
    return a;
  }, [n, size, seed]);
  const pos = useMemo(() => new Float32Array(n * 3), [n]);
  for (let i = 0; i < n; i++) {
    pos[i * 3] = c[0] + base[i * 3] + Math.sin(t * 0.3 + i) * 0.4;
    pos[i * 3 + 1] = c[1] + ((base[i * 3 + 1] + t * 0.25 * ((i % 5) + 1) * 0.2) % size[1]);
    pos[i * 3 + 2] = c[2] + base[i * 3 + 2] + Math.cos(t * 0.25 + i * 0.7) * 0.4;
  }
  return (
    <points key={Math.round(t * FPS)}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pos.slice(), 3]} />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.07} sizeAttenuation transparent opacity={0.7} blending={ADD} depthWrite={false} toneMapped={false} />
    </points>
  );
};

// ---------- piso con rejilla tenue
const Floor: React.FC = () => {
  const tex = useMemo(() => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256; const g = c.getContext('2d')!;
    g.fillStyle = '#080b12'; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = 'rgba(70,200,255,0.16)'; g.lineWidth = 2; g.strokeRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(120, 120); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[60, 0, -40]}>
      <planeGeometry args={[480, 480]} />
      <meshStandardMaterial map={tex} roughness={0.35} metalness={0.55} />
    </mesh>
  );
};

// ---------- escáner (barrido de lectura)
const Scanner: React.FC<{y: number; o: number; x?: number}> = ({y, o, x = 0}) => o <= 0.01 ? null : (
  <group position={[x, y, 0.5]}>
    <mesh><planeGeometry args={[12.4, 0.07]} /><meshBasicMaterial color="#ffd27a" transparent opacity={o} toneMapped={false} /></mesh>
    <mesh><planeGeometry args={[12.4, 1.4]} /><meshBasicMaterial color="#ffb347" transparent opacity={o * 0.16} blending={ADD} depthWrite={false} toneMapped={false} /></mesh>
    <mesh position={[0, 0.5, 0]}><planeGeometry args={[12.4, 0.5]} /><meshBasicMaterial color="#ffb347" transparent opacity={o * 0.1} blending={ADD} depthWrite={false} toneMapped={false} /></mesh>
  </group>
);

// ---------- núcleo de IA
const AICore: React.FC<{p: V3; s: number; t: number}> = ({p, s, t}) => s <= 0.01 ? null : (
  <group position={p} scale={s}>
    <mesh rotation={[t * 0.9, t * 1.3, 0]}>
      <icosahedronGeometry args={[1.25, 1]} />
      <meshBasicMaterial color="#56e3ff" wireframe transparent opacity={0.9} toneMapped={false} />
    </mesh>
    <mesh rotation={[-t * 0.7, t * 0.4, t * 0.3]}>
      <octahedronGeometry args={[0.7, 0]} />
      <meshStandardMaterial color="#0b2a3a" emissive="#33d1ff" emissiveIntensity={1.6} flatShading />
    </mesh>
    <mesh><sphereGeometry args={[2.1, 24, 16]} /><meshBasicMaterial color="#2ec8ff" transparent opacity={0.08} blending={ADD} depthWrite={false} /></mesh>
    <pointLight color="#4fd8ff" intensity={30} distance={18} decay={2} />
  </group>
);

// ---------- lupa
const Lens: React.FC<{p: V3; s?: number; r?: V3}> = ({p, s = 1, r}) => (
  <group position={p} scale={s} rotation={r}>
    <mesh><torusGeometry args={[1, 0.09, 12, 48]} /><meshStandardMaterial color="#c9d2e0" metalness={0.9} roughness={0.25} emissive="#7fd8ff" emissiveIntensity={0.25} /></mesh>
    <mesh><circleGeometry args={[0.95, 40]} /><meshBasicMaterial color="#9fe8ff" transparent opacity={0.1} blending={ADD} depthWrite={false} /></mesh>
    <mesh position={[0.95, -0.95, 0]} rotation={[0, 0, Math.PI / 4]}><cylinderGeometry args={[0.11, 0.13, 1.4, 12]} /><meshStandardMaterial color="#2a2f3a" metalness={0.4} roughness={0.5} /></mesh>
  </group>
);

// ---------- bicho (el error)
const Bug: React.FC<{p: V3; s: number; t: number; ry?: number; glow?: number}> = ({p, s, t, ry = 0, glow = 1}) => s <= 0.01 ? null : (
  <group position={p} scale={s} rotation={[0, ry, 0]}>
    <Box p={[0, 0, 0]} s={[0.5, 0.26, 0.62]} c="#5a0910" e="#ff2a3d" ei={1.1 * glow} rough={0.4} />
    <Box p={[0, 0.02, 0.4]} s={[0.32, 0.2, 0.22]} c="#2a0508" e="#ff2a3d" ei={0.5 * glow} />
    {[-1, 1].map((sd) => <Box key={sd} p={[sd * 0.1, 0.05, 0.53]} s={[0.07, 0.07, 0.03]} c="#fff" e="#fff" ei={1} />)}
    {[-1, 1].map((sd) => <Box key={'a' + sd} p={[sd * 0.12, 0.2, 0.62]} s={[0.03, 0.03, 0.3]} c="#ff6a76" r={[0.6, sd * 0.3, 0]} />)}
    {[-0.18, 0, 0.18].flatMap((z, k) => [-1, 1].map((sd) => (
      <Box key={`${k}${sd}`} p={[sd * 0.33, -0.06, z]} s={[0.22, 0.04, 0.04]} c="#2a0508" r={[0, Math.sin(t * 24 + k * 2 + sd) * 0.35, sd * 0.4]} />
    )))}
    <pointLight color="#ff2a3d" intensity={6 * glow} distance={4} decay={2} />
  </group>
);

// ---------- rack de servidores
function ledTex(seed: number) {
  const c = document.createElement('canvas'); c.width = 64; c.height = 160; const g = c.getContext('2d')!; const r = rng(seed);
  g.fillStyle = '#0a0d13'; g.fillRect(0, 0, 64, 160);
  for (let y = 0; y < 16; y++) {
    g.fillStyle = '#151b26'; g.fillRect(4, y * 10 + 1, 56, 8);
    for (let x = 0; x < 4; x++) { g.fillStyle = r() < 0.5 ? '#ff2a3d' : r() < 0.5 ? '#ffb020' : '#1a2a20'; g.fillRect(40 + x * 5, y * 10 + 4, 3, 2); }
  }
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t;
}
const Racks: React.FC<{t: number}> = ({t}) => {
  const texs = useMemo(() => [1, 2, 3].map(ledTex), []);
  const rows = Array.from({length: 22}, (_, i) => 6 - i * 3);
  return (
    <group>
      {rows.flatMap((z, i) => [-1, 1].map((sd) => (
        <group key={`${i}${sd}`} position={[ZD + sd * 3.6, 0, z]}>
          <Box p={[0, 2.3, 0]} s={[1.8, 4.6, 2.6]} c="#10141c" metal={0.6} rough={0.4} />
          <mesh position={[-sd * 0.91, 2.3, 0]} rotation={[0, -sd * Math.PI / 2, 0]}>
            <planeGeometry args={[2.4, 4.4]} />
            <meshStandardMaterial map={texs[(i + (sd > 0 ? 1 : 0)) % 3]} emissiveMap={texs[(i + (sd > 0 ? 1 : 0)) % 3]} emissive="#ffffff" emissiveIntensity={0.9 + 0.5 * Math.max(0, Math.sin(t * 9 + i))} />
          </mesh>
        </group>
      )))}
      {/* balizas rojas en el techo */}
      {[2, -8, -18, -30, -44].map((z, i) => {
        const on = 0.5 + 0.5 * Math.sin(t * 7 + i * 1.3);
        return (
          <group key={z} position={[ZD, 5.6, z]}>
            <mesh><sphereGeometry args={[0.28, 16, 10]} /><meshBasicMaterial color={on > 0.5 ? '#ff3344' : '#5a0a12'} toneMapped={false} /></mesh>
            <pointLight color="#ff2233" intensity={45 * on} distance={14} decay={2} />
          </group>
        );
      })}
    </group>
  );
};

// ---------- muro de 100 respuestas
const RED = (() => {
  const r = rng(45); const idx = Array.from({length: 100}, (_, i) => i).sort(() => r() - 0.5);
  const red = new Set(idx.slice(0, 45)); const order = idx.slice(0, 45); return {red, order};
})();
const Tiles: React.FC<{t: number}> = ({t}) => {
  const r = useMemo(() => { const g = rng(7); return Array.from({length: 100}, () => g()); }, []);
  return (
    <group position={[ZB, 0, 0]}>
      {Array.from({length: 100}, (_, i) => {
        const cx = i % 10, cy = Math.floor(i / 10);
        const appear = pop(t, T.vera + 0.1 + (cx + cy) * 0.07 + r[i] * 0.15, 13, 220);
        if (appear <= 0.01) return null;
        const ri = RED.order.indexOf(i);
        const redAt = T.n45 + 0.15 + ri * 0.048;
        const isRed = ri >= 0 && t >= redAt;
        const k = isRed ? pop(t, redAt, 9, 260) : 0;
        return (
          <group key={i} position={[(cx - 4.5) * 1.38, 2.9 + cy * 1.38, k * 0.45]} scale={appear}>
            <Box s={[1.15, 1.15, 0.16]} c={isRed ? '#3a0710' : '#0b1622'} e={isRed ? '#ff2a3d' : '#2fc9ff'} ei={isRed ? 0.85 : 0.22} metal={0.5} rough={0.3} />
          </group>
        );
      })}
      <pointLight position={[0, 10, 6]} color="#ff2a3d" intensity={t > T.n45 ? 60 * p01(t, T.n45, T.n45 + 2.4) : 0} distance={26} decay={2} />
    </group>
  );
};

// ---------- cámara
const CamRig: React.FC<{t: number}> = ({t}) => {
  const {camera, scene} = useThree();
  useLayoutEffect(() => {
    const c = camAt(t); const pc = camera as THREE.PerspectiveCamera;
    pc.position.set(...c.pos); pc.lookAt(new THREE.Vector3(...c.look));
    if (c.roll) pc.rotateZ(c.roll);
    pc.fov = c.fov; pc.near = 0.1; pc.far = 400; pc.updateProjectionMatrix();
    const prod = inR(t, T.prod, T.reverse);
    scene.fog = new THREE.Fog(prod ? '#1a0306' : '#04070d', prod ? 6 : 16, prod ? 48 : 78);
    scene.background = new THREE.Color(prod ? '#0d0204' : '#03050a');
  });
  return null;
};

// ====================== ESCENA
export const Scene: React.FC = () => {
  const t = useT();
  const cam = camAt(t);
  const near = (x: number, r = 30) => Math.abs(cam.look[0] - x) < r;
  const orbP: V3 = [7.4, 9.0, 3.4];

  // estado de cada línea de código
  const fx = (i: number): LineFx => {
    const y = LINE_Y(i);
    // gancho: el código ya está
    if (t < T.ai) return {vis: 1, dx: 0, dy: 0, dz: 0};
    // la IA lo reescribe en segundos
    if (t < T.reader) {
      const at = T.ai + 0.4 + i * 0.24;
      const k = p01(t, at, at + 0.28);
      const wipe = 1 - p01(t, T.ai, T.ai + 0.22);
      if (t < at) return {vis: wipe, dx: 0, dy: 0, dz: 0};
      const bug = i === BUG_LINE && inR(t, T.problem + 0.6, T.vera) ? 0.35 + 0.35 * Math.sin(t * 22) : 0;
      return {vis: k, dx: lerp(orbP[0], 0, k), dy: lerp(orbP[1] - y, 0, k), dz: lerp(orbP[2], 0, k), bar: '#ff2a3d', barO: bug};
    }
    // el que lee: la lupa baja hasta el error
    if (t < T.copier) {
      const lensLine = lerp(3, BUG_LINE, p01(t, T.reader2 + 0.05, T.error - 0.04));
      const near2 = Math.max(0, 1 - Math.abs(lensLine - i));
      if (i === BUG_LINE && t >= T.error) return {vis: 1, dx: 0, dy: 0, dz: 0, bar: t > T.client ? '#2bff88' : '#ff2a3d', barO: 0.55};
      return {vis: 1, dx: 0, dy: 0, dz: 0, bar: '#7fd8ff', barO: t < T.error && t > T.reader2 ? near2 * 0.28 : 0};
    }
    if (t < T.take) return {vis: 1, dx: 0, dy: 0, dz: 0};
    // funciona: todo en verde
    if (t < T.explain) return {vis: 1, dx: 0, dy: 0, dz: 0, bar: '#2bff88', barO: 0.16 * p01(t, T.take + 0.1 + i * 0.05, T.take + 0.4 + i * 0.05)};
    // línea por línea
    if (t < T.cant) {
      const k = (t - T.explain) / (T.cant - T.explain);
      const cur = k * 9.6;
      const hl = Math.max(0, 1 - Math.abs(cur - i) * 1.4);
      return {vis: 0.55 + 0.45 * Math.max(hl, i < cur ? 1 : 0), dx: 0, dy: 0, dz: hl * 0.25, bar: '#ffc24a', barO: hl * 0.4};
    }
    // no es tuyo: el código se va
    if (t < T.rem1) {
      if (t < T.gone) return {vis: 1, dx: 0, dy: 0, dz: 0};
      const r = rng(i * 13 + 1); const a = T.gone + i * 0.05; const k = p01(t, a, a + 1.0, (x) => x * x);
      return {vis: 1 - k, dx: (r() - 0.5) * 14 * k, dy: k * (3 + r() * 6), dz: k * (4 + r() * 6), bar: '#ff2a3d', barO: (1 - k) * 0.25 * (t > a ? 1 : 0)};
    }
    // remate: vuelve a su lugar (callback)
    const a = T.rem1 + 0.1 + i * 0.07; const k = p01(t, a, a + 0.45);
    const scan = t > T.leer ? Math.max(0, 1 - Math.abs(lerp(13.2, 1.5, p01(t, T.leer, T.leer + 0.9)) - y) * 1.2) : 0;
    return {vis: k, dx: 0, dy: (1 - k) * 4, dz: (1 - k) * 5, bar: '#ffc24a', barO: scan * 0.45};
  };

  // copias fantasma (ctrl+c / ctrl+v)
  const ghosts = inR(t, T.copier, T.prod) ? [0, 1, 2].map((g) => pop(t, T.copier + 0.25 + g * 0.35, 14, 200)) : [];

  // escáner
  const scanY = inR(t, T.hook2, T.ai) ? lerp(13.4, 1.4, p01(t, T.hook2 + 0.05, T.ai - 0.1)) : inR(t, T.leer, T.cta + 0.4) ? lerp(13.4, 1.4, p01(t, T.leer, T.leer + 0.9)) : -99;
  const scanO = scanY > -50 ? 1 : 0;

  // lupa
  const lensT = p01(t, T.reader2 + 0.05, T.error - 0.04);
  const inHand = t < T.reader2;
  const lensP: V3 = inHand ? [-1.9 + Math.sin(t * 2) * 0.12, 2.5 + Math.sin(t * 2.6) * 0.1, 5.6] : [lerp(-2.4, -1.3, lensT) + Math.sin(t * 3) * 0.04, LINE_Y(lerp(3, BUG_LINE, lensT)), 1.25];

  // gato narrador
  const catOn = t >= T.reader;
  const catP: V3 = [-3.3, 0, 4.7];
  const catLook = inR(t, T.cant, T.rem1) ? 0.35 : 0.15;

  // zona C
  const revGrow = t < T.review ? 0 : pop(t, T.review + 0.02, 16, 120);
  const revShake = inR(t, T.review, T.review + 0.8) ? Math.sin(t * 50) * 0.06 * (1 - p01(t, T.review, T.review + 0.8)) : 0;

  return (
    <>
      <CamRig t={t} />
      <ambientLight intensity={0.22} color="#8fb4ff" />
      <hemisphereLight args={['#3a6cff', '#140806', 0.35]} />
      <directionalLight position={[14, 22, 18]} intensity={1.5} color="#ffbf80" />
      <directionalLight position={[-16, 10, -14]} intensity={1.0} color="#46d6ff" />
      <Floor />

      {/* ZONA A: monolito de código */}
      {(near(ZA, 40)) && (
        <group>
          <Monolith edge={inR(t, T.copier, T.prod) ? '#9aa6b8' : '#3fd6ff'} edgeI={0.55 + 0.45 * Math.sin(t * 1.4) ** 2} />
          <CodeLines fx={fx} />
          <Beam p={[0, 26, 3]} h={26} r={9} o={0.05} />
          <Beam p={[-3.3, 9, 4.7]} h={9} r={2.4} o={inR(t, T.rem1, T.cta + 6) ? 0.09 : 0.04} color="#ffd9a0" />
          <pointLight position={[0, 7, 6]} intensity={22} distance={22} decay={2} color="#2fb8ff" />
          <Scanner y={scanY} o={scanO} />
          <AICore p={orbP} s={inR(t, T.ai - 0.2, T.problem + 0.3) ? pop(t, T.ai - 0.2, 11) * (1 - p01(t, T.problem, T.problem + 0.3)) : 0} t={t} />
          {ghosts.map((k, g) => (
            <group key={g} position={[[-7.5, 7.5, 0][g] * k, [0, 0, 2.2][g] * k, -2.5 - g * 1.6]}>
              <Monolith edge="#8a96aa" edgeI={0.5} o={0.5 * k} />
              <CodeLines fx={() => ({vis: 1, dx: 0, dy: 0, dz: 0})} tint="#8793a6" opacity={0.6 * k} />
            </group>
          ))}
          {inR(t, T.reader, T.copier) && <Lens p={lensP} s={inHand ? 0.6 : 1.05} r={inHand ? [0.1, 0.5, 0.3] : [0, 0, 0]} />}
          <Bug p={[-1.3, LINE_Y(BUG_LINE) - 0.05, 0.75]} s={inR(t, T.error, T.copier) ? pop(t, T.error, 9, 260) * 0.9 : 0} t={t} ry={Math.PI} glow={t > T.client ? 0.4 : 1} />
          {catOn && <>
            <Cat p={catP} ry={0.3} s={1.25} color="#1c1a22" beanie glasses look={catLook} />
            <pointLight position={[-1.6, 2.6, 7.5]} intensity={9} distance={8} decay={2} color="#ffc88a" />
            <pointLight position={[-5.4, 3.2, 2.5]} intensity={10} distance={7} decay={2} color="#44d4ff" />
          </>}
          {inR(t, T.cant + 0.3, T.gone) && [0, 1, 2].map((q) => {
            const k = pop(t, T.cant + 0.35 + q * 0.45, 10);
            return k > 0.01 ? <Label key={q} text="?" p={[-3.3 + (q - 1) * 1.1, 3.6 + q * 0.35 + Math.sin(t * 3 + q) * 0.08, 4.7]} h={0.85 * k} color="#ffd27a" /> : null;
          })}
          <Dust c={[0, 0, 4]} t={t} />
        </group>
      )}

      {/* ZONA B: 100 respuestas */}
      {near(ZB) && (
        <group>
          <Tiles t={t} />
          <Beam p={[ZB, 28, 2]} h={28} r={11} o={0.04} />
          <Dust c={[ZB, 0, 6]} t={t} seed={9} />
        </group>
      )}

      {/* ZONA C: escribir vs revisar */}
      {near(ZC) && (
        <group>
          <group position={[ZC - 4, 0, 0]}>
            <mesh position={[0, 0.45, 0]}><cylinderGeometry args={[0.75, 0.9, 0.9, 32]} /><meshStandardMaterial color="#131a26" metalness={0.6} roughness={0.35} /></mesh>
            <group position={[0, 1.55 + Math.sin(t * 2) * 0.08, 0]} rotation={[t * 0.6, t * 0.9, 0]}>
              <Box s={[0.6, 0.6, 0.6]} c="#0e2a36" e="#3fd6ff" ei={1.2} />
            </group>
            <Beam p={[0, 8, 0]} h={8} r={1.4} o={0.08} color="#8fe6ff" />
          </group>
          <group position={[ZC + 3 + revShake, 0, -1]}>
            {revGrow > 0.01 && (
              <group scale={[1, revGrow, 1]}>
                <Box p={[0, 7.5, 0]} s={[3.8, 15, 3.8]} c="#3a2f26" e="#2a1a08" ei={0.5} metal={0.4} rough={0.5} />
                {[1.5, 3, 4.5, 6, 7.5, 9, 10.5, 12, 13.5].map((y) => <Box key={y} p={[0, y, 1.92]} s={[3.82, 0.05, 0.02]} c="#ffb347" e="#ffb347" ei={1.4} />)}
                {[-1, 1].map((sd) => <Box key={'e' + sd} p={[sd * 1.91, 7.5, 1.91]} s={[0.06, 15, 0.06]} c="#ffd27a" e="#ffd27a" ei={1.6} />)}
              </group>
            )}
            <pointLight position={[0, 4, 7]} intensity={revGrow * 90} distance={22} decay={2} color="#ffb347" />
            <Beam p={[0, 24, 2]} h={24} r={5} o={0.07 * revGrow} />
          </group>
          <Dust c={[ZC, 0, 4]} t={t} seed={11} />
        </group>
      )}

      {/* ZONA D: producción */}
      {near(ZD, 40) && inR(t, T.prod - 0.5, T.reverse + 0.5) && (
        <group>
          <Racks t={t} />
          <Bug p={[ZD, 0.6, lerp(-26, -5.5, p01(t, T.prod, T.reverse, (x) => x))]} s={3.2} t={t} glow={1.2} />
          <Dust c={[ZD, 0, -10]} t={t} seed={13} color="#ff8a8a" />
        </group>
      )}
    </>
  );
};
