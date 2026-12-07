import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { FONT_DISPLAY, FONT_MONO } from "./fonts";
import { WORDS, type Word } from "./words";

const CYAN = "#00f0ff";
const VIOLET = "#7c3aed";
const MAGENTA = "#ff2bd6";
const YELLOW = "#FFE600";
const RED = "#ff3b5c";
const BG = "#0a0a0f";

const XFADE = 0.4; // segundos de solape entre escenas

// ---------- Línea de tiempo (segundos, según el audio real) ----------
const SCENES = [
  { id: "lv1", from: 0, to: 15.6, img: "images/lv1-sala.jpg", level: 1 },
  { id: "lv2", from: 15.6, to: 22.4, img: "images/lv2-datacenter.jpg", level: 2 },
  { id: "lv3", from: 22.4, to: 32.2, img: "images/lv3-cohete.jpg", level: 3 },
  { id: "lv4", from: 32.2, to: 37.1, img: "images/chip.jpg", level: 4 },
  { id: "end", from: 37.1, to: 46, img: "images/lv1-sala.jpg", level: 1 },
] as const;

// Zooms de énfasis sincronizados con palabras clave
const PUNCHES = [2.7, 20.7, 30.6, 41.8];

const ES_LINES: { s: number; e: number; t: string }[] = [
  { s: 0, e: 4.1, t: "En 1997, una máquina llegó a 1 teraflop." },
  { s: 4.1, e: 6.6, t: "El mundo lo llamó un milagro." },
  { s: 6.6, e: 10.6, t: "ASCI Red. Más de nueve mil procesadores." },
  { s: 10.6, e: 15.7, t: "Un billón de operaciones por segundo. La más rápida del planeta." },
  { s: 15.7, e: 20.0, t: "Nivel dos. El Capitan. 1,7 exaflops." },
  { s: 20.0, e: 22.4, t: "Más de un millón de veces más rápida." },
  { s: 22.4, e: 27.5, t: "Nivel tres. Un kilo a órbita costaba 54 mil dólares en el Shuttle." },
  { s: 27.5, e: 32.2, t: "Con cohetes reutilizables, unos 2,700. Veinte veces menos." },
  { s: 32.2, e: 37.1, t: "Cuando algo se vuelve veinte veces más barato, alguien construye lo que antes era imposible." },
  { s: 37.1, e: 40.8, t: "En 1997, un teraflop era un milagro." },
  { s: 40.8, e: 42.9, t: "Hoy es un error de redondeo." },
  { s: 42.9, e: 46, t: "¿Y tú, qué estás construyendo con eso?" },
];

// SFX: [segundo, archivo, volumen]
const SFX: [number, string, number][] = [
  [0.0, "audio/hit.wav", 0.5],
  [2.7, "audio/hit.wav", 0.35],
  [6.5, "audio/whoosh.wav", 0.35],
  [15.3, "audio/whoosh.wav", 0.4],
  [20.7, "audio/hit.wav", 0.45],
  [22.1, "audio/whoosh.wav", 0.4],
  [29.2, "audio/riser.wav", 0.3],
  [30.6, "audio/hit.wav", 0.45],
  [31.9, "audio/whoosh.wav", 0.4],
  [36.8, "audio/whoosh.wav", 0.4],
  [41.8, "audio/hit.wav", 0.55],
  [42.6, "audio/ding.wav", 0.4],
];

// ---------- Utilidades ----------
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeOut = Easing.bezier(0.16, 1, 0.3, 1);

const pulse = (t: number) => {
  let v = 0;
  for (const p of PUNCHES) {
    const dt = t - p;
    if (dt >= 0) v += 0.08 * Math.exp(-dt * 7);
  }
  return v;
};

const outline = (px: number) =>
  `${-px}px ${-px}px 0 #000, ${px}px ${-px}px 0 #000, ${-px}px ${px}px 0 #000, ${px}px ${px}px 0 #000, 0 ${px * 1.6}px 0 #000`;

