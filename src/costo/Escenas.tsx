import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORES, COSTOS, ESCENA, PUERTA, TOTAL_SOLES, TOTAL_USD, VOZ, w, we } from "./data";
import { CODIGO } from "./codigo";
import {
  ARCHIVO,
  INTER,
  KenBurns,
  MONO,
  OUT,
  Partida,
  Pill,
  Tachado,
  Ventana,
  clamp,
  usePop,
  useShake,
} from "./ui";

/** Convierte segundos absolutos a cuadro local de la escena i. */
const useLocal = (i: number) => {
  const { fps } = useVideoConfig();
  return (sec: number) => Math.round((sec - ESCENA[i]) * fps);
};

const solesTxt = (n: number) => `S/ ${n.toFixed(2)}`;

/* ───────────────────────── 0 · GANCHO ───────────────────────── */

const PrecioGlitch: React.FC<{ lockAt: number; size: number }> = ({ lockAt, size }) => {
  const frame = useCurrentFrame();
  const locked = frame >= lockAt;
  const r = (k: number) => Math.floor(random(`p${Math.floor(frame / 2)}-${k}`) * 10);
  const txt = locked ? solesTxt(TOTAL_SOLES) : `S/ ${r(1)}.${r(2)}${r(3)}`;
  const pop = usePop(lockAt, 9);
  return (
    <div
      style={{
        fontFamily: ARCHIVO,
        fontSize: size,
        lineHeight: 1,
        color: locked ? COLORES.acento : "rgba(255,255,255,0.85)",
        WebkitTextStroke: `${Math.round(size / 9)}px #000`,
        paintOrder: "stroke fill",
        textShadow: locked ? `0 0 60px rgba(255,214,10,0.55), 0 14px 40px rgba(0,0,0,0.8)` : "0 10px 30px rgba(0,0,0,0.8)",
        fontVariantNumeric: "tabular-nums",
        scale: locked ? String(1.35 - 0.35 * pop) : "1",
        filter: locked ? undefined : "blur(1.5px)",
      }}
    >
      {txt}
    </div>
  );
};

const PalabraTachada: React.FC<{ palabra: string; at: number; start: number }> = ({ palabra, at, start }) => {
  const pop = usePop(start, 11);
  return (
    <div style={{ position: "absolute", top: 820, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ position: "relative", textAlign: "center", scale: String(0.7 + 0.3 * pop) }}>
        <div
          style={{
            fontFamily: MONO,
            fontWeight: 800,
            fontSize: 46,
            letterSpacing: 14,
            color: "white",
            textShadow: "0 4px 18px rgba(0,0,0,0.9)",
          }}
        >
          SIN
        </div>
        <div
          style={{
            fontFamily: ARCHIVO,
            fontSize: palabra.length > 8 ? 150 : 176,
            lineHeight: 1,
            color: "white",
            WebkitTextStroke: "18px #000",
            paintOrder: "stroke fill",
            textShadow: "0 16px 50px rgba(0,0,0,0.85)",
          }}
        >
          {palabra}
        </div>
        <Tachado at={at} width={palabra.length * 112} />
      </div>
    </div>
  );
};

