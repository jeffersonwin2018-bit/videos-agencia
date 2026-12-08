// Sistema de música. Requiere ffmpeg/ffprobe.
//
//   npm run musica -- catalogar
//       Lee public/music/**/*.{mp3,wav,m4a,ogg,flac}, mide duración, loudness (LUFS) y el "drop"
//       (mayor subida de energía) y escribe public/music/catalogo.json.
//       El mood sale de la carpeta: public/music/<mood>/archivo.mp3
//       Las licencias salen de public/music/licencias.csv (archivo,artista,fuente,atribucion,content_id).
//
//   npm run musica -- mezclar <video.mp4> <voz.(mp3|wav)> <pista> [salida.mp4] [--drop=SEG] [--nivel=-22]
//       Mezcla la pista bajo el audio del video SIN re-renderizar:
//       - baja sola cuando habla la voz (sidechain con la pista de voz),
//       - fade in 0.4 s / fade out 1.5 s, recortada a la duración del video,
//       - --drop=SEG hace que el drop de la pista caiga en el segundo SEG del video,
//       - --nivel: loudness de la música antes del ducking (por defecto -22 LUFS; la voz va a -14).
//       El render original queda intacto: es la versión "sin música" para poner un audio en tendencia dentro de la app.
import { execFileSync, spawnSync } from "node:child_process";
import { readdirSync, statSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, relative, extname, basename } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const musicDir = join(root, "public", "music");
const EXT = new Set([".mp3", ".wav", ".m4a", ".ogg", ".flac"]);
const run = (cmd, args) => execFileSync(cmd, args, { encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "pipe"] });
// ffmpeg escribe los análisis (ebur128) en stderr aunque termine bien
const ffErr = (args) => spawnSync("ffmpeg", args, { encoding: "utf8", maxBuffer: 1 << 28 }).stderr || "";