// ---------- Fondo con cámara dinámica ----------
const Backdrop: React.FC<{
  src: string;
  kind: number;
  durationInFrames: number;
  offsetSec: number;
}> = ({ src, kind, durationInFrames, offsetSec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = interpolate(frame, [0, durationInFrames], [0, 1], clamp);
  const t = offsetSec + frame / fps;
  const punch = pulse(t);

  const cam = [
    { s: [1.18, 1.38], x: [-40, 40], y: [0, -30], r: [0, 0] },
    { s: [1.22, 1.5], x: [0, 0], y: [20, -70], r: [0, 0] },
    { s: [1.32, 1.32], x: [0, 0], y: [90, -90], r: [-1.5, 1.5] },
    { s: [1.55, 1.25], x: [30, -30], y: [0, 0], r: [0, 3] },
    { s: [1.4, 1.2], x: [0, 0], y: [-40, 30], r: [1, -1] },
  ][kind];

  return (
    <AbsoluteFill style={{ background: BG, overflow: "hidden" }}>
      <Img
        src={staticFile(src)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: String(interpolate(p, [0, 1], cam.s, { easing: Easing.inOut(Easing.quad) }) + punch),
          translate: `${interpolate(p, [0, 1], cam.x)}px ${interpolate(p, [0, 1], cam.y)}px`,
          rotate: `${interpolate(p, [0, 1], cam.r)}deg`,
          filter: "saturate(1.25) contrast(1.1) brightness(0.8)",
        }}
      />
    </AbsoluteFill>
  );
};

// Capa común: viñeta, degradado de legibilidad y scanlines
const Grade: React.FC = () => (
  <>
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, rgba(10,10,15,0.75) 0%, rgba(10,10,15,0.25) 28%, rgba(10,10,15,0.35) 60%, rgba(10,10,15,0.85) 100%)",
      }}
    />
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.7) 100%)",
      }}
    />
    <AbsoluteFill
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 2px, rgba(0,0,0,0) 2px, rgba(0,0,0,0) 5px)",
        mixBlendMode: "multiply",
      }}
    />
  </>
);

// ---------- Piezas de HUD / UI ----------
const Panel: React.FC<{
  children: React.ReactNode;
  accent?: string;
  style?: React.CSSProperties;
}> = ({ children, accent = CYAN, style }) => (
  <div
    style={{
      background: "rgba(10,10,15,0.82)",
      border: `4px solid ${accent}`,
      boxShadow: `0 0 0 4px #000, 0 0 44px ${accent}77, inset 0 0 32px ${accent}22`,
      padding: "26px 36px",
      ...style,
    }}
  >
    {children}
  </div>
);

