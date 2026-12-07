// Personajes low-poly estilo chibi (cabeza grande), hechos solo con cajas.
// Todo se anima con props: mouth (0..1 apertura), blink, look, pose, glow.
import React from 'react';
import * as THREE from 'three';

type V3 = [number, number, number];
const B: React.FC<{p: V3; s: V3; c: string; e?: string; ei?: number; r?: V3; rough?: number}> = ({p, s, c, e, ei = 0, r, rough = 0.75}) => (
  <mesh position={p} rotation={r}>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} emissive={e ?? '#000'} emissiveIntensity={ei} roughness={rough} flatShading />
  </mesh>
);

export type HumanProps = {
  position?: V3; rotationY?: number; scale?: number;
  skin?: string; hair?: string; shirt?: string; pants?: string;
  glasses?: boolean; beanie?: string | null; hairStyle?: 'short' | 'spiky' | 'none';
  mouth?: number; blink?: boolean; eyesWide?: boolean; brows?: 'none' | 'angry' | 'sad';
  armL?: number; armR?: number; // rotación de brazos en rad (levantar)
  headTilt?: number; bob?: number;
  holding?: 'mug' | 'guitar' | 'papers' | null; strum?: number;
};

export const Human: React.FC<HumanProps> = ({
  position = [0, 0, 0], rotationY = 0, scale = 1,
  skin = '#E9B48C', hair = '#2B1D16', shirt = '#2F7A6B', pants = '#2a2f3a',
  glasses = false, beanie = null, hairStyle = 'short', mouth = 0, blink = false, eyesWide = false, brows = 'none',
  armL = 0, armR = 0, headTilt = 0, bob = 0, holding = null, strum = 0,
}) => {
  const hy = 2.05; // centro de cabeza
  const eyeH = blink ? 0.03 : eyesWide ? 0.2 : 0.14;
  return (
    <group position={[position[0], position[1] + bob, position[2]]} rotation={[0, rotationY, 0]} scale={scale}>
      {/* piernas */}
      <B p={[-0.17, 0.3, 0]} s={[0.26, 0.6, 0.3]} c={pants} />
      <B p={[0.17, 0.3, 0]} s={[0.26, 0.6, 0.3]} c={pants} />
      <B p={[-0.17, 0.04, 0.06]} s={[0.28, 0.1, 0.42]} c="#f2f2f2" />
      <B p={[0.17, 0.04, 0.06]} s={[0.28, 0.1, 0.42]} c="#f2f2f2" />
      {/* torso */}
      <B p={[0, 0.95, 0]} s={[0.78, 0.75, 0.46]} c={shirt} />
      {/* brazos (pivot en hombro) */}
      <group position={[-0.5, 1.25, 0]} rotation={[-armL, 0, 0.12]}><B p={[0, -0.3, 0]} s={[0.2, 0.62, 0.24]} c={shirt} /><B p={[0, -0.66, 0]} s={[0.18, 0.14, 0.2]} c={skin} /></group>
      <group position={[0.5, 1.25, 0]} rotation={[-armR + strum, 0, -0.12]}><B p={[0, -0.3, 0]} s={[0.2, 0.62, 0.24]} c={shirt} /><B p={[0, -0.66, 0]} s={[0.18, 0.14, 0.2]} c={skin} /></group>
      {/* cabeza */}
      <group position={[0, hy, 0]} rotation={[0, 0, headTilt]}>
        <B p={[0, 0, 0]} s={[1.0, 0.95, 0.9]} c={skin} />
        {/* ojos */}
        <B p={[-0.22, 0.06, 0.46]} s={[0.12, eyeH, 0.04]} c="#121014" rough={0.3} />
        <B p={[0.22, 0.06, 0.46]} s={[0.12, eyeH, 0.04]} c="#121014" rough={0.3} />
        {!blink && <B p={[-0.19, 0.1, 0.49]} s={[0.035, 0.035, 0.02]} c="#ffffff" e="#ffffff" ei={1} />}
        {!blink && <B p={[0.25, 0.1, 0.49]} s={[0.035, 0.035, 0.02]} c="#ffffff" e="#ffffff" ei={1} />}
        {brows !== 'none' && <B p={[-0.22, 0.24, 0.47]} s={[0.2, 0.04, 0.03]} c={hair} r={[0, 0, brows === 'angry' ? -0.35 : 0.35]} />}
        {brows !== 'none' && <B p={[0.22, 0.24, 0.47]} s={[0.2, 0.04, 0.03]} c={hair} r={[0, 0, brows === 'angry' ? 0.35 : -0.35]} />}
        {/* boca: se abre con la voz */}
        <B p={[0, -0.24, 0.46]} s={[0.26, 0.04 + mouth * 0.18, 0.04]} c="#4a1d1d" />
        {/* lentes */}
        {glasses && (
          <group position={[0, 0.06, 0.5]}>
            {[-0.22, 0.22].map((x) => (
              <group key={x} position={[x, 0, 0]}>
                <B p={[0, 0.13, 0]} s={[0.34, 0.045, 0.04]} c="#6d7fb8" /><B p={[0, -0.13, 0]} s={[0.34, 0.045, 0.04]} c="#6d7fb8" />
                <B p={[-0.15, 0, 0]} s={[0.045, 0.3, 0.04]} c="#6d7fb8" /><B p={[0.15, 0, 0]} s={[0.045, 0.3, 0.04]} c="#6d7fb8" />
              </group>
            ))}
            <B p={[0, 0.06, 0]} s={[0.12, 0.04, 0.04]} c="#6d7fb8" />
          </group>
        )}
        {/* pelo */}
        {!beanie && hairStyle === 'short' && <><B p={[0, 0.5, -0.02]} s={[1.06, 0.18, 0.96]} c={hair} /><B p={[0, 0.25, -0.42]} s={[1.06, 0.6, 0.14]} c={hair} /><B p={[-0.25, 0.4, 0.38]} s={[0.55, 0.14, 0.2]} c={hair} r={[0, 0, 0.12]} /></>}
        {!beanie && hairStyle === 'spiky' && <>
          <B p={[0, 0.5, -0.02]} s={[1.06, 0.16, 0.96]} c={hair} />
          {[-0.35, -0.12, 0.12, 0.35].map((x, i) => <B key={i} p={[x, 0.66, -0.1 + (i % 2) * 0.15]} s={[0.22, 0.3, 0.3]} c={hair} r={[0.3, 0, (x) * 0.8]} />)}
          <B p={[0, 0.25, -0.42]} s={[1.06, 0.6, 0.14]} c={hair} />
        </>}
        {beanie && <><B p={[0, 0.5, 0]} s={[1.08, 0.36, 0.98]} c={beanie} /><B p={[0, 0.33, 0]} s={[1.12, 0.14, 1.02]} c={beanie} /><B p={[0, 0.75, 0]} s={[0.22, 0.14, 0.22]} c={beanie} /></>}
      </group>
      {/* objetos en mano */}
      {holding === 'mug' && (
        <group position={[0.42, 1.0, 0.42]}>
          <mesh><cylinderGeometry args={[0.12, 0.11, 0.26, 12]} /><meshStandardMaterial color="#f1efe9" /></mesh>
          <mesh position={[0, 0.125, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.1, 12]} /><meshStandardMaterial color="#3a1f12" /></mesh>
        </group>
      )}
      {holding === 'papers' && <B p={[-0.1, 0.95, 0.45]} s={[0.5, 0.02, 0.36]} c="#f4f1e8" r={[-1.1, 0, 0.1]} />}
      {holding === 'guitar' && (
        <group position={[0.05, 0.85, 0.42]} rotation={[0, 0, 0.9]}>
          <B p={[0, 0, 0]} s={[0.55, 0.5, 0.14]} c="#b5652b" /><B p={[0, -0.28, 0]} s={[0.45, 0.25, 0.14]} c="#b5652b" />
          <mesh position={[0, -0.02, 0.08]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.09, 0.09, 0.02, 12]} /><meshStandardMaterial color="#1b0f08" /></mesh>
          <B p={[0, 0.62, 0]} s={[0.1, 0.8, 0.08]} c="#4a2c18" /><B p={[0, 1.08, 0]} s={[0.16, 0.18, 0.08]} c="#2d1a0e" />
        </group>
      )}
    </group>
  );
};

