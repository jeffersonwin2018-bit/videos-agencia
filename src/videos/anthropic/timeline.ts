// Tiempos (s) sacados de la voz real (ElevenLabs, alineada con whisper). Ver public/audio/anthropic-words.json.
import {interpolate, Easing} from 'remotion';

export const FPS = 30;
export const DUR_S = 99.5;
export const DUR = Math.round(DUR_S * FPS);

export const T = {
  hook: 0, hook2: 2.3, past: 4.96, flyover: 9.56,
  l1: 11.74, leave: 14.26, why: 16.76, safe: 17.72, found: 21.9,
  l2: 23.7, raise: 25.74, noprod: 28.54, idea: 29.9, names: 31.2,
  l3: 32.7, round: 35.76, ftx: 39.3, sbf: 40.64,
  go: 43.8, casi: 45.04, collapse: 45.96, quiebra: 48.16, fraud: 49.0, convicted: 49.9, sink: 52.14,
  no: 54.0, inside: 54.82, put500: 56.7, sold: 59.84, today: 64.36,
  l4: 68.24, claude: 71.6, giants: 72.74, amzgoo: 74.52,
  l5: 77.48, ipo: 80.96, amount: 82.9, biggest: 85.26, spacex: 87.04,
  remate: 88.74, remate2: 90.82, cta: 93.92,
};

// posiciones de las islas (x) y escenarios de gráficos
export const ISL = {i1: 0, i2: 60, i3: 120, chart: 160, i4: 200, i5: 260, race: 300};

export const ease = Easing.bezier(0.33, 0, 0.2, 1);
export const p01 = (t: number, a: number, b: number, e = ease) =>
  interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const inR = (t: number, a: number, b: number) => t >= a && t < b;

type V3 = [number, number, number];
export type Shot = {a: number; b: number; pos: V3; pos2?: V3; look: V3; look2?: V3; fov?: number; fov2?: number; shake?: number; roll?: number; e?: (x: number) => number};
const S = (a: number, b: number, o: Omit<Shot, 'a' | 'b'>): Shot => ({a, b, ...o});
const {i1, i2, i3, chart, i4, i5, race} = ISL;

