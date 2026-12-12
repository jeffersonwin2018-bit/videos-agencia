import voz from "./voz.json";
import costos from "./costos.json";

export type Palabra = {
  text: string;
  line: number;
  start: number;
  end: number;
};

export const VOZ = voz as {
  durationSec: number;
  fps: number;
  lines: string[];
  words: Palabra[];
  amp: number[];
};

/** Costos reales medidos (US$). Fuente: tarifas de fal consultadas el 12-dic-2026 × uso real. */
export const COSTOS = costos as {
  tc: number;
  voz: number;
  vozTomas: number;
  vozCaracteres: number;
  imagenes: number;
  imagenesN: number;
  musica: number;
  musicaSeg: number;
  sfx: number;
  sfxN: number;
  renderMin: number;
  renderSeg: number;
  renderLog: string[];
};

export const TOTAL_USD = COSTOS.voz + COSTOS.imagenes + COSTOS.musica + COSTOS.sfx;
export const TOTAL_SOLES = Math.round(TOTAL_USD * COSTOS.tc * 100) / 100;
export const soles = (usd: number) => usd * COSTOS.tc;

export const PUERTA: { id: string; nombre: string; nota: number }[] = [
  { id: "G1", nombre: "Gancho 0–2 s", nota: 2 },
  { id: "G2", nombre: "Deseo concreto", nota: 1 },
  { id: "G3", nombre: "Encaje de marca", nota: 2 },
  { id: "G4", nombre: "Escalada", nota: 1 },
  { id: "G5", nombre: "Verdad (datos)", nota: 2 },
  { id: "G6", nombre: "Compartible", nota: 2 },
  { id: "G7", nombre: "Remate", nota: 2 },
  { id: "G8", nombre: "Factibilidad", nota: 2 },
  { id: "G9", nombre: "Duración", nota: 2 },
  { id: "G10", nombre: "Voz de marca", nota: 2 },
];

const wordsOf = (line: number) => VOZ.words.filter((w) => w.line === line);

/** Inicio (s) de la palabra k de la línea `line`. */
export const w = (line: number, k: number) => wordsOf(line)[k].start;
/** Fin (s) de la palabra k de la línea `line` (k negativo cuenta desde el final). */
export const we = (line: number, k: number) => {
  const ws = wordsOf(line);
  return ws[k < 0 ? ws.length + k : k].end;
};

const LEAD = 0.12;
/** Inicio de cada escena (una por línea del guion). */
export const ESCENA = VOZ.lines.map((_, i) => (i === 0 ? 0 : Math.max(0, w(i, 0) - LEAD)));
export const FIN_VIDEO = VOZ.durationSec + 0.7;
export const escenaFin = (i: number) => (i + 1 < ESCENA.length ? ESCENA[i + 1] : FIN_VIDEO);

export const COLORES = {
  fondo: "#060607",
  papel: "#F2EEE4",
  tinta: "#141414",
  acento: "#FFD60A",
  rojo: "#FF3B30",
  verde: "#30D158",
  azul: "#64D2FF",
};
