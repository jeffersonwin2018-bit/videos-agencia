import React, { createContext, useContext } from "react";
import {
  Easing,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { staticFile } from "remotion";
import { loadFont as loadArchivo } from "@remotion/google-fonts/ArchivoBlack";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

export const { fontFamily: TITLE_FONT } = loadArchivo();
export const { fontFamily: BODY_FONT } = loadInter("normal", {
  weights: ["600", "800"],
  subsets: ["latin"],
});

export const C = {
  yellow: "#FFD21F",
  red: "#FF3B3B",
  green: "#2ECC71",
  blue: "#38BDF8",
  amber: "#FFA43A",
  ink: "rgba(8,10,20,0.78)",
  white: "#FFFFFF",
};

/** Start (seconds) of the scene that contains the current component. */
export const SceneStart = createContext<number>(0);

export const useLocalSeconds = (at: number) => {
  const start = useContext(SceneStart);
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  return { t: frame / fps - (at - start), fps, frame, startFrame: Math.round((at - start) * fps) };
};

type SfxKind = "pop" | "hit" | "whoosh";
const SFX_VOL: Record<SfxKind, number> = { pop: 0.28, hit: 0.5, whoosh: 0.22 };

export const Sfx: React.FC<{ at: number; kind: SfxKind }> = ({ at, kind }) => {
  const { startFrame } = useLocalSeconds(at);
  return (
    <Sequence from={Math.max(0, startFrame)} layout="none">
      <Audio src={staticFile(`sfx/${kind}.wav`)} volume={SFX_VOL[kind]} />
    </Sequence>
  );
};

type PopProps = {
  at: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  from?: "scale" | "up" | "left" | "right";
  sfx?: SfxKind | null;
  rotate?: number;
};

/** Pops an element in at an absolute time (seconds in the voice track). */
export const Pop: React.FC<PopProps> = ({ at, children, style, from = "up", sfx = "pop", rotate = 0 }) => {
  const { t, fps } = useLocalSeconds(at);
  const p = spring({ frame: t * fps, fps, config: { damping: 14, stiffness: 180, mass: 0.7 } });
  const visible = t >= 0;
  const slide = (1 - p) * 70;
  const translate =
    from === "up" ? `0px ${slide}px` : from === "left" ? `${-slide * 2}px 0px` : from === "right" ? `${slide * 2}px 0px` : "0px 0px";
  return (
    <>
      {sfx && visible ? <Sfx at={at} kind={sfx} /> : null}
      <div
        style={{
          position: "absolute",
          opacity: visible ? Math.min(1, p * 1.4) : 0,
          translate,
          scale: from === "scale" ? String(0.4 + 0.6 * p) : "1",
          rotate: `${rotate}deg`,
          ...style,
        }}
      >
        {children}
      </div>
    </>
  );
};

export const Chip: React.FC<{ children: React.ReactNode; color?: string; bg?: string; size?: number }> = ({
  children,
  color = "#0B0D17",
  bg = C.yellow,
  size = 44,
}) => (
  <div
    style={{
      display: "inline-block",
      background: bg,
      color,
      fontFamily: TITLE_FONT,
      fontSize: size,
      letterSpacing: 1,
      padding: "14px 30px",
      borderRadius: 18,
      textTransform: "uppercase",
      boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
      whiteSpace: "nowrap",
    }}
  >
    {children}
  </div>
);

export const Panel: React.FC<{ children: React.ReactNode; accent?: string; style?: React.CSSProperties }> = ({
  children,
  accent = C.yellow,
  style,
}) => (
  <div
    style={{
      background: C.ink,
      borderRadius: 28,
      borderLeft: `12px solid ${accent}`,
      padding: "22px 34px",
      color: C.white,
      fontFamily: BODY_FONT,
      fontWeight: 800,
      boxShadow: "0 18px 50px rgba(0,0,0,0.55)",
      ...style,
    }}
  >
    {children}
  </div>
);

export const Icon: React.FC<{ kind: "check" | "cross" | "warn"; size?: number }> = ({ kind, size = 54 }) => {
  const color = kind === "check" ? C.green : kind === "cross" ? C.red : C.amber;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" style={{ flex: "none" }}>
      <circle cx="24" cy="24" r="22" fill={color} />
      {kind === "check" && (
        <path d="M13 25 L21 33 L36 15" stroke="#0B0D17" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {kind === "cross" && (
        <path d="M15 15 L33 33 M33 15 L15 33" stroke="#0B0D17" strokeWidth="6" fill="none" strokeLinecap="round" />
      )}
      {kind === "warn" && (
        <>
          <path d="M24 11 V27" stroke="#0B0D17" strokeWidth="6" strokeLinecap="round" />
          <circle cx="24" cy="35" r="3.6" fill="#0B0D17" />
        </>
      )}
    </svg>
  );
};

export const Row: React.FC<{
  at: number;
  top: number;
  kind: "check" | "cross" | "warn";
  children: React.ReactNode;
  accent?: string;
  size?: number;
  width?: number;
  sfx?: SfxKind | null;
}> = ({ at, top, kind, children, accent, size = 44, width = 920, sfx = "pop" }) => (
  <Pop at={at} from="left" sfx={sfx} style={{ left: 80, top, width }}>
    <Panel accent={accent ?? (kind === "check" ? C.green : kind === "cross" ? C.red : C.amber)}>
      <div style={{ display: "flex", alignItems: "center", gap: 22, fontSize: size, lineHeight: 1.12 }}>
        <Icon kind={kind} />
        <div>{children}</div>
      </div>
    </Panel>
  </Pop>
);

/** Rubber-stamp style label. */
export const Stamp: React.FC<{
  at: number;
  text: string;
  color?: string;
  top: number;
  rotate?: number;
  size?: number;
}> = ({ at, text, color = C.red, top, rotate = -8, size = 92 }) => {
  const { t, fps } = useLocalSeconds(at);
  const p = spring({ frame: t * fps, fps, config: { damping: 9, stiffness: 260, mass: 0.6 } });
  const visible = t >= 0;
  return (
    <>
      {visible ? <Sfx at={at} kind="hit" /> : null}
      <div
        style={{
          position: "absolute",
          left: 0,
          width: 1080,
          top,
          display: "flex",
          justifyContent: "center",
          opacity: visible ? 1 : 0,
          scale: String(visible ? 2.4 - 1.4 * p : 2.4),
          rotate: `${rotate}deg`,
        }}
      >
        <div
          style={{
            fontFamily: TITLE_FONT,
            fontSize: size,
            color,
            border: `10px solid ${color}`,
            borderRadius: 20,
            padding: "6px 34px",
            background: "rgba(0,0,0,0.55)",
            letterSpacing: 3,
            textTransform: "uppercase",
            textAlign: "center",
            lineHeight: 1.05,
          }}
        >
          {text}
        </div>
      </div>
    </>
  );
};

export const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

/** Number that counts from `from` to `to` between two absolute times. */
export const Counter: React.FC<{
  from: number;
  to: number;
  at: number;
  until: number;
  prefix?: string;
  suffix?: string;
  style?: React.CSSProperties;
}> = ({ from, to, at, until, prefix = "", suffix = "", style }) => {
  const { t } = useLocalSeconds(at);
  const v = interpolate(t, [0, until - at], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <span style={style}>
      {prefix}
      {fmt(v)}
      {suffix}
    </span>
  );
};
