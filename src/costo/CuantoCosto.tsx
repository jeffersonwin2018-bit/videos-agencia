import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Sequence,
  Track,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORES, COSTOS, ESCENA, TOTAL_SOLES, escenaFin, soles, w, we } from "./data";
import { Callback, Cta, ElRender, EsteVideo, Gancho, LaVoz, Puerta, Retencion, Total } from "./Escenas";
import { Escena3D } from "./Escena3D";
import { Subtitulos } from "./Subtitulos";
import { Acabado, Entrada, MONO, OUT, clamp } from "./ui";

/** Zoom de énfasis (punch-in) en palabras clave. */
const PunchIn: React.FC<{ children: React.ReactNode; golpes: number[] }> = ({ children, golpes }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  let s = 1;
  for (const g of golpes) {
    const f = Math.round(g * fps);
    if (frame >= f && frame < f + 24) {
      const k = spring({ frame: frame - f, fps, config: { damping: 9, stiffness: 220, mass: 0.6 } });
      s += 0.05 * Math.sin(k * Math.PI) * (1 - (frame - f) / 24);
    }
  }
  return <AbsoluteFill style={{ scale: String(s) }}>{children}</AbsoluteFill>;
};

/** Medidor de costo acumulado (arriba, dentro de la zona segura). */
const Medidor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const a = ESCENA[2];
  const b = ESCENA[6];
  if (t < a || t >= b) return null;
  const fVoz = Math.round(w(2, 7) * fps);
  const fEsc = Math.round(w(4, 16) * fps);
  const v1 = soles(COSTOS.voz);
  const v2 = soles(COSTOS.imagenes + COSTOS.musica + COSTOS.sfx);
  const val =
    interpolate(frame, [fVoz, fVoz + 14], [0, v1], { ...clamp, easing: OUT }) +
    interpolate(frame, [fEsc, fEsc + 14], [0, v2], { ...clamp, easing: OUT });
  const o = interpolate(frame, [Math.round(a * fps), Math.round(a * fps) + 8], [0, 1], clamp);
  const lleno = val >= TOTAL_SOLES - 0.005;
  return (
    <div style={{ position: "absolute", top: 205, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: o }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 22,
          padding: "12px 28px",
          borderRadius: 999,
          background: "rgba(0,0,0,0.72)",
          border: `2px solid ${lleno ? COLORES.verde : "rgba(255,255,255,0.22)"}`,
          fontFamily: MONO,
          fontSize: 30,
          color: "white",
        }}
      >
        <span style={{ opacity: 0.7, letterSpacing: 3 }}>SUMANDO</span>
        <span style={{ fontWeight: 800, color: lleno ? COLORES.verde : COLORES.acento, fontVariantNumeric: "tabular-nums" }}>
          S/ {val.toFixed(2)}
        </span>
        <span style={{ opacity: 0.5 }}>/ {TOTAL_SOLES.toFixed(2)}</span>
      </div>
    </div>
  );
};

const sfx = (name: string) => staticFile(`sfx/costo/${name}.mp3`);

