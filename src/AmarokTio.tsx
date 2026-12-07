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
import { AUDIO_SECONDS, words } from "./amarokWords";
import { BODY_FONT, C, SceneStart, Sfx, TITLE_FONT } from "./ui";
import * as O from "./overlays";

export const FPS = 30;
export const TAIL_SECONDS = 1.0;
export const DURATION_FRAMES = Math.ceil((AUDIO_SECONDS + TAIL_SECONDS) * FPS);
const OVERLAP = 10; // frames the previous scene stays under the incoming one

type Motion = "pushIn" | "pullOut" | "panL" | "panR" | "tiltUp" | "rotL";
type Enter = "fade" | "slideUp" | "zoom" | "whip" | "flash";

type SceneDef = {
  id: string;
  start: number;
  end: number;
  img: string;
  motion: Motion;
  enter: Enter;
  Overlay: React.FC;
  punches?: number[];
  dim?: number; // 0..1 black overlay
  blur?: number; // px
  flip?: boolean;
  tint?: string;
};

const SCENES: SceneDef[] = [
  { id: "Gancho", start: 0, end: 6.6, img: "images/gen_00.jpg", motion: "pushIn", enter: "fade", Overlay: O.O0, punches: [2.1, 4.9] },
  { id: "Precio hoy", start: 6.6, end: 12.0, img: "images/gen_00.jpg", motion: "pullOut", enter: "flash", Overlay: O.O1, dim: 0.55, blur: 18, punches: [7.3, 9.2] },
  { id: "Historia", start: 12.0, end: 19.4, img: "images/gen_01.jpg", motion: "panL", enter: "whip", Overlay: O.O2, punches: [12.0, 16.0] },
  { id: "Motor", start: 19.4, end: 23.7, img: "images/gen_02.jpg", motion: "pushIn", enter: "zoom", Overlay: O.O3, dim: 0.25, punches: [21.6] },
  { id: "Arequipa", start: 23.7, end: 29.0, img: "images/gen_03.jpg", motion: "pullOut", enter: "slideUp", Overlay: O.O4, punches: [25.7] },
  { id: "Extras", start: 29.0, end: 37.0, img: "images/gen_03.jpg", motion: "panR", enter: "fade", Overlay: O.O5, dim: 0.6, blur: 16 },
  { id: "Sahara", start: 37.0, end: 39.4, img: "images/gen_04.jpg", motion: "pullOut", enter: "whip", Overlay: O.O6, punches: [37.0] },
  { id: "Avenida", start: 39.4, end: 41.0, img: "images/gen_05.jpg", motion: "pushIn", enter: "flash", Overlay: O.O7 },
  { id: "Lo malo", start: 41.0, end: 48.5, img: "images/gen_06.jpg", motion: "pushIn", enter: "slideUp", Overlay: O.O8, dim: 0.3, punches: [41.7, 45.1] },
  { id: "Kilometraje", start: 48.5, end: 53.4, img: "images/gen_07.jpg", motion: "pushIn", enter: "zoom", Overlay: O.O9, punches: [49.7] },
  { id: "Papeles", start: 53.4, end: 64.2, img: "images/gen_08.jpg", motion: "tiltUp", enter: "whip", Overlay: O.O10, dim: 0.45, punches: [56.4, 63.0] },
  { id: "Escáner", start: 64.2, end: 69.2, img: "images/gen_09.jpg", motion: "panL", enter: "flash", Overlay: O.O12, dim: 0.3 },
  { id: "Arranque", start: 69.2, end: 71.4, img: "images/gen_02.jpg", motion: "pullOut", enter: "zoom", Overlay: O.O13, flip: true, tint: "rgba(30,90,200,0.35)", punches: [70.7] },
  { id: "Elevador", start: 71.4, end: 74.0, img: "images/gen_10.jpg", motion: "pushIn", enter: "slideUp", Overlay: O.O14, dim: 0.2 },
  { id: "Precio", start: 74.0, end: 82.0, img: "images/gen_11.jpg", motion: "panR", enter: "whip", Overlay: O.O15, dim: 0.5, blur: 6, punches: [74.8, 79.3] },
  { id: "Fecha", start: 82.0, end: 87.4, img: "images/gen_00.jpg", motion: "rotL", enter: "flash", Overlay: O.O16, dim: 0.55, blur: 10, punches: [84.3] },
  { id: "Ruta", start: 87.4, end: 92.3, img: "images/gen_11.jpg", motion: "pullOut", enter: "slideUp", Overlay: O.O17, dim: 0.35 },
  { id: "Veredicto", start: 92.3, end: AUDIO_SECONDS + TAIL_SECONDS, img: "images/gen_12.jpg", motion: "pushIn", enter: "zoom", Overlay: O.O18, dim: 0.35, punches: [93.2, 94.4] },
];

