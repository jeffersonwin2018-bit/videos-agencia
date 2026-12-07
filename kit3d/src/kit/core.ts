// Utilidades compartidas del kit: tiempo, easing, random determinista, paleta.
import {interpolate, Easing} from 'remotion';

export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const sec = (s: number) => Math.round(s * FPS);

export const PAL = {
  night: '#0B1024', nightTop: '#050711', ink: '#0D0C10',
  window: '#FFC870', windowCool: '#9FC4FF',
  warm: '#FF9A4D', coral: '#E8825F', violet: '#7C3AED',
  text: '#F4EEE8', punch: '#FFD23F', red: '#E3141B', green: '#4CC38A',
  arenaSky: '#2A1450', arenaSky2: '#4B2A8A', arenaFloor: '#3A2170',
};

export const ease = Easing.bezier(0.33, 0, 0.2, 1);
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const prog = (f: number, a: number, b: number, e = ease) =>
  interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});

// random determinista (mismo resultado en cada frame/worker)
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Amplitud de voz por frame (props.amp), para animar bocas
export const ampAt = (amp: number[] | undefined, f: number) => (amp && amp[f] != null ? amp[f] : 0);

export type Word = {w: string; s: number; e: number};