export const CuantoCosto: React.FC = () => {
  const { fps } = useVideoConfig();
  const F = (sec: number) => Math.max(0, Math.round(sec * fps));
  const D = (i: number) => F(escenaFin(i)) - F(ESCENA[i]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORES.fondo }}>
      <PunchIn golpes={[w(1, 14), w(2, 4), w(3, 11), w(4, 11), w(5, 9), w(6, 12), w(9, 3)]}>
        <Track name="Escenas">
          <Sequence name="0 · Gancho" from={F(ESCENA[0])} durationInFrames={D(0)}>
            <Gancho />
          </Sequence>
          <Sequence name="1 · Este video / guion / código" from={F(ESCENA[1])} durationInFrames={D(1)}>
            <Entrada>
              <EsteVideo />
            </Entrada>
          </Sequence>
          <Sequence name="2 · La voz" from={F(ESCENA[2])} durationInFrames={D(2)}>
            <Entrada>
              <LaVoz dur={D(2)} />
            </Entrada>
          </Sequence>
          <Sequence name="3 · Retención y subtítulos" from={F(ESCENA[3])} durationInFrames={D(3)}>
            <Entrada fuerza={0.6}>
              <Retencion />
            </Entrada>
          </Sequence>
          <Sequence name="4 · Escenas 3D" from={F(ESCENA[4])} durationInFrames={D(4)}>
            <Entrada>
              <Escena3D dur={D(4)} />
            </Entrada>
          </Sequence>
          <Sequence name="5 · El render" from={F(ESCENA[5])} durationInFrames={D(5)}>
            <Entrada>
              <ElRender dur={D(5)} />
            </Entrada>
          </Sequence>
          <Sequence name="6 · Ticket total" from={F(ESCENA[6])} durationInFrames={D(6)}>
            <Entrada fuerza={0.7}>
              <Total dur={D(6)} />
            </Entrada>
          </Sequence>
          <Sequence name="7 · Puerta de calidad" from={F(ESCENA[7])} durationInFrames={D(7)}>
            <Entrada>
              <Puerta />
            </Entrada>
          </Sequence>
          <Sequence name="8 · Callback" from={F(ESCENA[8])} durationInFrames={D(8)}>
            <Entrada>
              <Callback dur={D(8)} />
            </Entrada>
          </Sequence>
          <Sequence name="9 · CTA" from={F(ESCENA[9])} durationInFrames={D(9)}>
            <Entrada fuerza={0.6}>
              <Cta />
            </Entrada>
          </Sequence>
        </Track>
      </PunchIn>

      <Medidor />
      <Subtitulos
        ocultar={[
          [0, ESCENA[1]],
          [w(3, 12) - 0.05, ESCENA[4]],
          [ESCENA[8], 999],
        ]}
        top={1265}
      />
      <Acabado />

      <Audio name="Voz" src={staticFile("audio/costo/voz.mp3")} />

      {/* SFX (se solapan entre sí, por eso no van en un Track) */}
      <>
        <Audio name="impacto inicio" src={sfx("impacto")} volume={0.55} />
        <Audio name="glitch cámara" src={sfx("glitch")} from={F(w(0, 1))} volume={0.5} />
        <Audio name="whoosh micro" src={sfx("whoosh")} from={F(w(0, 2)) - 2} volume={0.5} />
        <Audio name="glitch micro" src={sfx("glitch")} from={F(w(0, 3))} volume={0.5} />
        <Audio name="whoosh editor" src={sfx("whoosh")} from={F(w(0, 4)) - 2} volume={0.5} />
        <Audio name="glitch editor" src={sfx("glitch")} from={F(w(0, 5))} volume={0.5} />
        <Audio name="impresora ticket" src={sfx("impresora")} from={F(w(0, 6))} volume={0.45} />
        <Audio name="impacto precio" src={sfx("impacto")} from={F(w(0, 9))} volume={0.75} />
        <Audio name="caja precio" src={sfx("caja")} from={F(w(0, 9)) + 3} volume={0.45} />
        <Audio name="whoosh este" src={sfx("whoosh")} from={F(ESCENA[1])} volume={0.45} />
        <Audio name="tecleo guion" src={sfx("tecleo")} from={F(w(1, 5))} volume={0.35} />
        <Audio name="whoosh código" src={sfx("whoosh")} from={F(w(1, 10)) - 2} volume={0.45} />
        <Audio name="tecleo código" src={sfx("tecleo")} from={F(w(1, 10)) + 2} volume={0.3} />
        <Audio name="whoosh voz" src={sfx("whoosh")} from={F(ESCENA[2])} volume={0.4} />
        <Audio name="caja voz" src={sfx("caja")} from={F(we(2, -1)) - 6} volume={0.4} />
        <Audio name="glitch retención" src={sfx("glitch")} from={F(ESCENA[3])} volume={0.4} />
        <Audio name="impacto esta" src={sfx("impacto")} from={F(w(3, 13))} volume={0.55} />
        <Audio name="whoosh 3D" src={sfx("whoosh")} from={F(ESCENA[4])} volume={0.45} />
        <Audio name="caja escenas" src={sfx("caja")} from={F(w(4, 16))} volume={0.4} />
        <Audio name="whoosh render" src={sfx("whoosh")} from={F(ESCENA[5])} volume={0.4} />
        <Audio name="riser render" src={sfx("riser")} from={F(w(5, 7)) - 50} volume={0.35} />
        <Audio name="ventilador" src={sfx("ventilador")} from={F(w(5, 7))} volume={0.4} />
        <Audio name="impacto doce" src={sfx("impacto")} from={F(w(5, 10))} volume={0.6} />
        <Audio name="impresora total" src={sfx("impresora")} from={F(ESCENA[6])} volume={0.4} />
        <Audio name="caja total" src={sfx("caja")} from={F(w(6, 1))} volume={0.45} />
        <Audio name="sello humano" src={sfx("sello")} from={F(w(6, 12))} volume={0.7} />
        <Audio name="whoosh puerta" src={sfx("whoosh")} from={F(ESCENA[7])} volume={0.4} />
        <Audio name="glitch umbral" src={sfx("glitch")} from={F(w(7, 8))} volume={0.4} />
        <Audio name="impacto dieciocho" src={sfx("impacto")} from={F(w(7, 16))} volume={0.6} />
        <Audio name="glitch c1" src={sfx("glitch")} from={F(w(8, 1))} volume={0.45} />
        <Audio name="glitch c2" src={sfx("glitch")} from={F(w(8, 3))} volume={0.45} />
        <Audio name="glitch c3" src={sfx("glitch")} from={F(w(8, 5))} volume={0.45} />
        <Audio name="impacto con guion" src={sfx("impacto")} from={F(w(8, 6))} volume={0.65} />
        <Audio name="whoosh cta" src={sfx("whoosh")} from={F(ESCENA[9])} volume={0.35} />
        <Audio name="tecleo cta" src={sfx("tecleo")} from={F(w(9, 0))} volume={0.3} />
      </>
    </AbsoluteFill>
  );
};