// Robot / mascota de la marca (Xapiensys): cabeza-pantalla, ojos emisivos, antena, emblema X.
export type RobotProps = {position?: V3; rotationY?: number; scale?: number; body?: string; glow?: number; eyes?: 'happy' | 'normal' | 'dead' | 'wide'; talk?: number; bob?: number; emblem?: string};
export const Robot: React.FC<RobotProps> = ({position = [0, 0, 0], rotationY = 0, scale = 1, body = '#6E2E2E', glow = 0, eyes = 'normal', talk = 0, bob = 0, emblem = '#FF9A6B'}) => {
  const g = glow; const bodyC = g > 0 ? new THREE.Color(body).lerp(new THREE.Color('#FFB347'), g).getStyle() : body;
  const eyeH = eyes === 'happy' ? 0.08 : eyes === 'dead' ? 0.04 : eyes === 'wide' ? 0.3 : 0.2;
  return (
    <group position={[position[0], position[1] + bob, position[2]]} rotation={[0, rotationY, 0]} scale={scale}>
      {[-0.22, 0.22].map((x) => <B key={x} p={[x, 0.3, 0]} s={[0.26, 0.6, 0.3]} c="#2a2730" e="#FFB347" ei={g * 1.5} />)}
      <B p={[0, 1.0, 0]} s={[0.9, 0.85, 0.55]} c={bodyC} e="#FFB347" ei={g * 1.2} />
      {/* emblema X */}
      <B p={[0, 1.0, 0.29]} s={[0.42, 0.08, 0.02]} c={emblem} e={emblem} ei={0.8 + g} r={[0, 0, 0.785]} />
      <B p={[0, 1.0, 0.29]} s={[0.42, 0.08, 0.02]} c={emblem} e={emblem} ei={0.8 + g} r={[0, 0, -0.785]} />
      {[-0.58, 0.58].map((x) => <B key={x} p={[x, 1.05, 0]} s={[0.2, 0.6, 0.24]} c={bodyC} e="#FFB347" ei={g} />)}
      {/* cabeza monitor */}
      <group position={[0, 1.95, 0]}>
        <B p={[0, 0, 0]} s={[1.05, 0.85, 0.75]} c="#d9d3cc" e="#FFB347" ei={g * 0.8} />
        <B p={[0, 0, 0.38]} s={[0.85, 0.65, 0.02]} c="#111114" rough={0.2} />
        {(['l', 'r'] as const).map((k) => (
          <B key={k} p={[k === 'l' ? -0.2 : 0.2, 0.05, 0.4]} s={[0.16, eyeH, 0.02]} c="#ffffff" e="#ffffff" ei={2.2 + g * 2} />
        ))}
        {talk > 0.05 && <B p={[0, -0.18, 0.4]} s={[0.22, 0.03 + talk * 0.1, 0.02]} c="#ffffff" e="#ffffff" ei={2} />}
        <B p={[0, 0.55, 0]} s={[0.04, 0.3, 0.04]} c="#888" />
        <mesh position={[0, 0.74, 0]}><sphereGeometry args={[0.08, 10, 10]} /><meshStandardMaterial color="#ffe6a0" emissive="#ffd06b" emissiveIntensity={3} /></mesh>
      </group>
      {g > 0.05 && <pointLight position={[0, 1.4, 1]} intensity={25 * g} distance={8} color="#FFB347" />}
    </group>
  );
};

