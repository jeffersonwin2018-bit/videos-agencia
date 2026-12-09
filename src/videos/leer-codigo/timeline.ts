// Tiempos (s) medidos sobre la voz real (ElevenLabs v4 "Brian", timestamps por carácter).
import {Easing, interpolate} from 'remotion';

export const FPS = 30;
export const DUR_S = 48.3;
export const DUR = Math.round(DUR_S * FPS);

export const T = {
  hook: 0, hook2: 1.76, ai: 3.6, problem: 6.92, vera: 9.2, n45: 12.04, cheap: 16.48, review: 18.36,
  reader: 20.28, reader2: 21.2, error: 22.04, client: 22.9, copier: 23.76, prod: 25.28, reverse: 27.12, take: 28.52, explain: 30.2,
  cant: 32.6, notyours: 35.52, gone: 37.1, rem1: 38.32, rem2: 40.16, leer: 41.76, cta: 42.72,
};

export const ZA = 0; // monolito de código
export const ZB = 40; // muro de 100 respuestas
export const ZC = 80; // escribir vs revisar
export const ZD = 120; // pasillo de servidores (producción)

export const ease = Easing.bezier(0.33, 0, 0.2, 1);
export const p01 = (t: number, a: number, b: number, e = ease) =>
  interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const inR = (t: number, a: number, b: number) => t >= a && t < b;

export type V3 = [number, number, number];
export type Shot = {a: number; b: number; pos: V3; pos2?: V3; look: V3; look2?: V3; fov?: number; fov2?: number; shake?: number; roll?: number; roll2?: number; e?: (x: number) => number};
const S = (a: number, b: number, o: Omit<Shot, 'a' | 'b'>): Shot => ({a, b, ...o});

export const SHOTS: Shot[] = [
  // gancho: contrapicado lento hacia el monolito
  S(0, T.ai, {pos: [0, 1.0, 27], pos2: [0, 2.6, 18.5], look: [0, 7.2, 0], look2: [0, 7.6, 0], fov: 52, roll: -0.03, roll2: 0.01}),
  // la IA escribe: órbita lateral
  S(T.ai, T.problem, {pos: [15, 6.5, 17], pos2: [10, 7.4, 13.5], look: [1.5, 7.2, 0], look2: [0.5, 7.2, 0], fov: 50}),
  // ¿está bien?: push-in a la línea sospechosa
  S(T.problem, T.vera, {pos: [-1.6, 6.2, 10.5], pos2: [-0.6, 5.9, 6.8], look: [0, 6.0, 0], look2: [0.2, 5.7, 0], fov: 46, e: Easing.bezier(0.5, 0, 0.3, 1)}),
  // Veracode: muro de 100 respuestas
  S(T.vera, T.n45, {pos: [ZB, 10, 36], pos2: [ZB, 9.6, 29], look: [ZB, 9.6, 0], fov: 50}),
  S(T.n45, T.cheap, {pos: [ZB - 7, 12.5, 23], pos2: [ZB + 6, 9, 21], look: [ZB, 9.4, 0], fov: 52}),
  // escribir: barato
  S(T.cheap, T.review, {pos: [ZC - 2.2, 2.4, 9.5], pos2: [ZC - 2.6, 2.1, 7.8], look: [ZC - 4, 1.4, 0], fov: 46}),
  // revisar: no (monolito que sube, contrapicado)
  S(T.review, T.reader, {pos: [ZC + 3.5, 1.0, 22], pos2: [ZC + 3.2, 0.7, 25], look: [ZC + 3, 7, 0], look2: [ZC + 3, 10, 0], fov: 54, shake: 0.06}),
  // el que lee: el gato, 3/4 de frente
  S(T.reader, T.reader2, {pos: [0.9, 2.4, 11.2], pos2: [0.3, 2.2, 9.6], look: [-3.0, 1.7, 4.6], fov: 46}),
  // la lupa encuentra el error
  S(T.reader2, T.copier, {pos: [-0.9, 7.6, 7.8], pos2: [-1.2, 6.1, 5.0], look: [-1.4, 7.2, 0], look2: [-1.3, 5.9, 0], fov: 46}),
  // el que copia
  S(T.copier, T.prod, {pos: [0, 7, 25], pos2: [0, 7, 29], look: [0, 7, 0], fov: 52}),
  // producción: pasillo de servidores en alarma
  S(T.prod, T.reverse, {pos: [ZD, 3.2, 14], pos2: [ZD, 2.4, -4], look: [ZD, 2.4, -30], fov: 56, shake: 0.08, roll: 0.04, roll2: -0.04}),
  // al revés: dolly hacia atrás
  S(T.reverse, T.take, {pos: [0, 7, 9], pos2: [0, 7.2, 17], look: [0, 7, 0], fov: 50, roll: 0.05, roll2: 0}),
  // código que funciona
  S(T.take, T.explain, {pos: [-4.8, 10.6, 15], pos2: [-3.2, 9.8, 12.5], look: [-0.8, 8.6, 0], fov: 48}),
  // línea por línea: travelling vertical
  S(T.explain, T.cant, {pos: [-0.4, 11.9, 11], pos2: [-0.4, 3.3, 11], look: [-2.4, 11.6, 0], look2: [-2.4, 3.0, 0], fov: 46, e: (x) => x}),
  // ¿lo puedes explicar? primer plano del gato
  S(T.cant, T.notyours, {pos: [-0.4, 3.0, 12.8], pos2: [-1.2, 2.7, 11.2], look: [-3.3, 1.8, 4.7], fov: 44}),
  // no es tuyo: plano abierto, el código se va
  S(T.notyours, T.rem1, {pos: [1.5, 5.5, 19], pos2: [0, 6.5, 24], look: [-1, 6, 0], look2: [0, 7.5, 0], fov: 52}),
  // remate: callback del gancho
  S(T.rem1, T.cta, {pos: [0, 1.0, 27], pos2: [0, 2.4, 19], look: [0, 7.2, 0], look2: [0, 7.6, 0], fov: 52, roll: -0.03, roll2: 0.01}),
  // CTA: grúa hacia arriba
  S(T.cta, DUR_S + 1, {pos: [0, 3.5, 19], pos2: [0, 13, 33], look: [0, 6.5, 0], look2: [0, 9, 0], fov: 52}),
];

export const shotAt = (t: number) => SHOTS.find((s) => t >= s.a && t < s.b) ?? SHOTS[SHOTS.length - 1];
export function camAt(t: number) {
  const s = shotAt(t);
  const k = p01(t, s.a, s.b, s.e ?? ease);
  const p2 = s.pos2 ?? s.pos, l2 = s.look2 ?? s.look;
  const sh = s.shake ?? 0.025;
  const hx = Math.sin(t * 2.3) * sh + Math.sin(t * 7.9) * sh * 0.4, hy = Math.cos(t * 1.9) * sh;
  return {
    pos: [lerp(s.pos[0], p2[0], k) + hx, lerp(s.pos[1], p2[1], k) + hy, lerp(s.pos[2], p2[2], k)] as V3,
    look: [lerp(s.look[0], l2[0], k), lerp(s.look[1], l2[1], k), lerp(s.look[2], l2[2], k)] as V3,
    fov: lerp(s.fov ?? 50, s.fov2 ?? s.fov ?? 50, k), roll: lerp(s.roll ?? 0, s.roll2 ?? s.roll ?? 0, k),
  };
}
export const CUTS = SHOTS.map((s) => s.a).filter((a) => a > 0);
