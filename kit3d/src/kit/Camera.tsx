// Cámara por planos. Cada plano: desde/hasta frame, posición inicial→final, objetivo, fov.
// Cortes duros entre planos (como las referencias) + leve "handheld".
import React, {useLayoutEffect} from 'react';
import {useThree} from '@react-three/fiber';
import {useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {lerp, prog} from './core';

export type Shot = {
  from: number; to: number;
  pos: [number, number, number]; pos2?: [number, number, number];
  look: [number, number, number]; look2?: [number, number, number];
  fov?: number; fov2?: number; shake?: number; roll?: number; roll2?: number;
};

export const ShotCamera: React.FC<{shots: Shot[]}> = ({shots}) => {
  const f = useCurrentFrame();
  const {camera} = useThree();
  useLayoutEffect(() => {
    const s = shots.find((x) => f >= x.from && f < x.to) ?? shots[shots.length - 1];
    const t = prog(f, s.from, s.to);
    const p2 = s.pos2 ?? s.pos, l2 = s.look2 ?? s.look;
    const sh = (s.shake ?? 0.015);
    const hx = Math.sin(f * 0.21) * sh + Math.sin(f * 0.53) * sh * 0.5;
    const hy = Math.cos(f * 0.17) * sh;
    camera.position.set(lerp(s.pos[0], p2[0], t) + hx, lerp(s.pos[1], p2[1], t) + hy, lerp(s.pos[2], p2[2], t));
    camera.lookAt(new THREE.Vector3(lerp(s.look[0], l2[0], t), lerp(s.look[1], l2[1], t), lerp(s.look[2], l2[2], t)));
    const roll = lerp(s.roll ?? 0, s.roll2 ?? s.roll ?? 0, t);
    if (roll) camera.rotateZ(roll);
    const pc = camera as THREE.PerspectiveCamera;
    pc.fov = lerp(s.fov ?? 40, s.fov2 ?? s.fov ?? 40, t);
    pc.updateProjectionMatrix();
  });
  return null;
};

// Planos estándar alrededor de un personaje en (x,y,z) mirando a +z.
// OJO vertical 9:16: fov es vertical; el horizontal es ~0.56x. Primeros planos con fov 42-50.
export const framing = {
  close: (x: number, z: number, headY = 2.05) => ({pos: [x, headY + 0.05, z + 2.6] as [number, number, number], look: [x, headY - 0.05, z] as [number, number, number], fov: 46}),
  xclose: (x: number, z: number, headY = 2.05) => ({pos: [x, headY, z + 2.4] as [number, number, number], look: [x, headY, z] as [number, number, number], fov: 42}),
  medium: (x: number, z: number) => ({pos: [x, 1.7, z + 4.8] as [number, number, number], look: [x, 1.3, z] as [number, number, number], fov: 52}),
  wide: (x: number, z: number) => ({pos: [x, 2.6, z + 9] as [number, number, number], look: [x, 1.2, z] as [number, number, number], fov: 55}),
  low: (x: number, z: number) => ({pos: [x, 0.5, z + 3.6] as [number, number, number], look: [x, 1.6, z] as [number, number, number], fov: 52}),
};