const duracion = (f) => parseFloat(run("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]));
const lufs = (f) => {
  const m = ffErr(["-hide_banner", "-nostats", "-i", f, "-af", "ebur128", "-f", "null", "-"]).match(/I:\s+(-?[\d.]+) LUFS/g);
  return m ? parseFloat(m[m.length - 1].match(/-?[\d.]+/)[0]) : null;
};
function energia(f) {
  // PCM mono 4 kHz, RMS por ventana de 0.5 s
  const buf = execFileSync("ffmpeg", ["-v", "error", "-i", f, "-ac", "1", "-ar", "4000", "-f", "s16le", "-"], { maxBuffer: 1 << 28 });
  const n = buf.length / 2, win = 2000, out = [];
  for (let i = 0; i + win <= n; i += win) {
    let s = 0;
    for (let j = 0; j < win; j++) { const v = buf.readInt16LE((i + j) * 2) / 32768; s += v * v; }
    out.push(Math.sqrt(s / win));
  }
  return out;
}
function drop(e) {
  // mayor subida entre el promedio de 2 s antes y 2 s después (ignora el primer y último 5%)
  let best = { t: null, d: 0 };
  const a = Math.max(4, Math.floor(e.length * 0.05)), b = Math.min(e.length - 4, Math.floor(e.length * 0.95));
  const avg = (i, j) => e.slice(i, j).reduce((x, y) => x + y, 0) / Math.max(1, j - i);
  for (let i = a; i < b; i++) {
    const d = avg(i, i + 4) - avg(i - 4, i);
    if (d > best.d) best = { t: i * 0.5, d };
  }
  return best.t;
}
const walk = (d) => (existsSync(d) ? readdirSync(d).flatMap((x) => {
  const p = join(d, x);
  return statSync(p).isDirectory() ? walk(p) : EXT.has(extname(p).toLowerCase()) ? [p] : [];
}) : []);
function licencias() {
  const p = join(musicDir, "licencias.csv");
  if (!existsSync(p)) return {};
  const [, ...rows] = readFileSync(p, "utf8").trim().split(/\r?\n/);
  const out = {};
  for (const r of rows) {
    const c = r.split(",").map((x) => x.trim());
    if (c[0]) out[c[0]] = { artista: c[1] || "", fuente: c[2] || "", atribucion: c[3] || "", content_id: c[4] || "?" };
  }
  return out;
}

function catalogar() {
  const files = walk(musicDir);
  if (!files.length) { console.log("No hay pistas en public/music/<mood>/. Sube la música ahí y vuelve a correr."); return; }
  const lic = licencias();
  const pistas = files.map((f) => {
    const rel = relative(musicDir, f).split("\\").join("/");
    const mood = rel.includes("/") ? rel.split("/")[0] : "sin-mood";
    const e = energia(f);
    const p = {
      archivo: rel, mood, titulo: basename(f, extname(f)),
      duracion_s: +duracion(f).toFixed(1), lufs: lufs(f), drop_s: drop(e),
      energia_media: +(e.reduce((a, b) => a + b, 0) / e.length).toFixed(3),
      licencia: lic[basename(f)] || lic[rel] || null,
    };
    console.log(`${p.mood.padEnd(14)} ${p.duracion_s.toString().padStart(6)} s  ${String(p.lufs).padStart(6)} LUFS  drop ${p.drop_s ?? "-"} s  ${p.licencia ? "" : "⚠ sin licencia"}  ${rel}`);
    return p;
  });
  writeFileSync(join(musicDir, "catalogo.json"), JSON.stringify({ generado: new Date().toISOString(), pistas }, null, 2) + "\n");
  const sinLic = pistas.filter((p) => !p.licencia).length;
  console.log(`\ncatalogo.json: ${pistas.length} pistas.${sinLic ? ` ${sinLic} sin licencia registrada: no se usan en videos publicados hasta completarla.` : ""}`);
}

function mezclar(video, voz, pista, salida, opts) {
  if (![video, voz, pista].every(existsSync)) throw new Error("No existe alguno de: video, voz o pista");
  salida = salida || video.replace(/\.mp4$/i, "_musica.mp4");
  const D = duracion(video);
  const nivel = opts.nivel ?? -22;
  // desfase para que el drop de la pista caiga en opts.drop (segundo del video)
  let ss = 0;
  if (opts.drop != null) {
    const dp = drop(energia(pista));
    if (dp != null) ss = Math.max(0, dp - opts.drop);
  }
  const fadeOut = Math.max(0, D - 1.5);
  const filtro = [
    `[1:a]atrim=start=${ss.toFixed(2)},asetpts=PTS-STARTPTS,aloop=loop=-1:size=2e9,atrim=0:${D.toFixed(2)},`
      + `loudnorm=I=${nivel}:TP=-2:LRA=11,afade=t=in:st=0:d=0.4,afade=t=out:st=${fadeOut.toFixed(2)}:d=1.5[m]`,
    `[2:a]aformat=channel_layouts=stereo[key]`,
    `[m][key]sidechaincompress=threshold=0.02:ratio=8:attack=20:release=350:makeup=1[duck]`,
    `[0:a][duck]amix=inputs=2:duration=first:dropout_transition=0:normalize=0,alimiter=limit=0.95[out]`,
  ].join(";");
  run("ffmpeg", ["-y", "-v", "error", "-i", video, "-i", pista, "-i", voz, "-filter_complex", filtro,
    "-map", "0:v", "-map", "[out]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", salida]);
  console.log(`Listo: ${relative(root, salida)} (pista desde ${ss.toFixed(1)} s, nivel ${nivel} LUFS, ducking por voz).`);
}

const [cmd, ...rest] = process.argv.slice(2);
const flags = Object.fromEntries(rest.filter((a) => a.startsWith("--")).map((a) => { const [k, v] = a.slice(2).split("="); return [k, parseFloat(v)]; }));
const pos = rest.filter((a) => !a.startsWith("--"));
if (cmd === "catalogar") catalogar();
else if (cmd === "mezclar") mezclar(pos[0], pos[1], pos[2], pos[3], flags);
else console.log("Uso: npm run musica -- catalogar | mezclar <video.mp4> <voz> <pista> [salida.mp4] [--drop=SEG] [--nivel=-22]");