// Criatura-caja (mascota tipo bloque con patitas), color libre.
export const BoxMascot: React.FC<{position?: V3; rotationY?: number; scale?: number; color?: string; squash?: number; eyes?: 'normal' | 'closed' | 'wide'; bob?: number}> = ({
  position = [0, 0, 0], rotationY = 0, scale = 1, color = '#E8825F', squash = 0, eyes = 'normal', bob = 0,
}) => {
  const sy = 1 - squash * 0.2, sx = 1 + squash * 0.12;
  const eh = eyes === 'closed' ? 0.03 : eyes === 'wide' ? 0.26 : 0.18;
  return (
    <group position={[position[0], position[1] + bob, position[2]]} rotation={[0, rotationY, 0]} scale={scale}>
      {[-0.55, -0.2, 0.2, 0.55].map((x) => <B key={x} p={[x, 0.2, 0.1]} s={[0.16, 0.4, 0.16]} c={color} />)}
      <group scale={[sx, sy, 1]} position={[0, 0.4, 0]}>
        <B p={[0, 0.55, 0]} s={[1.7, 1.1, 1.0]} c={color} />
        <B p={[-0.38, 0.62, 0.51]} s={[0.1, eh, 0.02]} c="#1a1210" /><B p={[0.38, 0.62, 0.51]} s={[0.1, eh, 0.02]} c="#1a1210" />
        <B p={[-1.0, 0.5, 0]} s={[0.35, 0.35, 0.35]} c={color} r={[0, 0, 0.4]} /><B p={[1.0, 0.5, 0]} s={[0.35, 0.35, 0.35]} c={color} r={[0, 0, -0.4]} />
      </group>
    </group>
  );
};