const Hud: React.FC<{ level: number; label: string; fill: number }> = ({
  level,
  label,
  fill,
}) => {
  const frame = useCurrentFrame();
  const blink = fill > 0.95 && Math.floor(frame / 6) % 2 === 0;
  const segs = 14;
  return (
    <div
      style={{
        position: "absolute",
        top: 270,
        left: 60,
        right: 60,
        fontFamily: FONT_DISPLAY,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div
          style={{
            background: YELLOW,
            color: "#000",
            fontSize: 38,
            padding: "6px 18px",
            boxShadow: "0 0 0 4px #000",
          }}
        >
          LV {level}
        </div>
        <div
          style={{
            color: "#fff",
            fontSize: 34,
            textShadow: outline(3),
            letterSpacing: 2,
          }}
        >
          {label}
        </div>
      </div>
      <div style={{ display: "flex", gap: 6, marginTop: 16 }}>
        {Array.from({ length: segs }).map((_, i) => {
          const on = i < Math.round(fill * segs);
          const hue = interpolate(i / segs, [0, 1], [175, 310]);
          return (
            <div
              key={i}
              style={{
                width: 50,
                height: 22,
                background: on ? `hsl(${hue} 100% ${blink ? 75 : 55}%)` : "rgba(255,255,255,0.12)",
                boxShadow: on ? `0 0 12px hsl(${hue} 100% 55%)` : "none",
                border: "2px solid #000",
              }}
            />
          );
        })}
      </div>
      <div
        style={{
          marginTop: 8,
          color: CYAN,
          fontFamily: FONT_MONO,
          fontSize: 24,
          textShadow: outline(2),
        }}
      >
        POWER
      </div>
    </div>
  );
};

// Entrada con spring (en frames locales)
const useIn = (startFrame: number, damping = 14) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({
    frame: frame - startFrame,
    fps,
    config: { damping, stiffness: 160, mass: 0.7 },
  });
};

const Pop: React.FC<{
  at: number; // frame local
  out?: number; // frame local de salida
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ at, out, children, style }) => {
  const frame = useCurrentFrame();
  const inn = useIn(at);
  const outP = out === undefined ? 0 : interpolate(frame, [out, out + 8], [0, 1], clamp);
  if (frame < at || (out !== undefined && frame > out + 8)) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity: interpolate(inn, [0, 1], [0, 1]) * (1 - outP),
        scale: String(interpolate(inn, [0, 1], [0.82, 1]) * (1 + outP * 0.1)),
        translate: `0px ${interpolate(inn, [0, 1], [30, 0])}px`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const Big: React.FC<{
  children: React.ReactNode;
  size: number;
  color?: string;
  glow?: string;
}> = ({ children, size, color = "#fff", glow }) => (
  <div
    style={{
      fontFamily: FONT_DISPLAY,
      fontSize: size,
      lineHeight: 1,
      color,
      textShadow: `${outline(Math.max(4, size / 22))}${glow ? `, 0 0 50px ${glow}` : ""}`,
      letterSpacing: 1,
      whiteSpace: "nowrap",
    }}
  >
    {children}
  </div>
);

const Mono: React.FC<{ children: React.ReactNode; size?: number; color?: string }> = ({
  children,
  size = 30,
  color = "#cfeeff",
}) => (
  <div style={{ fontFamily: FONT_MONO, fontSize: size, color, letterSpacing: 1 }}>
    {children}
  </div>
);

// ---------- Escenas (contenido) ----------
const at = (sec: number, from: number, fps: number) => Math.round((sec - from) * fps);

const Scene1: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const from = 0;
  const count = interpolate(frame, [at(6.7, from, fps), at(12.6, from, fps)], [0, 1.07], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const shake = frame < at(6.6, from, fps) ? Math.sin(frame * 2.1) * 3 : 0;
  return (
    <>
      <Hud level={1} label="1997 · ASCI RED" fill={interpolate(frame, [0, at(13, from, fps)], [0.05, 0.22], clamp)} />
      <Pop at={0} out={at(6.4, from, fps)} style={{ top: 520, translate: `${shake}px 0px` }}>
        <div style={{ textAlign: "center" }}>
          <Big size={170} color={CYAN} glow={CYAN}>1997</Big>
          <div style={{ height: 14 }} />
          <Big size={118}>1 TERAFLOP</Big>
          <div style={{ height: 18 }} />
          <Big size={104} color={MAGENTA} glow={MAGENTA}>= MILAGRO</Big>
        </div>
      </Pop>
      <Pop at={at(6.7, from, fps)} style={{ top: 560 }}>
        <Panel>
          <Mono size={30} color={CYAN}>ASCI RED · SANDIA · TOP500 Nº1</Mono>
          <div style={{ display: "flex", alignItems: "baseline", gap: 22, marginTop: 14 }}>
            <Big size={190} glow={CYAN}>{count.toFixed(2)}</Big>
            <Big size={64} color={YELLOW}>TFLOPS</Big>
          </div>
          <Mono size={26}>+9,000 procesadores · jun 1997</Mono>
        </Panel>
      </Pop>
    </>
  );
};

const Scene2: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const from = 15.6;
  const count = interpolate(frame, [at(16.8, from, fps), at(19.8, from, fps)], [0, 1.74], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const barW = interpolate(frame, [at(16.8, from, fps), at(20.5, from, fps)], [0.04, 1], {
    ...clamp,
    easing: Easing.in(Easing.cubic),
  });
  const shake = frame > at(20.7, from, fps) ? Math.sin(frame * 3) * 5 * Math.exp(-(frame - at(20.7, from, fps)) / 8) : 0;
  return (
    <>
      <Hud level={2} label="HOY · EL CAPITAN" fill={barW} />
      <Pop at={at(16.2, from, fps)} style={{ top: 520 }}>
        <Panel accent={VIOLET}>
          <Mono size={30} color={CYAN}>EL CAPITAN · LLNL · TOP500</Mono>
          <div style={{ display: "flex", alignItems: "baseline", gap: 22, marginTop: 14 }}>
            <Big size={190} glow={VIOLET}>{count.toFixed(2)}</Big>
            <Big size={64} color={YELLOW}>EFLOPS</Big>
          </div>
          <div
            style={{
              height: 26,
              marginTop: 18,
              width: 700,
              background: "rgba(255,255,255,0.12)",
              border: "3px solid #000",
            }}
          >
            <div
              style={{
                width: `${barW * 100}%`,
                height: "100%",
                background: `linear-gradient(90deg, ${CYAN}, ${MAGENTA})`,
                boxShadow: `0 0 20px ${MAGENTA}`,
              }}
            />
          </div>
          <Mono size={26}>10¹² → 10¹⁸ operaciones por segundo</Mono>
        </Panel>
      </Pop>
      <Pop at={at(20.6, from, fps)} style={{ top: 920, translate: `${shake}px 0px` }}>
        <Big size={118} color={MAGENTA} glow={MAGENTA}>{">"}1,000,000×</Big>
      </Pop>
    </>
  );
};

const Scene3: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const from = 22.4;
  const w1 = interpolate(frame, [at(24.6, from, fps), at(26.9, from, fps)], [0, 1], { ...clamp, easing: easeOut });
  const w2 = interpolate(frame, [at(28.4, from, fps), at(29.8, from, fps)], [0, 1], { ...clamp, easing: easeOut });
  const stamp = spring({ frame: frame - at(30.6, from, fps), fps, config: { damping: 9, stiffness: 220, mass: 0.6 } });
  return (
    <>
      <Hud level={3} label="ÓRBITA · COSTO POR KG" fill={0.6} />
      <Pop at={at(23.0, from, fps)} style={{ top: 480 }}>
        <Panel accent={RED} style={{ width: 880 }}>
          <Mono size={28} color={CYAN}>COSTO POR KG A ÓRBITA BAJA</Mono>
          <div style={{ marginTop: 22 }}>
            <Mono size={32} color="#fff">SPACE SHUTTLE</Mono>
            <div style={{ height: 40, background: "rgba(255,255,255,0.1)", border: "3px solid #000", marginTop: 8 }}>
              <div style={{ width: `${w1 * 100}%`, height: "100%", background: RED, boxShadow: `0 0 18px ${RED}` }} />
            </div>
            <Big size={72} color={RED}>$54,500</Big>
          </div>
          <div style={{ marginTop: 20 }}>
            <Mono size={32} color="#fff">FALCON 9 · REUTILIZABLE</Mono>
            <div style={{ height: 40, background: "rgba(255,255,255,0.1)", border: "3px solid #000", marginTop: 8 }}>
              <div style={{ width: `${w2 * 100 * 0.05}%`, minWidth: w2 * 12, height: "100%", background: CYAN, boxShadow: `0 0 18px ${CYAN}` }} />
            </div>
            <Big size={72} color={CYAN}>≈$2,700</Big>
          </div>
          <div style={{ marginTop: 14 }}>
            <Mono size={22} color="#8aa">Fuente: NASA NTRS (análisis de costos de lanzamiento)</Mono>
          </div>
        </Panel>
      </Pop>
      {frame >= at(30.6, from, fps) && (
        <div
          style={{
            position: "absolute",
            top: 1010,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            scale: String(interpolate(stamp, [0, 1], [2.2, 1])),
            rotate: "-6deg",
            opacity: Math.min(1, stamp * 1.5),
          }}
        >
          <Big size={110} color={YELLOW} glow={YELLOW}>20× MENOS</Big>
        </div>
      )}
    </>
  );
};

