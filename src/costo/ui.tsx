import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/fonts";
import { COLORES } from "./data";

// Fuentes locales (SIL OFL, ver public/fonts/OFL-*.txt): el render no depende de internet.
export const ARCHIVO = "Archivo Black";
export const MONO = "JetBrains Mono";
export const INTER = "Inter";
loadFont({ family: ARCHIVO, url: staticFile("fonts/ArchivoBlack-400.woff2"), weight: "400" });
loadFont({ family: MONO, url: staticFile("fonts/JetBrainsMono-var.woff2"), weight: "100 800" });
loadFont({ family: INTER, url: staticFile("fonts/Inter-var.woff2"), weight: "100 900" });

export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const INOUT = Easing.bezier(0.65, 0, 0.35, 1);

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Imagen con movimiento de cámara (Ken Burns / push-in / paneo / rotación). */
export const KenBurns: React.FC<{
  src: string;
  dur: number; // frames
  from?: { s: number; x: number; y: number; r: number };
  to?: { s: number; x: number; y: number; r: number };
  style?: React.CSSProperties;
  filter?: string;
}> = ({ src, dur, from = { s: 1.08, x: 0, y: 0, r: 0 }, to = { s: 1.22, x: 0, y: -20, r: 0 }, style, filter }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, dur], [0, 1], { ...clamp, easing: Easing.bezier(0.33, 0, 0.2, 1) });
  return (
    <AbsoluteFill style={{ overflow: "hidden", ...style }}>
      <Img
        src={staticFile(src)}
        style={{
          position: "absolute",
          width: "112%",
          height: "112%",
          left: "-6%",
          top: "-6%",
          objectFit: "cover",
          scale: String(from.s + (to.s - from.s) * p),
          translate: `${from.x + (to.x - from.x) * p}px ${from.y + (to.y - from.y) * p}px`,
          rotate: `${from.r + (to.r - from.r) * p}deg`,
          filter,
        }}
      />
    </AbsoluteFill>
  );
};

/** Grano de película animado + viñeta + degradados para legibilidad. */
export const Acabado: React.FC = () => {
  const frame = useCurrentFrame();
  const ox = Math.floor(random(`gx${frame}`) * 500);
  const oy = Math.floor(random(`gy${frame}`) * 500);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 85% 70% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)",
        }}
      />
      <Img
        src={staticFile("images/costo/grano.jpg")}
        style={{
          position: "absolute",
          left: -ox * 0.6,
          top: -oy * 0.7,
          width: 1400,
          height: 2300,
          opacity: 0.09,
          mixBlendMode: "overlay",
        }}
      />
    </AbsoluteFill>
  );
};

/** Entrada de escena: zoom-blur corto + destello. */
export const Entrada: React.FC<{ children: React.ReactNode; fuerza?: number }> = ({ children, fuerza = 1 }) => {
  const frame = useCurrentFrame();
  const blur = interpolate(frame, [0, 7], [14 * fuerza, 0], clamp);
  const s = interpolate(frame, [0, 9], [1 + 0.09 * fuerza, 1], { ...clamp, easing: OUT });
  const flash = interpolate(frame, [0, 4], [0.35 * fuerza, 0], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ scale: String(s), filter: blur > 0.2 ? `blur(${blur}px)` : undefined }}>
        {children}
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "white", opacity: flash, mixBlendMode: "screen" }} />
    </AbsoluteFill>
  );
};

/** Sacudida de cámara determinista. */
export const useShake = (amount: number, seed = "s") => {
  const frame = useCurrentFrame();
  return {
    x: (random(`${seed}x${frame}`) - 0.5) * 2 * amount,
    y: (random(`${seed}y${frame}`) - 0.5) * 2 * amount,
    r: (random(`${seed}r${frame}`) - 0.5) * amount * 0.08,
  };
};

/** Pop con spring desde un cuadro dado. */
export const usePop = (atFrame: number, damping = 12) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - atFrame, fps, config: { damping, stiffness: 180, mass: 0.7 } });
};