export const Gancho: React.FC = () => {
  const frame = useCurrentFrame();
  const L = useLocal(0);
  const fB = L(w(0, 2));
  const fC = L(w(0, 4));
  const fD = L(w(0, 6));
  const fLock = L(w(0, 9));
  const shake = useShake(frame >= fLock ? interpolate(frame, [fLock, fLock + 14], [18, 0], clamp) : 0, "g");
  const imgs: [string, number, number, string, number][] = [
    ["images/costo/camara.jpg", 0, fB, "CÁMARA", L(w(0, 1))],
    ["images/costo/microfono.jpg", fB, fC, "MICRÓFONO", L(w(0, 3))],
    ["images/costo/editor.jpg", fC, fD, "EDITOR", L(w(0, 5))],
  ];
  const enD = frame >= fD;
  const receiptRise = interpolate(frame, [fD, fD + 16], [900, 0], { ...clamp, easing: OUT });
  return (
    <AbsoluteFill style={{ backgroundColor: COLORES.fondo, translate: `${shake.x}px ${shake.y}px` }}>
      {imgs.map(([src, a, b, palabra, tach], k) =>
        frame >= a && frame < b ? (
          <AbsoluteFill key={src}>
            <ImgShot src={src} start={a} dur={b - a} k={k} />
            <AbsoluteFill
              style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.5) 100%)" }}
            />
            <PalabraTachada palabra={palabra} at={tach} start={a} />
          </AbsoluteFill>
        ) : null,
      )}

      {enD ? (
        <AbsoluteFill>
          <AbsoluteFill
            style={{
              background: "radial-gradient(ellipse 70% 45% at 50% 52%, rgba(255,200,90,0.22) 0%, rgba(0,0,0,0) 70%)",
            }}
          />
          {/* Ticket que sube */}
          <div
            style={{
              position: "absolute",
              left: 170,
              width: 740,
              top: 760,
              height: 1400,
              background: COLORES.papel,
              translate: `0px ${receiptRise}px`,
              rotate: "-2deg",
              boxShadow: "0 40px 120px rgba(0,0,0,0.8)",
              padding: "44px 50px",
              fontFamily: MONO,
              color: COLORES.tinta,
            }}
          >
            <div style={{ fontWeight: 800, fontSize: 38, textAlign: "center", letterSpacing: 4 }}>TICKET · ESTE VIDEO</div>
            <div style={{ fontSize: 26, textAlign: "center", marginTop: 8, opacity: 0.7 }}>12/12/2026 · Lima</div>
            <div style={{ borderTop: "4px dashed #14141455", margin: "28px 0" }} />
            {["CÁMARA", "MICRÓFONO", "EDITOR"].map((x) => (
              <div key={x} style={{ display: "flex", justifyContent: "space-between", fontSize: 34, fontWeight: 700, margin: "10px 0" }}>
                <span>{x}</span>
                <span>S/ 0.00</span>
              </div>
            ))}
            <div style={{ borderTop: "4px dashed #14141455", margin: "28px 0" }} />
            <div style={{ fontWeight: 800, fontSize: 40 }}>TOTAL</div>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* Titular fijo del gancho: legible sin audio desde el cuadro 0 */}
      <div
        style={{
          position: "absolute",
          top: enD ? 330 : 270,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            fontFamily: INTER,
            fontWeight: 900,
            fontSize: 58,
            letterSpacing: 6,
            color: "white",
            textShadow: "0 6px 24px rgba(0,0,0,0.9)",
          }}
        >
          ESTE VIDEO COSTÓ
        </div>
        <div style={{ marginTop: enD ? 40 : 0 }}>
          <PrecioGlitch lockAt={fLock} size={enD ? 205 : 150} />
        </div>
        {frame >= fLock + 10 ? (
          <div style={{ marginTop: 30, opacity: interpolate(frame, [fLock + 10, fLock + 18], [0, 1], clamp) }}>
            <Pill bg="rgba(0,0,0,0.75)" color="white" style={{ border: "2px solid rgba(255,255,255,0.25)" }}>
              ≈ US$ {TOTAL_USD.toFixed(2)} · todo incluido
            </Pill>
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

const ImgShot: React.FC<{ src: string; start: number; dur: number; k: number }> = ({ src, start, dur, k }) => {
  const frame = useCurrentFrame() - start;
  const p = interpolate(frame, [0, dur], [0, 1], clamp);
  const moves = [
    { s0: 1.12, s1: 1.3, x0: 0, x1: 0, y0: 30, y1: -30, r0: -1.5, r1: 0 },
    { s0: 1.32, s1: 1.12, x0: 40, x1: -40, y0: 0, y1: 0, r0: 1, r1: -1 },
    { s0: 1.1, s1: 1.28, x0: -50, x1: 30, y0: 0, y1: 20, r0: 0, r1: 1.2 },
  ][k];
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img
        src={staticFile(src)}
        style={{
          position: "absolute",
          width: "112%",
          height: "112%",
          left: "-6%",
          top: "-6%",
          objectFit: "cover",
          scale: String(moves.s0 + (moves.s1 - moves.s0) * p),
          translate: `${moves.x0 + (moves.x1 - moves.x0) * p}px ${moves.y0 + (moves.y1 - moves.y0) * p}px`,
          rotate: `${moves.r0 + (moves.r1 - moves.r0) * p}deg`,
          filter: `brightness(${interpolate(frame, [0, 3], [1.8, 1], clamp)}) contrast(1.08) saturate(1.05)`,
        }}
      />
    </AbsoluteFill>
  );
};

/* ───────────────────────── 1 · ESTE VIDEO / GUION / CÓDIGO ───────────────────────── */

const ESC = 0.56;
const Nivel: React.FC<{ depth: number }> = ({ depth }) => (
  <AbsoluteFill style={{ backgroundColor: COLORES.fondo, overflow: "hidden" }}>
    <Img
      src={staticFile("images/costo/camara.jpg")}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.55)" }}
    />
    <div
      style={{
        position: "absolute",
        top: 300,
        left: 0,
        right: 0,
        textAlign: "center",
        fontFamily: ARCHIVO,
        fontSize: 170,
        color: COLORES.acento,
        WebkitTextStroke: "18px #000",
        paintOrder: "stroke fill",
      }}
    >
      {solesTxt(TOTAL_SOLES)}
    </div>
    <div style={{ position: "absolute", top: 120, left: 90, fontFamily: MONO, fontWeight: 800, fontSize: 40, color: COLORES.rojo }}>
      ● REC
    </div>
    {depth > 0 ? (
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 1080,
          height: 1920,
          marginLeft: -540,
          marginTop: -960,
          scale: String(ESC),
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: -46,
            borderRadius: 150,
            background: "#0b0b0d",
            boxShadow: "0 0 0 6px #2a2a30, 0 60px 160px rgba(0,0,0,0.9)",
          }}
        />
        <div style={{ position: "absolute", inset: 0, borderRadius: 110, overflow: "hidden" }}>
          <Nivel depth={depth - 1} />
        </div>
        <div
          style={{
            position: "absolute",
            top: 26,
            left: "50%",
            width: 260,
            height: 64,
            marginLeft: -130,
            borderRadius: 40,
            background: "#000",
          }}
        />
      </div>
    ) : null}
  </AbsoluteFill>
);

const LINEAS_GUION = [
  "# Cuánto costó este video",
  "marca: jefferson · pilar: J3",
  "",
  "NARRADOR: Sin cámara, sin micrófono,",
  "  sin editor. Este video costó…",
  "NARRADOR: Este. El que estás viendo.",
  "NARRADOR: La voz es una IA…",
  "NARRADOR: Pero una voz sola no retiene.",
  "  Entonces, subtítulos…",
];

const colorMd = (l: string) =>
  l.startsWith("#") ? COLORES.acento : l.startsWith("NARRADOR") ? "#FF7AB6" : l.includes(":") && !l.startsWith(" ") ? COLORES.azul : "#E8E8E8";

