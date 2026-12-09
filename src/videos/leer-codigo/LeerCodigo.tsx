// "No aprendas a programar. Aprende a leer código." — narración 3D cinematográfica (formato B), 1080x1920 @30.
// Voz: ElevenLabs v4 (voz "Brian", español) vía fal. Música: se mezcla DESPUÉS del render (npm run musica).
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, delayRender, continueRender} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import '@fontsource/archivo-black/400.css';
import '@fontsource/anton/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';
import '@fontsource/jetbrains-mono/700.css';
import '@fontsource/jetbrains-mono/800.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import {FPS, T, CUTS} from './timeline';
import {Scene} from './Scene';
import {Title, Chapter, Stopwatch, Stat45, Tag, Notif, Rewind, Explain, CTA, Subs, Finish} from './Overlays';

export {DUR as LEER_CODIGO_DUR} from './timeline';

// Efectos de sonido: [segundo, archivo, volumen]
const SFX: [number, string, number][] = [
  [0, 'braam', 0.55], [0, 'subdrop', 0.4], [T.hook2, 'impact', 0.5], [T.hook2 + 0.05, 'scan', 0.3],
  ...CUTS.filter((c) => ![T.hook2, T.review, T.prod, T.reverse, T.rem1].includes(c)).map((c) => [c - 0.18, 'whoosh', 0.22] as [number, string, number]),
  [T.ai + 0.1, 'swell', 0.25], [T.ai + 0.4, 'keys', 0.4], [T.ai + 1.7, 'keys', 0.35], [T.ai + 3.0, 'ding', 0.3],
  [T.problem + 0.6, 'glitch', 0.18], [T.problem + 1.4, 'glitch', 0.14],
  [T.vera + 0.1, 'tick', 0.18], [T.vera + 0.5, 'tick', 0.18], [T.vera + 0.9, 'tick', 0.18],
  [T.n45 - 0.2, 'riser', 0.35], [T.n45 + 0.2, 'error', 0.22], [T.n45 + 0.8, 'error', 0.18], [T.n45 + 1.4, 'error', 0.18], [T.n45 + 2.3, 'impact', 0.5],
  [T.cheap + 0.4, 'ding', 0.25], [T.review, 'braam', 0.6], [T.review + 0.05, 'rumble', 0.45],
  [T.reader2 + 0.1, 'scan', 0.28], [T.error, 'error', 0.45], [T.error, 'hit', 0.4], [T.client, 'ding', 0.4],
  [T.copier + 0.25, 'pop', 0.35], [T.copier + 0.6, 'pop', 0.35], [T.copier + 0.95, 'pop', 0.35],
  [T.prod, 'impact', 0.55], [T.prod + 0.05, 'alarm', 0.32], [T.prod + 0.35, 'pop', 0.3], [T.prod + 1.0, 'alarm', 0.25],
  [T.reverse, 'rewind', 0.55], [T.take + 0.15, 'ding', 0.28],
  ...[0, 1, 2, 3].map((i) => [T.explain + i * 0.6, 'tick', 0.3] as [number, string, number]),
  [T.cant + 0.35, 'pop', 0.22], [T.cant + 0.8, 'pop', 0.22], [T.cant + 1.25, 'pop', 0.22],
  [T.gone - 0.9, 'swell', 0.35], [T.gone, 'impact', 0.55], [T.gone + 0.05, 'glitch', 0.25],
  [T.rem1, 'subdrop', 0.4], [T.rem2 - 0.3, 'riser', 0.3], [T.leer, 'braam', 0.55], [T.leer + 0.05, 'scan', 0.3],
  [T.cta, 'pop', 0.3], [T.cta + 0.9, 'type', 0.3],
];

const FLASHES = [T.hook2, T.n45 + 2.3, T.review, T.prod, T.gone, T.leer];