export const SHOTS: Shot[] = [
  // GANCHO: el resultado primero (rascacielos IPO)
  S(0, T.hook2, {pos: [i5 + 2, 2.5, 30], pos2: [i5 + 1, 5, 23], look: [i5, 10, 0], look2: [i5, 13, 0], fov: 52}),
  S(T.hook2, T.past, {pos: [i5 + 13, 16, 20], pos2: [i5 + 9, 19, 15], look: [i5, 16, 0], fov: 50}),
  // hace 5 años: 7 gatos salen de OpenAI
  S(T.past, T.flyover, {pos: [i1 + 6, 3.2, 15], pos2: [i1 + 3.5, 2.6, 11], look: [i1 + 1, 1.6, 0], fov: 50}),
  // vuelo sobre los niveles
  S(T.flyover, T.l1, {pos: [i1 - 16, 10, 19], pos2: [i1 - 10, 9, 15], look: [i2 + 10, -2, -5], look2: [i3, -2, -5], fov: 56, shake: 0}),
  // NIVEL 1
  S(T.l1, T.leave, {pos: [i1, 10, 28], pos2: [i1, 7, 23], look: [i1, 2, 0], fov: 52}),
  S(T.leave, T.why, {pos: [i1 + 4, 3.4, 16], pos2: [i1 + 3, 3, 13], look: [i1 - 0.5, 1.6, 0], fov: 52}),
  S(T.why, T.found, {pos: [i1 + 1, 4, 15], pos2: [i1 + 1.5, 5, 12], look: [i1 + 2, 4.5, 0], fov: 50}),
  S(T.found, T.l2, {pos: [i1 + 13, 3, 17], pos2: [i1 + 11, 6, 15], look: [i1 + 4.5, 3, 0], look2: [i1 + 4.5, 4, 0], fov: 50}),
  // NIVEL 2
  S(T.l2, T.raise, {pos: [i2, 11, 28], pos2: [i2, 8, 24], look: [i2, 2, 0], fov: 52}),
  S(T.raise, T.noprod, {pos: [i2 + 7, 4, 14], pos2: [i2 + 5, 5, 12], look: [i2, 3.5, 0], fov: 50}),
  S(T.noprod, T.idea, {pos: [i2 - 4, 2.3, 8], pos2: [i2 - 4.2, 2.5, 6.8], look: [i2 - 4.5, 1, 1.5], fov: 48}),
  S(T.idea, T.names, {pos: [i2, 5, 13], pos2: [i2, 6, 11], look: [i2, 7, 0], fov: 50}),
  S(T.names, T.l3, {pos: [i2 + 1, 2.4, 10.5], pos2: [i2 + 0.5, 2.6, 9], look: [i2, 1.3, 3], fov: 52}),
  // NIVEL 3: FTX
  S(T.l3, T.round, {pos: [i3, 11, 30], pos2: [i3, 9, 26], look: [i3, 4, 0], fov: 52}),
  S(T.round, T.ftx, {pos: [i3 + 10, 5, 19], pos2: [i3 + 7, 6, 16], look: [i3, 4, 0], fov: 52}),
  S(T.ftx, T.go, {pos: [i3 - 9, 3, 13], pos2: [i3 - 8, 7, 13], look: [i3 - 4, 5, 0], look2: [i3 - 4, 7, 0], fov: 50}),
  // GAME OVER
  S(T.go, T.collapse, {pos: [i3, 13, 30], pos2: [i3, 12, 27], look: [i3, 3, 0], fov: 54, roll: 0.12}),
  S(T.collapse, T.fraud, {pos: [i3 - 10, 3, 17], pos2: [i3 - 12, 5, 19], look: [i3 - 4, 4, 0], fov: 54, shake: 0.12}),
  S(T.fraud, T.sink, {pos: [i3 - 2, 7, 20], pos2: [i3 - 2, 4, 16], look: [i3 - 4, 1.5, 0], fov: 52}),
  S(T.sink, T.no, {pos: [i3 + 6, 3, 13], pos2: [i3 + 5, 3, 10.5], look: [i3 + 4, 2.5, 0], fov: 50, shake: 0.07}),
  S(T.no, T.put500, {pos: [i3 + 4, 4, 12.5], pos2: [i3 + 4, 3.4, 9.5], look: [i3 + 4, 2.6, 0], fov: 50}),
  // gráfico 3D: 500M -> 1.300M -> +30.000M
  S(T.put500, T.sold, {pos: [chart - 1, 3, 15], pos2: [chart - 1.5, 3.5, 13], look: [chart - 4, 1.8, 0], fov: 50}),
  S(T.sold, T.today, {pos: [chart + 1, 4.5, 18], pos2: [chart + 0.5, 5, 16], look: [chart - 1, 3.5, 0], fov: 50}),
  S(T.today, T.l4, {pos: [chart + 2, 4, 22], pos2: [chart + 2, 40, 105], look: [chart, 4, 0], look2: [chart + 2, 42, 0], fov: 52, fov2: 55, e: Easing.bezier(0.5, 0, 0.3, 1)}),
  // NIVEL 4
  S(T.l4, T.claude, {pos: [i4, 10, 28], pos2: [i4, 8, 24], look: [i4, 3, 0], fov: 52}),
  S(T.claude, T.giants, {pos: [i4 - 4, 4.2, 10.5], pos2: [i4 - 4, 4.2, 9.5], look: [i4 - 4, 4.2, 0], fov: 48}),
  S(T.giants, T.l5, {pos: [i4 + 1, 8, 38], pos2: [i4 + 2, 10, 43], look: [i4 + 1, 5, 0], fov: 54}),
  // NIVEL FINAL
  S(T.l5, T.ipo, {pos: [i5, 9, 28], pos2: [i5, 6, 24], look: [i5, 3, 0], fov: 52}),
  S(T.ipo, T.amount, {pos: [i5 + 3, 1.5, 24], pos2: [i5 + 3, 3, 30], look: [i5, 4, 0], look2: [i5, 15, 0], fov: 54}),
  S(T.amount, T.biggest, {pos: [i5 + 12, 15, 21], pos2: [i5 + 9, 17, 18], look: [i5 - 1, 15, 0], fov: 50}),
  S(T.biggest, T.remate, {pos: [race, 9, 26], pos2: [race, 9, 24], look: [race, 7, 0], fov: 52}),
  // REMATE (callback al inicio)
  S(T.remate, T.remate2, {pos: [i1 + 6, 3.2, 15], pos2: [i1 + 3.5, 2.6, 11], look: [i1 + 1, 1.6, 0], fov: 50}),
  S(T.remate2, T.cta, {pos: [i5, 7, 26], pos2: [i5, 22, 62], look: [i5, 10, 0], look2: [i5, 12, 0], fov: 52}),
  S(T.cta, DUR_S + 1, {pos: [i5 + 30, 18, 45], pos2: [i5 + 18, 16, 52], look: [i5, 12, 0], fov: 50, shake: 0.005}),
];

export const shotAt = (t: number) => SHOTS.find((s) => t >= s.a && t < s.b) ?? SHOTS[SHOTS.length - 1];
export function camAt(t: number) {
  const s = shotAt(t);
  const k = p01(t, s.a, s.b, s.e ?? ease);
  const p2 = s.pos2 ?? s.pos, l2 = s.look2 ?? s.look;
  const sh = s.shake ?? 0.02;
  const hx = Math.sin(t * 6.3) * sh + Math.sin(t * 15.9) * sh * 0.5, hy = Math.cos(t * 5.1) * sh;
  return {
    pos: [lerp(s.pos[0], p2[0], k) + hx, lerp(s.pos[1], p2[1], k) + hy, lerp(s.pos[2], p2[2], k)] as V3,
    look: [lerp(s.look[0], l2[0], k), lerp(s.look[1], l2[1], k), lerp(s.look[2], l2[2], k)] as V3,
    fov: lerp(s.fov ?? 50, s.fov2 ?? s.fov ?? 50, k), roll: s.roll ?? 0,
  };
}
export const CUTS = SHOTS.map((s) => s.a).filter((a) => a > 0);