const KW = /\b(import|export|const|return|from|type|interface|let|if|else|for|map|true|false|null)\b/g;
const pintar = (l: string) => {
  const parts: React.ReactNode[] = [];
  const re = /("[^"]*"|'[^']*'|`[^`]*`|\b\d+(?:\.\d+)?\b|<\/?[A-Z][A-Za-z.]*|\b(?:import|export|const|return|from|type|let|if|else|true|false|null)\b|\/\/.*$)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(l))) {
    if (m.index > last) parts.push(<span key={k++}>{l.slice(last, m.index)}</span>);
    const t = m[0];
    const c = t.startsWith("//")
      ? "#6A737D"
      : /^["'`]/.test(t)
        ? "#A5D6A7"
        : /^\d/.test(t)
          ? "#FFB86C"
          : t.startsWith("<")
            ? COLORES.azul
            : "#C792EA";
    parts.push(
      <span key={k++} style={{ color: c }}>
        {t}
      </span>,
    );
    last = m.index + t.length;
  }
  if (last < l.length) parts.push(<span key={k++}>{l.slice(last)}</span>);
  void KW;
  return parts;
};

export const EsteVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useLocal(1);
  const fDoc = L(w(1, 5));
  const fCode = L(w(1, 10));

  if (frame < fDoc) {
    const p = interpolate(frame, [0, fDoc], [0, 1.6], clamp);
    const s = Math.pow(1 / ESC, p);
    return (
      <AbsoluteFill style={{ backgroundColor: COLORES.fondo }}>
        <AbsoluteFill style={{ scale: String(s) }}>
          <Nivel depth={4} />
        </AbsoluteFill>
        <div style={{ position: "absolute", top: 1000, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          {frame > 4 ? (
            <Pill style={{ scale: String(0.8 + 0.2 * spring({ frame: frame - 4, fps, config: { damping: 12 } })) }}>
              ▶ este mismo video
            </Pill>
          ) : null}
        </div>
      </AbsoluteFill>
    );
  }

  if (frame < fCode) {
    const lf = frame - fDoc;
    const chars = Math.floor(lf * 9);
    let rest = chars;
    return (
      <AbsoluteFill style={{ backgroundColor: COLORES.fondo }}>
        <KenBurns src="images/costo/guion.jpg" dur={fCode - fDoc} filter="brightness(0.42) blur(3px)" from={{ s: 1.15, x: 0, y: 0, r: 0 }} to={{ s: 1.3, x: 0, y: -40, r: 1 }} />
        <div style={{ position: "absolute", top: 300, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
          <Pill style={{ scale: String(0.85 + 0.15 * spring({ frame: lf, fps, config: { damping: 12 } })) }}>✍ guion: lo escribió una persona</Pill>
          <Ventana titulo="guiones/cuanto-costo-este-video.md" style={{ translate: `0px ${interpolate(lf, [0, 10], [60, 0], { ...clamp, easing: OUT })}px` }}>
            <div style={{ fontFamily: MONO, fontSize: 31, lineHeight: 1.62, minHeight: 470 }}>
              {LINEAS_GUION.map((l, i) => {
                const vis = l.slice(0, Math.max(0, rest));
                rest -= l.length + 4;
                return (
                  <div key={i} style={{ color: colorMd(l), whiteSpace: "pre", height: 50 }}>
                    {vis}
                    {vis.length > 0 && vis.length < l.length ? <span style={{ background: "white", color: "black" }}> </span> : null}
                  </div>
                );
              })}
            </div>
          </Ventana>
        </div>
      </AbsoluteFill>
    );
  }

  const lf = frame - fCode;
  const scroll = 60 * 39 + lf * 34;
  return (
    <AbsoluteFill style={{ backgroundColor: "#050508" }}>
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% 40%, rgba(100,210,255,0.16), rgba(0,0,0,0) 70%)",
        }}
      />
      <div style={{ position: "absolute", top: 300, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
        <Pill bg={COLORES.azul} style={{ scale: String(0.85 + 0.15 * spring({ frame: lf, fps, config: { damping: 12 } })) }}>
          ⚙ lo demás: código
        </Pill>
        <Ventana titulo="src/costo/Escenas.tsx" style={{ height: 720 }}>
          <div style={{ height: 590, overflow: "hidden", position: "relative" }}>
            <div style={{ translate: `0px ${-scroll}px`, fontFamily: MONO, fontSize: 25, lineHeight: 1.55, color: "#E8E8E8" }}>
              {CODIGO.map((l, i) => (
                <div key={i} style={{ whiteSpace: "pre", height: 39, display: "flex" }}>
                  <span style={{ width: 70, color: "rgba(255,255,255,0.25)", textAlign: "right", marginRight: 22 }}>{i + 1}</span>
                  <span>{pintar(l)}</span>
                </div>
              ))}
            </div>
          </div>
        </Ventana>
        <div style={{ fontFamily: MONO, fontSize: 30, color: "rgba(255,255,255,0.65)" }}>
          {CODIGO.length} líneas · React + Remotion
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ───────────────────────── 2 · LA VOZ ───────────────────────── */

const Onda: React.FC<{ startSec: number; color?: string; bars?: number; height?: number }> = ({
  startSec,
  color = COLORES.acento,
  bars = 48,
  height = 300,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const abs = Math.round(startSec * fps) + frame;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 9, height }}>
      {new Array(bars).fill(0).map((_, k) => {
        const idx = abs - (bars - 1 - k);
        const a = idx >= 0 && idx < VOZ.amp.length ? VOZ.amp[idx] : 0;
        const env = Math.sin((k / (bars - 1)) * Math.PI) * 0.6 + 0.4;
        const h = Math.max(8, a * height * env);
        return (
          <div
            key={k}
            style={{
              width: 11,
              height: h,
              borderRadius: 6,
              background: color,
              boxShadow: `0 0 18px ${color}`,
              opacity: 0.35 + 0.65 * (k / bars),
            }}
          />
        );
      })}
    </div>
  );
};

export const LaVoz: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const L = useLocal(2);
  const fIA = L(w(2, 4));
  const fDos = L(w(2, 5));
  const popIA = usePop(fIA, 10);
  return (
    <AbsoluteFill style={{ backgroundColor: COLORES.fondo }}>
      <KenBurns src="images/costo/microfono.jpg" dur={dur} filter="brightness(0.62) contrast(1.1)" from={{ s: 1.05, x: 0, y: 40, r: 0 }} to={{ s: 1.25, x: -20, y: -30, r: -1.5 }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 35%, rgba(0,0,0,0.25) 70%, rgba(0,0,0,0.75) 100%)" }} />
      <div style={{ position: "absolute", top: 820, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Onda startSec={ESCENA[2]} />
      </div>
      {frame >= fIA ? (
        <div style={{ position: "absolute", top: 640, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <Pill bg="rgba(0,0,0,0.78)" color={COLORES.acento} style={{ border: `2px solid ${COLORES.acento}`, scale: String(0.7 + 0.3 * popIA) }}>
            voz sintética · nadie grabó esto
          </Pill>
        </div>
      ) : null}
      <div style={{ position: "absolute", top: 380, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Partida
          at={fDos}
          label="VOZ IA"
          sub={`ElevenLabs · ${COSTOS.vozTomas} tomas · ${COSTOS.vozCaracteres.toLocaleString("es-PE")} car.`}
          usd={COSTOS.voz}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ───────────────────────── 3 · RETENCIÓN / SUBTÍTULOS ───────────────────────── */

export const Retencion: React.FC = () => {
  const frame = useCurrentFrame();
  const L = useLocal(3);
  const fEntonces = L(w(3, 6));
  const fComo = L(w(3, 12));
  const fEsta = L(w(3, 13));
  const N = 70;
  const val = (x: number) => {
    if (x < 0.55) return 92 - (92 - 26) * Math.pow(x / 0.55, 0.8) + Math.sin(x * 40) * 2.5;
    const q = (x - 0.55) / 0.45;
    return 26 + (86 - 26) * Math.pow(q, 0.6) + Math.sin(x * 35) * 2;
  };
  const head =
    frame < fEntonces
      ? interpolate(frame, [0, fEntonces], [0.02, 0.55], clamp)
      : interpolate(frame, [fEntonces, fComo], [0.55, 1], { ...clamp, easing: OUT });
  const W = 900;
  const H = 560;
  const pts = new Array(N).fill(0).map((_, k) => k / (N - 1)).filter((x) => x <= head);
  const xy = (x: number) => `${x * W},${H - (val(x) / 100) * H}`;
  const red = pts.filter((x) => x <= 0.55).map(xy).join(" ");
  const green = pts.filter((x) => x >= 0.55).map(xy).join(" ");
  const cur = val(head);
  const verde = head > 0.56;
  const pop = usePop(fEsta, 10);

  if (frame >= fComo) {
    const t = w(3, 13);
    return (
      <AbsoluteFill style={{ backgroundColor: COLORES.fondo, alignItems: "center", justifyContent: "center" }}>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 46%, rgba(255,214,10,0.18), rgba(0,0,0,0) 60%)" }} />
        <div
          style={{
            position: "absolute",
            top: 560,
            fontFamily: ARCHIVO,
            fontSize: frame >= fEsta ? 330 : 170,
            color: frame >= fEsta ? COLORES.acento : "white",
            WebkitTextStroke: "26px #000",
            paintOrder: "stroke fill",
            textShadow: "0 0 80px rgba(255,214,10,0.45)",
            scale: frame >= fEsta ? String(0.6 + 0.4 * pop) : "1",
          }}
        >
          {frame >= fEsta ? "ESTA" : "COMO"}
        </div>
        {frame >= fEsta ? (
          <div style={{ position: "absolute", top: 1010, opacity: Math.min(1, pop * 1.5) }}>
            <div
              style={{
                fontFamily: MONO,
                fontSize: 36,
                color: "#E8E8E8",
                background: "rgba(255,255,255,0.06)",
                border: "1.5px solid rgba(255,255,255,0.18)",
                borderRadius: 20,
                padding: "22px 34px",
              }}
            >
              <span style={{ color: COLORES.azul }}>{"{ "}</span>
              <span style={{ color: "#A5D6A7" }}>"text"</span>: <span style={{ color: "#A5D6A7" }}>"esta"</span>,{" "}
              <span style={{ color: "#A5D6A7" }}>"start"</span>: <span style={{ color: "#FFB86C" }}>{t.toFixed(2)}</span>
              <span style={{ color: COLORES.azul }}>{" }"}</span>
            </div>
            <div style={{ fontFamily: MONO, fontSize: 30, color: "rgba(255,255,255,0.6)", textAlign: "center", marginTop: 18 }}>
              entró en el segundo {t.toFixed(2)} · ni uno antes
            </div>
          </div>
        ) : null}
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#07070A" }}>
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "90px 90px",
        }}
      />
      <div style={{ position: "absolute", top: 330, left: 90, fontFamily: MONO, fontWeight: 800, fontSize: 40, letterSpacing: 6, color: "rgba(255,255,255,0.75)" }}>
        RETENCIÓN
      </div>
      <div
        style={{
          position: "absolute",
          top: 300,
          right: 90,
          fontFamily: ARCHIVO,
          fontSize: 110,
          color: verde ? COLORES.verde : COLORES.rojo,
          textShadow: `0 0 40px ${verde ? COLORES.verde : COLORES.rojo}`,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {Math.round(cur)}%
      </div>
      <svg width={W} height={H} style={{ position: "absolute", left: 90, top: 470, overflow: "visible" }}>
        <line x1={0} x2={W} y1={H} y2={H} stroke="rgba(255,255,255,0.25)" strokeWidth={3} />
        <polyline points={red} fill="none" stroke={COLORES.rojo} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 16px ${COLORES.rojo})` }} />
        {green ? (
          <polyline points={green} fill="none" stroke={COLORES.verde} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 16px ${COLORES.verde})` }} />
        ) : null}
        <circle cx={head * W} cy={H - (cur / 100) * H} r={20} fill="white" />
      </svg>
      <div style={{ position: "absolute", top: 1080, left: 90, right: 90, display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 30, color: "rgba(255,255,255,0.55)" }}>
        <span>solo voz</span>
        <span style={{ color: verde ? COLORES.verde : "rgba(255,255,255,0.3)" }}>+ subtítulos palabra x palabra</span>
      </div>
    </AbsoluteFill>
  );
};

/* ───────────────────────── 5 · EL RENDER ───────────────────────── */

export const ElRender: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useLocal(5);
  const fServ = L(w(5, 7));
  const fDoce = L(w(5, 10));
  const intensity = interpolate(frame - fServ, [0, dur - fServ], [4, 12], clamp);
  const shake = useShake(frame >= fServ ? intensity : 0, "r");

  if (frame < fServ) {
    const p = interpolate(frame, [0, fServ], [0, 1], clamp);
    return (
      <AbsoluteFill style={{ backgroundColor: COLORES.fondo, alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 42, letterSpacing: 8, color: "rgba(255,255,255,0.6)", position: "absolute", top: 560 }}>
          LA PLATA
        </div>
        <div
          style={{
            position: "absolute",
            top: 640,
            fontFamily: ARCHIVO,
            fontSize: 220 - 60 * p,
            color: "white",
            opacity: 1 - 0.55 * p,
            WebkitTextStroke: "20px #000",
            paintOrder: "stroke fill",
          }}
        >
          {solesTxt(TOTAL_SOLES)}
        </div>
        <div style={{ position: "absolute", top: 930, opacity: interpolate(frame, [L(w(5, 2)), L(w(5, 2)) + 6], [0, 1], clamp) }}>
          <Pill bg={COLORES.verde}>barato</Pill>
        </div>
      </AbsoluteFill>
    );
  }

  const lf = frame - fServ;
  const flick = 0.55 + 0.45 * Math.abs(Math.sin(lf * 0.9) * Math.sin(lf * 0.37));
  const secs = interpolate(frame, [fServ, fDoce + 8], [0, COSTOS.renderSeg], { ...clamp, easing: OUT });
  const mm = Math.floor(secs / 60);
  const ss = Math.floor(secs % 60);
  const logN = Math.min(COSTOS.renderLog.length, 1 + Math.floor(lf / 5));
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <AbsoluteFill style={{ translate: `${shake.x}px ${shake.y}px`, rotate: `${shake.r}deg` }}>
        <KenBurns src="images/costo/servidor.jpg" dur={dur - fServ} filter={`brightness(${0.5 + 0.35 * flick}) saturate(1.2)`} from={{ s: 1.1, x: 0, y: 0, r: 0 }} to={{ s: 1.32, x: 0, y: 30, r: 2 }} />
        <AbsoluteFill style={{ backgroundColor: COLORES.rojo, opacity: 0.12 * flick, mixBlendMode: "screen" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0.8) 100%)" }} />
      <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 40, letterSpacing: 8, color: COLORES.rojo }}>● RENDERIZANDO</div>
        <div
          style={{
            fontFamily: ARCHIVO,
            fontSize: 230,
            lineHeight: 1.05,
            color: "white",
            WebkitTextStroke: "20px #000",
            paintOrder: "stroke fill",
            textShadow: `0 0 70px rgba(255,59,48,0.7)`,
            fontVariantNumeric: "tabular-nums",
            scale: String(1 + 0.12 * Math.max(0, 1 - spring({ frame: frame - fDoce, fps, config: { damping: 9 } }))),
          }}
        >
          {String(mm).padStart(2, "0")}:{String(ss).padStart(2, "0")}
        </div>
        <div style={{ fontFamily: MONO, fontSize: 32, color: "rgba(255,255,255,0.7)" }}>minutos · 4 núcleos al 100%</div>
      </div>
      <div style={{ position: "absolute", top: 860, left: 70, right: 70 }}>
        <div style={{ display: "flex", gap: 14, marginBottom: 22 }}>
          {[0, 1, 2, 3].map((c) => (
            <div key={c} style={{ flex: 1, height: 26, borderRadius: 8, background: "rgba(255,255,255,0.12)", overflow: "hidden" }}>
              <div style={{ width: `${Math.min(100, 70 + lf * 3 + c * 4)}%`, height: "100%", background: COLORES.rojo, boxShadow: `0 0 18px ${COLORES.rojo}` }} />
            </div>
          ))}
        </div>
        <div
          style={{
            fontFamily: MONO,
            fontSize: 27,
            lineHeight: 1.5,
            color: "#C8FFC8",
            background: "rgba(0,0,0,0.72)",
            border: "1.5px solid rgba(255,255,255,0.15)",
            borderRadius: 18,
            padding: "20px 26px",
            height: 300,
            overflow: "hidden",
          }}
        >
          {COSTOS.renderLog.slice(0, logN).map((l, i) => (
            <div key={i} style={{ whiteSpace: "pre", overflow: "hidden", textOverflow: "ellipsis" }}>
              {l}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ───────────────────────── 6 · TICKET TOTAL ───────────────────────── */

const Renglon: React.FC<{ izq: string; der: string; at: number; bold?: boolean; size?: number; color?: string }> = ({
  izq,
  der,
  at,
  bold,
  size = 32,
  color,
}) => {
  const frame = useCurrentFrame();
  if (frame < at) return <div style={{ height: size * 1.55 }} />;
  const o = interpolate(frame, [at, at + 3], [0, 1], clamp);
  return (
    <div style={{ display: "flex", alignItems: "baseline", fontSize: size, fontWeight: bold ? 800 : 500, lineHeight: 1.55, opacity: o, color }}>
      <span style={{ whiteSpace: "nowrap" }}>{izq}</span>
      <span style={{ flex: 1, borderBottom: "3px dotted rgba(20,20,20,0.35)", margin: "0 12px", translate: "0 -8px" }} />
      <span style={{ whiteSpace: "nowrap" }}>{der}</span>
    </div>
  );
};

const Sello: React.FC<{ at: number; texto: string; color: string; rot?: number; style?: React.CSSProperties }> = ({
  at,
  texto,
  color,
  rot = -12,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const s = spring({ frame: frame - at, fps, config: { damping: 14, stiffness: 400, mass: 0.6 } });
  return (
    <div
      style={{
        position: "absolute",
        border: `9px solid ${color}`,
        color,
        borderRadius: 18,
        padding: "8px 26px",
        fontFamily: ARCHIVO,
        fontSize: 64,
        letterSpacing: 3,
        rotate: `${rot}deg`,
        scale: String(2.2 - 1.2 * s),
        opacity: Math.min(1, s * 2) * 0.92,
        mixBlendMode: "multiply",
        ...style,
      }}
    >
      {texto}
    </div>
  );
};

export const Total: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const L = useLocal(6);
  const fTot = L(w(6, 1));
  const fGuion = L(w(6, 4));
  const fHumano = L(w(6, 12));
  const rise = interpolate(frame, [0, 12], [700, 0], { ...clamp, easing: OUT });
  const zoom = interpolate(frame, [0, dur], [1, 1.06], clamp);
  const st = 2;
  const items: [string, string][] = [
    [`Voz IA · ${COSTOS.vozTomas} tomas`, `US$ ${COSTOS.voz.toFixed(3)}`],
    [`Imágenes IA × ${COSTOS.imagenesN}`, `US$ ${COSTOS.imagenes.toFixed(3)}`],
    [`Música · ${COSTOS.musicaSeg} s`, `US$ ${COSTOS.musica.toFixed(3)}`],
    [`Efectos × ${COSTOS.sfxN}`, `US$ ${COSTOS.sfx.toFixed(3)}`],
    [`Render · ${COSTOS.renderMin} min`, "US$ 0.000"],
    ["Claude Code (plan)", "ya pagado*"],
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: "#0A0806" }}>
      <KenBurns src="images/costo/guion.jpg" dur={dur} filter="brightness(0.3) blur(14px)" from={{ s: 1.2, x: 0, y: 0, r: 0 }} to={{ s: 1.3, x: 0, y: 0, r: 0 }} />
      <AbsoluteFill style={{ scale: String(zoom) }}>
        <div
          style={{
            position: "absolute",
            left: 120,
            width: 840,
            top: 270,
            background: COLORES.papel,
            color: COLORES.tinta,
            fontFamily: MONO,
            padding: "40px 48px 52px",
            translate: `0px ${rise}px`,
            rotate: "-1.2deg",
            boxShadow: "0 50px 140px rgba(0,0,0,0.85)",
            clipPath:
              "polygon(0 0,100% 0,100% calc(100% - 18px),97.5% 100%,95% calc(100% - 18px),92.5% 100%,90% calc(100% - 18px),87.5% 100%,85% calc(100% - 18px),82.5% 100%,80% calc(100% - 18px),77.5% 100%,75% calc(100% - 18px),72.5% 100%,70% calc(100% - 18px),67.5% 100%,65% calc(100% - 18px),62.5% 100%,60% calc(100% - 18px),57.5% 100%,55% calc(100% - 18px),52.5% 100%,50% calc(100% - 18px),47.5% 100%,45% calc(100% - 18px),42.5% 100%,40% calc(100% - 18px),37.5% 100%,35% calc(100% - 18px),32.5% 100%,30% calc(100% - 18px),27.5% 100%,25% calc(100% - 18px),22.5% 100%,20% calc(100% - 18px),17.5% 100%,15% calc(100% - 18px),12.5% 100%,10% calc(100% - 18px),7.5% 100%,5% calc(100% - 18px),2.5% 100%,0 calc(100% - 18px))",
          }}
        >
          <div style={{ textAlign: "center", fontWeight: 800, fontSize: 40, letterSpacing: 5 }}>TICKET · ESTE VIDEO</div>
          <div style={{ textAlign: "center", fontSize: 25, opacity: 0.65, marginTop: 6 }}>
            hecho con Remotion + fal · 12/12/2026
          </div>
          <div style={{ borderTop: "4px dashed rgba(20,20,20,0.35)", margin: "22px 0 14px" }} />
          {items.map(([a, b], k) => (
            <Renglon key={a} izq={a} der={b} at={st + k * 2} />
          ))}
          <div style={{ borderTop: "4px dashed rgba(20,20,20,0.35)", margin: "14px 0 10px" }} />
          <Renglon izq="TOTAL" der={`US$ ${TOTAL_USD.toFixed(3)}`} at={st + 13} bold size={34} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 6, opacity: frame >= fTot ? 1 : 0 }}>
            <span style={{ fontWeight: 800, fontSize: 44 }}>EN SOLES</span>
            <span style={{ fontFamily: ARCHIVO, fontSize: 104, lineHeight: 1 }}>{solesTxt(TOTAL_SOLES)}</span>
          </div>
          <div style={{ borderTop: "4px dashed rgba(20,20,20,0.35)", margin: "18px 0 10px" }} />
          <Renglon izq="Guion" der="no se automatiza" at={fGuion} bold size={34} color="#B3261E" />
          <div style={{ fontSize: 22, opacity: 0.6, marginTop: 10 }}>* suscripción mensual, no se cobra por video · TC S/ {COSTOS.tc}</div>
          <Sello at={fHumano} texto="HECHO POR HUMANO" color="#C62828" rot={-7} style={{ right: 26, bottom: 6, fontSize: 50 }} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ───────────────────────── 7 · PUERTA DE CALIDAD ───────────────────────── */

export const Puerta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useLocal(7);
  const fFin = L(we(7, 7));
  const fUmbral = L(w(7, 8));
  const fEste = L(w(7, 14));
  const fDieci = L(w(7, 16));
  const total = PUERTA.reduce((a, g) => a + g.nota, 0);
  const shown = Math.round(interpolate(frame, [fEste, fDieci + 4], [0, total], { ...clamp, easing: OUT }));
  const popTotal = spring({ frame: frame - fDieci, fps, config: { damping: 9 } });
  return (
    <AbsoluteFill style={{ backgroundColor: "#06070A" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 40% at 50% 30%, rgba(48,209,88,0.12), rgba(0,0,0,0) 70%)" }} />
      <div style={{ position: "absolute", top: 280, left: 90, right: 90 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 40, letterSpacing: 5, color: "white" }}>PUERTA DE CALIDAD</div>
          <div style={{ fontFamily: MONO, fontSize: 30, color: "rgba(255,255,255,0.55)" }}>10 criterios × 2</div>
        </div>
        <div style={{ marginTop: 26 }}>
          {PUERTA.map((g, k) => {
            const at = Math.round((k / PUERTA.length) * fFin);
            const o = interpolate(frame, [at, at + 5], [0, 1], clamp);
            return (
              <div
                key={g.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  height: 58,
                  opacity: o,
                  translate: `${(1 - o) * 60}px 0px`,
                  borderBottom: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <span style={{ width: 100, fontFamily: MONO, fontWeight: 800, fontSize: 30, color: "rgba(255,255,255,0.45)" }}>{g.id}</span>
                <span style={{ flex: 1, fontFamily: INTER, fontWeight: 700, fontSize: 36, color: "white" }}>{g.nombre}</span>
                {[0, 1].map((p) => (
                  <div
                    key={p}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 12,
                      marginLeft: 14,
                      background: p < g.nota ? COLORES.verde : "rgba(255,255,255,0.12)",
                      boxShadow: p < g.nota ? `0 0 16px ${COLORES.verde}` : undefined,
                      scale: String(interpolate(frame, [at + 3 + p * 2, at + 7 + p * 2], [0.3, 1], clamp)),
                    }}
                  />
                ))}
              </div>
            );
          })}
        </div>
        {/* Barra con umbral 15 */}
        <div style={{ marginTop: 34, position: "relative", height: 46, borderRadius: 23, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: `${(shown / 20) * 100}%`,
              background: shown >= 15 ? COLORES.verde : COLORES.rojo,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: "75%",
              background: "repeating-linear-gradient(45deg, rgba(255,59,48,0.35) 0 14px, rgba(255,59,48,0.12) 14px 28px)",
              opacity: interpolate(frame, [fUmbral, fUmbral + 6], [0, 1], clamp) * (shown >= 15 ? 0.25 : 1),
            }}
          />
          <div style={{ position: "absolute", left: "75%", top: -6, bottom: -6, width: 6, background: "white", opacity: interpolate(frame, [fUmbral, fUmbral + 4], [0, 1], clamp) }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, fontFamily: MONO, fontSize: 28 }}>
          <span style={{ color: COLORES.rojo, opacity: interpolate(frame, [fUmbral, fUmbral + 6], [0, 1], clamp) }}>{"< 15 · NO SE PRODUCE"}</span>
          <span style={{ color: "rgba(255,255,255,0.5)" }}>15</span>
        </div>
      </div>
      {frame >= fEste ? (
        <div
          style={{
            position: "absolute",
            top: 1085,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: ARCHIVO,
            fontSize: 130,
            color: shown >= 15 ? COLORES.verde : "white",
            WebkitTextStroke: "16px #000",
            paintOrder: "stroke fill",
            textShadow: shown >= 15 ? `0 0 60px rgba(48,209,88,0.6)` : undefined,
            scale: frame >= fDieci ? String(0.8 + 0.2 * popTotal) : "1",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {shown}/20
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/* ───────────────────────── 8 · CALLBACK ───────────────────────── */

export const Callback: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = useLocal(8);
  const fCon = L(w(8, 6));
  const tiras: [string, string, number, number][] = [
    ["images/costo/camara.jpg", "CÁMARA", L(w(8, 0)), L(w(8, 1))],
    ["images/costo/microfono.jpg", "MICRO", L(w(8, 2)), L(w(8, 3))],
    ["images/costo/editor.jpg", "EDITOR", L(w(8, 4)), L(w(8, 5))],
  ];
  if (frame < fCon) {
    return (
      <AbsoluteFill style={{ backgroundColor: COLORES.fondo, flexDirection: "row" }}>
        {tiras.map(([src, label, at, tach], k) => {
          const p = interpolate(frame, [k * 2, k * 2 + 9], [0, 1], { ...clamp, easing: OUT });
          const hit = interpolate(frame, [at, at + 6], [1, 0], clamp);
          return (
            <div key={src} style={{ position: "relative", width: 360, height: 1920, overflow: "hidden", opacity: p, translate: `0px ${(1 - p) * (k % 2 ? -200 : 200)}px`, scale: String(1 + 0.04 * hit * (frame >= at ? 1 : 0)) }}>
              <Img
                src={staticFile(src)}
                style={{
                  position: "absolute",
                  height: "100%",
                  left: "50%",
                  translate: "-50% 0",
                  objectFit: "cover",
                  scale: String(1.15 + 0.08 * p),
                  filter: frame >= tach ? "grayscale(1) brightness(0.45)" : "brightness(0.8)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 900,
                  left: 0,
                  right: 0,
                  textAlign: "center",
                  fontFamily: ARCHIVO,
                  fontSize: 64,
                  color: "white",
                  WebkitTextStroke: "10px #000",
                  paintOrder: "stroke fill",
                }}
              >
                {label}
                <Tachado at={tach} width={300} grosor={12} rot={-12} />
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
    );
  }
  const lf = frame - fCon;
  const pop = spring({ frame: lf, fps, config: { damping: 11 } });
  return (
    <AbsoluteFill style={{ backgroundColor: COLORES.fondo }}>
      <KenBurns src="images/costo/guion.jpg" dur={dur - fCon} filter="brightness(0.85) contrast(1.05)" from={{ s: 1.35, x: 0, y: 0, r: -2 }} to={{ s: 1.08, x: 0, y: 0, r: 0 }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 60% at 50% 55%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.7) 100%)" }} />
      <div style={{ position: "absolute", top: 760, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", scale: String(0.6 + 0.4 * pop) }}>
        <div
          style={{
            fontFamily: ARCHIVO,
            fontSize: 150,
            whiteSpace: "nowrap",
            color: "white",
            WebkitTextStroke: "18px #000",
            paintOrder: "stroke fill",
            textShadow: "0 0 70px rgba(255,214,10,0.5)",
          }}
        >
          CON GUION
        </div>
        <div
          style={{
            marginTop: 10,
            width: 150,
            height: 150,
            borderRadius: 75,
            background: COLORES.verde,
            color: "#03210C",
            fontSize: 110,
            fontWeight: 900,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 0 60px ${COLORES.verde}`,
            fontFamily: INTER,
          }}
        >
          ✓
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ───────────────────────── 9 · CTA ───────────────────────── */

export const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const i = 9;
  const ws = VOZ.words.filter((p) => p.line === i);
  const t = frame / fps + ESCENA[i];
  const typed = ws.filter((p) => t >= p.start).map((p) => p.text);
  const pregunta = typed.slice(0, 8).join(" ");
  const resp = typed.slice(8).join(" ");
  const L = useLocal(9);
  const fCuenta = L(w(9, 3));
  const pop = spring({ frame: frame - fCuenta, fps, config: { damping: 10 } });
  const cursor = Math.floor(frame / 8) % 2 === 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#07070A" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 40% at 50% 35%, rgba(255,214,10,0.14), rgba(0,0,0,0) 70%)" }} />
      {frame >= fCuenta ? (
        <div
          style={{
            position: "absolute",
            top: 330,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: ARCHIVO,
            fontSize: 168,
            color: COLORES.acento,
            WebkitTextStroke: "18px #000",
            paintOrder: "stroke fill",
            scale: String(0.6 + 0.4 * pop),
          }}
        >
          ¿CUENTA?
        </div>
      ) : null}
      <div style={{ position: "absolute", top: 720, left: 80, right: 80 }}>
        <div
          style={{
            background: "rgba(255,255,255,0.07)",
            border: "1.5px solid rgba(255,255,255,0.18)",
            borderRadius: 34,
            padding: "36px 40px",
            boxShadow: "0 30px 90px rgba(0,0,0,0.6)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 22, marginBottom: 22 }}>
            <div style={{ width: 76, height: 76, borderRadius: 38, background: "linear-gradient(135deg,#FFD60A,#FF9F0A)" }} />
            <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 34, color: "rgba(255,255,255,0.85)" }}>Pregunta del video</div>
          </div>
          <div style={{ fontFamily: INTER, fontWeight: 900, fontSize: 66, lineHeight: 1.15, color: "white", minHeight: 230 }}>
            {pregunta}
            {!resp && cursor ? <span style={{ color: COLORES.acento }}>|</span> : null}
          </div>
          <div style={{ marginTop: 30, display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: 26 }}>
            <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 40, color: COLORES.acento }}>
              {resp}
              {resp && cursor ? "|" : ""}
            </div>
            <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, color: "#111", background: COLORES.acento, borderRadius: 999, padding: "12px 28px" }}>
              COMENTAR
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