export const LeerCodigo: React.FC = () => {
  const [ready, setReady] = useState(false);
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['120px "Archivo Black"', '120px Anton', '500 64px "JetBrains Mono"', '800 40px "JetBrains Mono"', '700 28px Inter', '800 28px Inter'].map((f) => document.fonts.load(f)))
      .then(() => { setReady(true); continueRender(handle); })
      .catch(() => { setReady(true); continueRender(handle); });
  }, [handle]);
  return (
    <AbsoluteFill style={{background: '#03050a'}}>
      {ready && (
        <ThreeCanvas width={1080} height={1920} camera={{fov: 50, near: 0.1, far: 400, position: [0, 2, 27]}}>
          <Scene />
        </ThreeCanvas>
      )}
      {ready && <>
        <Chapter />
        {/* GANCHO */}
        <Title at={0} end={T.hook2 - 0.04} instant top={350} lines={[{t: 'NO APRENDAS', size: 150}, {t: 'A PROGRAMAR', size: 150, c: '#FF3B4E'}]} />
        <Title at={T.hook2} end={T.ai - 0.04} top={350} lines={[{t: 'APRENDE A', size: 130}, {t: 'LEER CÓDIGO', size: 160, c: '#FFC24A'}]} />
        <Stopwatch />
        <Title at={T.problem + 0.1} end={T.vera - 0.04} top={360} lines={[{t: '¿ESTÁ BIEN?', size: 150}]} />
        <Stat45 />
        <Title at={T.cheap + 0.15} end={T.review - 0.04} top={360} lines={[{t: 'ESCRIBIR:', size: 110}, {t: 'BARATO', size: 150, c: '#58E1FF'}]} />
        <Title at={T.review + 0.05} end={T.reader - 0.04} top={330} lines={[{t: 'REVISAR:', size: 110}, {t: 'NO.', size: 190, c: '#FFC24A'}]} />
        <Tag at={T.error + 0.05} end={T.client} text="ERROR ENCONTRADO" color="#FF3B4E" top={400} />
        <Tag at={T.client} end={T.copier - 0.04} text="ANTES QUE EL CLIENTE ✓" color="#3DFF95" top={400} rot={2} size={50} />
        <Title at={T.copier + 0.2} end={T.prod - 0.04} top={360} lines={[{t: 'CTRL+C', size: 120, c: '#9aa6b8'}, {t: 'CTRL+V', size: 120, c: '#9aa6b8'}]} />
        <Notif />
        <Rewind />
        <Tag at={T.take + 0.15} end={T.explain - 0.04} text="CÓDIGO QUE FUNCIONA ✓" color="#3DFF95" top={360} rot={0} size={52} />
        <Explain />
        <Title at={T.cant + 0.1} end={T.notyours - 0.04} top={360} lines={[{t: '¿LO PUEDES', size: 110}, {t: 'EXPLICAR?', size: 140, c: '#FFC24A'}]} />
        <Title at={T.gone} end={T.rem1 - 0.04} top={380} lines={[{t: 'NO ES', size: 130}, {t: 'TUYO.', size: 200, c: '#FF3B4E'}]} />
        {/* REMATE (callback del gancho) */}
        <Title at={T.rem1 + 0.1} end={T.rem2 - 0.04} top={350} lines={[{t: 'PROGRAMAR', size: 130}, {t: '= ESCRIBIR', size: 130, c: '#58E1FF'}]} />
        <Title at={T.rem2 + 0.05} end={T.cta - 0.04} top={350} lines={[{t: 'SER PROGRAMADOR', size: 108}, {t: '= LEER', size: 190, c: '#FFC24A'}]} />
        <CTA />
        <Subs />
        <Finish cuts={CUTS} flashes={FLASHES} />
      </>}
      {/* audio */}
      <Audio src={staticFile('audio/leer-codigo-voz.mp3')} />
      {SFX.map(([at, f, v], i) => (
        <Sequence key={i} from={Math.max(0, Math.round(at * FPS))} durationInFrames={Math.round(3 * FPS)} layout="none">
          <Audio src={staticFile(`sfx/${f}.wav`)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
