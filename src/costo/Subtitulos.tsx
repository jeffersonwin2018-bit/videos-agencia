import React, { useMemo } from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { createTikTokStyleCaptions, type Caption, type TikTokPage } from "@remotion/captions";
import { COLORES, VOZ } from "./data";
import { ARCHIVO } from "./ui";

/** Páginas de 1–3 palabras; se corta en puntuación para que cada frase respire. */
const usePaginas = () =>
  useMemo(() => {
    const captions: Caption[] = VOZ.words.map((p, i) => ({
      text: (i === 0 ? "" : " ") + p.text,
      startMs: p.start * 1000,
      endMs: p.end * 1000,
      timestampMs: ((p.start + p.end) / 2) * 1000,
      confidence: null,
    }));
    const { pages } = createTikTokStyleCaptions({ captions, combineTokensWithinMilliseconds: 900 });
    const out: TikTokPage[] = [];
    for (const page of pages) {
      let cur: TikTokPage["tokens"] = [];
      const flush = () => {
        if (!cur.length) return;
        out.push({
          text: cur.map((t) => t.text).join(""),
          startMs: cur[0].fromMs,
          durationMs: cur[cur.length - 1].toMs - cur[0].fromMs,
          tokens: cur,
        });
        cur = [];
      };
      for (const t of page.tokens) {
        cur.push(t);
        if (/[.,:?]$/.test(t.text.trim()) || cur.length >= 3) flush();
      }
      flush();
    }
    return out;
  }, []);

/**
 * Subtítulos palabra por palabra, alto contraste.
 * `ocultar`: rangos [inicio, fin] en segundos donde la escena ya muestra el texto en grande.
 */
export const Subtitulos: React.FC<{ ocultar: [number, number][]; top?: number }> = ({ ocultar, top = 1255 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const paginas = usePaginas();
  const ms = (frame / fps) * 1000;
  const t = ms / 1000;
  if (ocultar.some(([a, b]) => t >= a && t < b)) return null;

  const idx = paginas.findIndex((p, i) => {
    const next = paginas[i + 1];
    const end = next ? Math.min(next.startMs, p.startMs + p.durationMs + 450) : p.startMs + p.durationMs + 450;
    return ms >= p.startMs && ms < end;
  });
  if (idx < 0) return null;
  const page = paginas[idx];
  const pf = Math.round((page.startMs / 1000) * fps);
  const pop = spring({ frame: frame - pf, fps, config: { damping: 13, stiffness: 260, mass: 0.6 } });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top,
          left: 70,
          right: 70,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "baseline",
          gap: "0 34px",
          scale: String(0.82 + 0.18 * pop),
          translate: `0px ${(1 - pop) * 26}px`,
        }}
      >
        {page.tokens.map((tok) => {
          const activo = ms >= tok.fromMs && ms < tok.toMs + 60;
          const dicho = ms >= tok.fromMs;
          const tf = Math.round((tok.fromMs / 1000) * fps);
          const bump = spring({ frame: frame - tf, fps, config: { damping: 10, stiffness: 300, mass: 0.5 } });
          return (
            <span
              key={tok.fromMs}
              style={{
                fontFamily: ARCHIVO,
                fontSize: 88,
                lineHeight: 1.12,
                textTransform: "uppercase",
                color: activo ? COLORES.acento : "white",
                opacity: dicho ? 1 : 0.55,
                WebkitTextStroke: "16px #000",
                paintOrder: "stroke fill",
                textShadow: "0 10px 30px rgba(0,0,0,0.65)",
                display: "inline-block",
                scale: activo ? String(1 + 0.08 * bump) : "1",
              }}
            >
              {tok.text.trim()}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