/** Etiqueta tipo "pill". */
export const Pill: React.FC<{ children: React.ReactNode; color?: string; bg?: string; style?: React.CSSProperties }> = ({
  children,
  color = COLORES.tinta,
  bg = COLORES.acento,
  style,
}) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 14,
      padding: "12px 26px",
      borderRadius: 999,
      background: bg,
      color,
      fontFamily: MONO,
      fontWeight: 800,
      fontSize: 34,
      letterSpacing: 2,
      textTransform: "uppercase",
      ...style,
    }}
  >
    {children}
  </div>
);

/** Ventana de editor de código (estilo IDE oscuro, genérico). */
export const Ventana: React.FC<{
  titulo: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ titulo, children, style }) => (
  <div
    style={{
      width: 940,
      borderRadius: 28,
      overflow: "hidden",
      background: "rgba(14,14,18,0.94)",
      border: "1.5px solid rgba(255,255,255,0.12)",
      boxShadow: "0 40px 120px rgba(0,0,0,0.7), 0 0 0 1px rgba(0,0,0,0.6)",
      ...style,
    }}
  >
    <div
      style={{
        height: 76,
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "0 28px",
        background: "rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
        <div key={c} style={{ width: 22, height: 22, borderRadius: 11, background: c }} />
      ))}
      <div style={{ marginLeft: 18, fontFamily: MONO, fontSize: 26, color: "rgba(255,255,255,0.6)" }}>{titulo}</div>
    </div>
    <div style={{ padding: "26px 34px" }}>{children}</div>
  </div>
);

/** Número que sube rodando hasta `value`. */
export const Contador: React.FC<{
  value: number;
  start: number; // frame
  dur?: number;
  decimals?: number;
  prefix?: string;
  style?: React.CSSProperties;
}> = ({ value, start, dur = 18, decimals = 2, prefix = "", style }) => {
  const frame = useCurrentFrame();
  const v = interpolate(frame, [start, start + dur], [0, value], { ...clamp, easing: OUT });
  return (
    <span style={{ fontVariantNumeric: "tabular-nums", ...style }}>
      {prefix}
      {v.toFixed(decimals)}
    </span>
  );
};

/** Tarjeta de partida del ticket (aparece y su precio rueda). */
export const Partida: React.FC<{
  at: number; // frame local
  label: string;
  sub: string;
  usd: number;
  style?: React.CSSProperties;
  decimals?: number;
}> = ({ at, label, sub, usd, style, decimals = 3 }) => {
  const frame = useCurrentFrame();
  const pop = usePop(at, 14);
  if (frame < at) return null;
  return (
    <div
      style={{
        width: 900,
        padding: "26px 34px",
        borderRadius: 26,
        background: "rgba(10,10,12,0.82)",
        border: "1.5px solid rgba(255,214,10,0.45)",
        boxShadow: "0 30px 80px rgba(0,0,0,0.55), inset 0 0 40px rgba(255,214,10,0.06)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        scale: String(0.86 + 0.14 * pop),
        opacity: Math.min(1, pop * 1.6),
        translate: `0px ${(1 - pop) * 40}px`,
        ...style,
      }}
    >
      <div>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 40, color: "white", letterSpacing: 1 }}>{label}</div>
        <div style={{ fontFamily: MONO, fontSize: 27, color: "rgba(255,255,255,0.6)", marginTop: 6 }}>{sub}</div>
      </div>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 54, color: COLORES.acento }}>
        <Contador value={usd} start={at + 3} decimals={decimals} prefix="US$ " />
      </div>
    </div>
  );
};

/** Línea roja que se dibuja tachando. */
export const Tachado: React.FC<{ at: number; width: number; color?: string; grosor?: number; rot?: number }> = ({
  at,
  width,
  color = COLORES.rojo,
  grosor = 16,
  rot = -8,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 6], [0, 1], { ...clamp, easing: OUT });
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: width * p,
        height: grosor,
        marginLeft: -width / 2,
        marginTop: -grosor / 2,
        background: color,
        borderRadius: grosor,
        rotate: `${rot}deg`,
        transformOrigin: "left center",
        boxShadow: `0 0 30px ${color}`,
      }}
    />
  );
};