const Scene4: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const from = 32.2;
  const strike = interpolate(frame, [at(36.1, from, fps), at(36.5, from, fps)], [0, 100], clamp);
  return (
    <>
      <Hud level={4} label="BOSS · LO IMPOSIBLE" fill={1} />
      <Pop at={at(32.5, from, fps)} style={{ top: 520 }}>
        <Big size={260} color={YELLOW} glow={YELLOW}>÷ 20</Big>
      </Pop>
      <Pop at={at(34.4, from, fps)} style={{ top: 860 }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ position: "relative", display: "inline-block" }}>
            <Big size={96} color="#fff">IMPOSIBLE</Big>
            <div
              style={{
                position: "absolute",
                left: 0,
                top: "50%",
                height: 12,
                width: `${strike}%`,
                background: RED,
                boxShadow: `0 0 16px ${RED}`,
              }}
            />
          </div>
          <div style={{ height: 14 }} />
          <Big size={96} color={CYAN} glow={CYAN}>→ POSIBLE</Big>
        </div>
      </Pop>
    </>
  );
};

const SceneEnd: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const from = 37.1;
  const swap = frame >= at(41.8, from, fps);
  const typed = "¿Qué estás construyendo?";
  const n = Math.round(interpolate(frame, [at(43.2, from, fps), at(44.8, from, fps)], [0, typed.length], clamp));
  const caret = Math.floor(frame / 8) % 2 === 0 ? "▌" : " ";
  const trophy = spring({ frame: frame - at(42.5, from, fps), fps, config: { damping: 8, stiffness: 200, mass: 0.7 } });
  return (
    <>
      <Hud level={5} label="1997 → HOY" fill={1} />
      <Pop at={at(37.3, from, fps)} style={{ top: 500 }}>
        <div style={{ textAlign: "center" }}>
          <Big size={120} color={CYAN} glow={CYAN}>1 TFLOPS</Big>
          <div style={{ height: 18 }} />
          <div style={{ position: "relative", display: "inline-block" }}>
            <Big size={100} color={swap ? "#667" : MAGENTA} glow={swap ? undefined : MAGENTA}>= MILAGRO</Big>
            {swap && (
              <div style={{ position: "absolute", left: 0, top: "50%", height: 10, width: "100%", background: RED }} />
            )}
          </div>
          {swap && (
            <div style={{ marginTop: 18 }}>
              <Big size={70} color={YELLOW} glow={YELLOW}>= ERROR DE REDONDEO</Big>
            </div>
          )}
        </div>
      </Pop>
      {frame >= at(42.5, from, fps) && (
        <div
          style={{
            position: "absolute",
            top: 880,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            scale: String(interpolate(trophy, [0, 1], [0.5, 1])),
            opacity: Math.min(1, trophy * 1.5),
          }}
        >
          <Panel accent={YELLOW} style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <svg width="70" height="70" viewBox="0 0 24 24">
              <polygon
                points="12,1 15,9 23,9 17,14 19,22 12,17.5 5,22 7,14 1,9 9,9"
                fill={YELLOW}
                stroke="#000"
                strokeWidth="1.2"
              />
            </svg>
            <div>
              <Big size={44} color={YELLOW}>LOGRO DESBLOQUEADO</Big>
              <Mono size={26}>Compute: x1,000,000</Mono>
            </div>
          </Panel>
        </div>
      )}
      <Pop at={at(43.1, from, fps)} style={{ top: 1030 }}>
        <Panel accent={CYAN} style={{ width: 820, padding: "18px 28px" }}>
          <Mono size={34} color="#fff">{typed.slice(0, n)}{caret}</Mono>
        </Panel>
      </Pop>
    </>
  );
};