/** Image with camera motion (Ken Burns, pans, tilts, rotation) + emphasis punch-ins. */
const Camera: React.FC<{ def: SceneDef }> = ({ def }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = Math.max(1, Math.round((def.end - def.start) * fps));
  const p = interpolate(frame, [0, dur], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  let scale = 1.2;
  let tx = 0;
  let ty = 0;
  let rot = 0;
  switch (def.motion) {
    case "pushIn":
      scale = 1.12 + 0.2 * p;
      tx = -14 * p;
      ty = -24 * p;
      break;
    case "pullOut":
      scale = 1.34 - 0.2 * p;
      ty = 20 * p;
      break;
    case "panL":
      scale = 1.26;
      tx = 55 - 110 * p;
      break;
    case "panR":
      scale = 1.26;
      tx = -55 + 110 * p;
      break;
    case "tiltUp":
      scale = 1.26;
      ty = 70 - 140 * p;
      break;
    case "rotL":
      scale = 1.32 - 0.1 * p;
      rot = -2.2 + 4.4 * p;
      break;
  }
  let punch = 0;
  for (const at of def.punches ?? []) {
    const f = frame - (at - def.start) * fps;
    punch += 0.07 * interpolate(f, [0, 3, 14], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  }
  const filter = [
    "contrast(1.12)",
    "saturate(1.15)",
    def.blur ? `blur(${def.blur}px)` : "",
    def.dim ? `brightness(${1 - def.dim * 0.55})` : "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <Img
        src={staticFile(def.img)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: String((scale + punch) * (def.flip ? 1 : 1)),
          translate: `${def.flip ? -tx : tx}px ${ty}px`,
          rotate: `${rot}deg`,
          filter,
          transform: def.flip ? "scaleX(-1)" : undefined,
        }}
      />
      {def.tint ? <AbsoluteFill style={{ background: def.tint, mixBlendMode: "multiply" }} /> : null}
    </AbsoluteFill>
  );
};

const EnterWrap: React.FC<{ enter: Enter; children: React.ReactNode }> = ({ enter, children }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, OVERLAP], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const style: React.CSSProperties = {};
  if (enter === "fade") style.opacity = p;
  if (enter === "slideUp") style.translate = `0px ${(1 - p) * 1920}px`;
  if (enter === "zoom") {
    style.opacity = Math.min(1, p * 1.6);
    style.scale = String(1.35 - 0.35 * p);
  }
  if (enter === "whip") style.translate = `${(1 - p) * 1080}px 0px`;
  if (enter === "flash") style.opacity = Math.min(1, p * 2);
  const flash = enter === "flash" ? interpolate(frame, [0, 6], [0.85, 0], { extrapolateRight: "clamp" }) : 0;
  return (
    <AbsoluteFill style={style}>
      {children}
      {flash > 0 ? <AbsoluteFill style={{ background: "#fff", opacity: flash }} /> : null}
    </AbsoluteFill>
  );
};

/* ---------- Captions: word by word, high contrast ---------- */
type Page = { start: number; end: number; items: { text: string; start: number }[] };

const buildPages = (): Page[] => {
  const pages: Page[] = [];
  let cur: Page | null = null;
  words.forEach((w, i) => {
    if (!cur) cur = { start: w.start, end: w.end, items: [] };
    cur.items.push({ text: w.text.replace(/[.,:;¿?¡!]+$/g, ""), start: w.start });
    cur.end = w.end;
    const endsPhrase = /[.,:;?!]$/.test(w.text);
    if (cur.items.length >= 3 || endsPhrase || i === words.length - 1) {
      pages.push(cur);
      cur = null;
    }
  });
  return pages.map((pg, i) => ({
    ...pg,
    end: i < pages.length - 1 ? Math.min(pages[i + 1].start, pg.end + 0.45) : pg.end + 0.5,
  }));
};
const PAGES = buildPages();

const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const page = PAGES.find((pg) => t >= pg.start && t < pg.end);
  if (!page) return null;
  const pop = spring({ frame: (t - page.start) * fps, fps, config: { damping: 16, stiffness: 220, mass: 0.6 } });
  const activeIdx = page.items.reduce((acc, it, idx) => (t >= it.start ? idx : acc), 0);
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        width: 960,
        top: 1290,
        height: 260,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "0 26px",
        scale: String(0.9 + 0.1 * pop),
      }}
    >
      {page.items.map((it, idx) => (
        <span
          key={`${page.start}-${idx}`}
          style={{
            fontFamily: TITLE_FONT,
            fontSize: 96,
            lineHeight: 1.08,
            textTransform: "uppercase",
            color: idx === activeIdx ? C.yellow : C.white,
            WebkitTextStroke: "14px #000",
            paintOrder: "stroke fill",
            textShadow: "0 8px 0 #000, 0 14px 30px rgba(0,0,0,0.6)",
            scale: idx === activeIdx ? "1.08" : "1",
            display: "inline-block",
          }}
        >
          {it.text}
        </span>
      ))}
    </div>
  );
};

const Finish: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [DURATION_FRAMES - 24, DURATION_FRAMES - 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%), linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.55) 100%)",
        }}
      />
      <AbsoluteFill style={{ background: "#000", opacity: fadeOut }} />
    </>
  );
};

export const AmarokTio: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: BODY_FONT }}>
      {SCENES.map((def, i) => {
        const from = Math.round(def.start * fps);
        const dur = Math.round((def.end - def.start) * fps) + (i < SCENES.length - 1 ? OVERLAP : 0);
        return (
          <Sequence key={def.id} name={def.id} from={from} durationInFrames={dur}>
            <SceneStart.Provider value={def.start}>
              <EnterWrap enter={def.enter}>
                <Camera def={def} />
                <def.Overlay />
              </EnterWrap>
              {i > 0 ? <Sfx at={def.start} kind="whoosh" /> : null}
            </SceneStart.Provider>
          </Sequence>
        );
      })}
      <Finish />
      <Sequence name="Subtítulos" layout="none">
        <Captions />
      </Sequence>
      <Audio src={staticFile("audio/amarok_voz.mp3")} />
    </AbsoluteFill>
  );
};