// ---------- Subtítulos ----------
type Page = { words: Word[]; start: number; end: number };

const buildPages = (): Page[] => {
  const pages: Page[] = [];
  let cur: Word[] = [];
  WORDS.forEach((w) => {
    cur.push(w);
    if (cur.length === 3 || /[.?!:,]$/.test(w.text)) {
      pages.push({ words: cur, start: cur[0].start, end: w.end });
      cur = [];
    }
  });
  if (cur.length) pages.push({ words: cur, start: cur[0].start, end: cur[cur.length - 1].end });
  // cada página dura hasta que empieza la siguiente (máx. +0.5 s)
  pages.forEach((p, i) => {
    const next = pages[i + 1];
    p.end = next ? Math.min(next.start, p.end + 0.5) : p.end + 0.6;
  });
  return pages;
};
const PAGES = buildPages();

const CaptionsEN: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const page = PAGES.find((p) => t >= p.start && t < p.end);
  if (!page) return null;
  const local = (t - page.start) * fps;
  const pop = spring({ frame: local, fps, config: { damping: 12, stiffness: 220, mass: 0.5 } });
  const activeIdx = page.words.reduce((acc, w, i) => (t >= w.start ? i : acc), 0);
  return (
    <div
      style={{
        position: "absolute",
        top: 1120,
        left: 40,
        right: 40,
        height: 260,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 22,
        flexWrap: "wrap",
        scale: String(interpolate(pop, [0, 1], [0.85, 1])),
        fontFamily: FONT_DISPLAY,
      }}
    >
      {page.words.map((w, i) => {
        const active = i === activeIdx;
        return (
          <span
            key={`${w.start}-${i}`}
            style={{
              fontSize: 96,
              lineHeight: 1.05,
              textTransform: "uppercase",
              color: active ? YELLOW : "#fff",
              textShadow: `${outline(6)}${active ? `, 0 0 28px ${YELLOW}aa` : ""}`,
              display: "inline-block",
              scale: active ? "1.1" : "1",
              opacity: t >= w.start - 0.02 ? 1 : 0.55,
            }}
          >
            {w.text.replace(/[.,:]+$/, "")}
          </span>
        );
      })}
    </div>
  );
};

const CaptionsES: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const line = ES_LINES.find((l) => t >= l.s && t < l.e);
  if (!line) return null;
  const k = interpolate((t - line.s) * fps, [0, 6], [0, 1], { ...clamp, easing: easeOut });
  return (
    <div
      style={{
        position: "absolute",
        top: 1410,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity: k,
        translate: `0px ${(1 - k) * 18}px`,
      }}
    >
      <div
        style={{
          maxWidth: 900,
          textAlign: "center",
          fontFamily: FONT_MONO,
          fontWeight: 700,
          fontSize: 40,
          lineHeight: 1.3,
          color: "#fff",
          background: "rgba(10,10,15,0.78)",
          border: `2px solid ${CYAN}88`,
          boxShadow: `0 0 24px ${CYAN}33`,
          padding: "14px 28px",
        }}
      >
        {line.t}
      </div>
    </div>
  );
};

// ---------- Composición ----------
const Flash: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  let o = 0;
  for (const s of SCENES.slice(1)) {
    const dt = t - s.from;
    if (dt >= 0 && dt < 0.25) o = Math.max(o, 0.4 * (1 - dt / 0.25));
  }
  if (o === 0) return null;
  return <AbsoluteFill style={{ background: CYAN, opacity: o, mixBlendMode: "screen" }} />;
};

const Fade: React.FC<{ enabled: boolean; children: React.ReactNode }> = ({ enabled, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = enabled ? interpolate(frame, [0, XFADE * fps], [0, 1], clamp) : 1;
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

const CONTENT = [Scene1, Scene2, Scene3, Scene4, SceneEnd];

export const ComputeNiveles: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();
  const frame = useCurrentFrame();
  const endFade = interpolate(frame, [durationInFrames - 12, durationInFrames], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: BG, opacity: endFade }}>
      {SCENES.map((s, i) => {
        const Content = CONTENT[i];
        const dur = Math.round((s.to - s.from + XFADE) * fps);
        return (
          <Sequence key={s.id} name={`Nivel ${i + 1}`} from={Math.round(s.from * fps)} durationInFrames={dur}>
            <Fade enabled={i > 0}>
              <Backdrop src={s.img} kind={i} durationInFrames={dur} offsetSec={s.from} />
              <Grade />
              <Content />
            </Fade>
          </Sequence>
        );
      })}
      <Flash />
      <CaptionsEN />
      <CaptionsES />

      <Audio src={staticFile("audio/voz-en.mp3")} volume={1} />
      <Audio src={staticFile("audio/pad.mp3")} volume={0.1} />
      {SFX.map(([sec, file, vol], i) => (
        <Sequence key={i} name={`SFX ${file}`} from={Math.round(sec * fps)} layout="none">
          <Audio src={staticFile(file)} volume={vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
