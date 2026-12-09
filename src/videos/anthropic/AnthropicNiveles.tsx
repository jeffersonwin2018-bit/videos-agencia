// Anthropic: siete personas que renunciaron — historia por niveles (formato D), 1080x1920 @30.
// Voz: ElevenLabs v4 (voz "Brian", español) vía fal. Música: se mezcla DESPUÉS del render (npm run musica).
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, delayRender, continueRender} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import '@fontsource/archivo-black/400.css';
import '@fontsource/press-start-2p/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import {FPS, T, CUTS} from './timeline';
import {Scene3D} from './Scene3D';
import {HUD, LevelCard, BigText, Callout, Counter, Stamp, GameOver, Continue, DataCard, Names, Achievement, CommentCTA, Subs, Finish} from './Overlays';

export {DUR as ANTHROPIC_DUR} from './timeline';

// Efectos de sonido: [segundo, archivo, volumen]
const SFX: [number, string, number][] = [
  [0, 'boom', 0.5], [0.05, 'bell', 0.35], [T.hook2, 'cash', 0.4],
  ...CUTS.map((c) => [c - 0.12, 'whoosh', 0.28] as [number, string, number]),
  [T.past + 0.4, 'pop', 0.3], [T.l1, 'powerup', 0.35], [T.leave + 0.2, 'blip', 0.25], [T.why, 'pop', 0.3], [T.safe, 'sparkle', 0.35], [T.found + 0.15, 'hit', 0.45], [T.found + 0.3, 'sparkle', 0.3],
  [T.l2, 'powerup', 0.35], [T.raise, 'coin', 0.35], [T.raise + 0.5, 'coin', 0.3], [T.raise + 1.0, 'coin', 0.3], [T.raise + 1.6, 'cash', 0.4],
  [T.noprod + 0.25, 'stamp', 0.5], [T.idea, 'sparkle', 0.4], [T.names, 'blip', 0.25],
  [T.l3, 'powerup', 0.35], [T.round + 0.4, 'coin', 0.3], [T.round + 1.2, 'coin', 0.3], [T.round + 1.8, 'cash', 0.4], [T.ftx + 0.3, 'glitch', 0.25],
  [T.go, 'gameover', 0.5], [T.go, 'glitch', 0.3], [T.casi, 'blip', 0.3],
  [T.collapse + 0.55, 'rumble', 0.6], [T.collapse + 0.6, 'boom', 0.45], [T.quiebra, 'hit', 0.45], [T.fraud, 'stamp', 0.55], [T.convicted + 0.4, 'stamp', 0.55],
  ...[0, 1, 2].map((i) => [T.sink + 0.2 + i * 0.55, 'tick', 0.4] as [number, string, number]),
  [T.no, 'coin', 0.45], [T.no + 0.15, 'powerup', 0.4], [T.inside, 'cash', 0.35],
  [T.put500 + 0.3, 'pop', 0.35], [T.sold + 1.0, 'pop', 0.35], [T.today + 0.4, 'riser', 0.45], [T.today + 2.2, 'boom', 0.5], [T.today + 2.3, 'sparkle', 0.4], [T.today + 1.5, 'pop', 0.3],
  [T.l4, 'powerup', 0.35], [T.claude, 'sparkle', 0.4], [T.claude + 0.1, 'powerup', 0.3], [T.giants + 0.75, 'boom', 0.5], [T.giants + 1.2, 'boom', 0.45], [T.amzgoo, 'coin', 0.3], [T.amzgoo + 0.6, 'coin', 0.3], [T.amzgoo + 1.2, 'cash', 0.35],
  [T.l5, 'powerup', 0.35], [T.ipo, 'bell', 0.55], [T.ipo + 0.2, 'riser', 0.3], [T.amount, 'cash', 0.45], [T.amount + 1.6, 'sparkle', 0.4],
  [T.biggest + 0.2, 'pop', 0.3], [T.biggest + 0.9, 'pop', 0.3], [T.spacex - 0.2, 'riser', 0.3], [T.spacex + 0.9, 'powerup', 0.45], [T.spacex + 0.95, 'sparkle', 0.45],
  [T.remate, 'hit', 0.35], [T.remate2, 'boom', 0.45], [T.cta, 'pop', 0.35], [T.cta + 0.8, 'type', 0.35],
];

const FLASHES = [0, T.found + 0.15, T.go, T.collapse + 0.6, T.no, T.today + 2.2, T.ipo + 0.3, T.spacex + 0.9, T.remate2];

export const AnthropicNiveles: React.FC = () => {
  const [ready, setReady] = useState(false);
  const [handle] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['120px "Archivo Black"', '30px "Press Start 2P"', '600 28px Inter', '800 28px Inter'].map((f) => document.fonts.load(f)))
      .then(() => { setReady(true); continueRender(handle); })
      .catch(() => { setReady(true); continueRender(handle); });
  }, [handle]);
  return (
    <AbsoluteFill style={{background: '#05010f'}}>
      {ready && (
        <ThreeCanvas width={1080} height={1920} camera={{fov: 50, near: 0.1, far: 2200, position: [0, 5, 20]}}>
          <Scene3D />
        </ThreeCanvas>
      )}
      {ready && <>
        <HUD />
        {/* GANCHO */}
        <BigText at={0} end={T.hook2 - 0.05} lines={[{t: 'LA MAYOR'}, {t: 'SALIDA A BOLSA', c: '#FFD23F', size: 96}, {t: 'DE LA HISTORIA'}]} />
        <Counter at={T.hook2} end={T.past - 0.05} to={81} suffix="MIL MILLONES" label="IPO · NOV 2026" />
        <BigText at={T.past} end={T.flyover - 0.05} top={440} lines={[{t: 'HACE 5 AÑOS:', size: 70}, {t: '7 PERSONAS', c: '#FFD23F', size: 110}, {t: 'RENUNCIARON', c: '#ff4d6d', size: 96}]} />
        <BigText at={T.flyover} end={T.l1 - 0.05} top={470} lines={[{t: '5 NIVELES', c: '#FFD23F', size: 100}, {t: '2021 → 2026', size: 70}]} />
        {/* NIVEL 1 */}
        <LevelCard at={T.l1} title="NIVEL 1" year="2021" />
        <Callout at={T.leave + 0.3} end={T.why - 0.05} text="ADIÓS, OPENAI" sub="7 investigadores se van" color="#ff4d6d" />
        <Callout at={T.why} end={T.safe - 0.05} text="¿POR QUÉ?" color="#FFD23F" />
        <Callout at={T.safe} end={T.found - 0.05} text="IA SEGURA" sub="diferencias sobre cómo construirla" color="#3fd0ff" />
        <Callout at={T.found + 0.2} end={T.l2 - 0.05} text="NACE ANTHROPIC" color="#FF9A5A" />
        {/* NIVEL 2 */}
        <LevelCard at={T.l2} title="NIVEL 2" year="MAYO 2021" />
        <Counter at={T.raise + 0.1} end={T.noprod - 0.05} to={124} suffix="MILLONES" label="PRIMERA RONDA" top={420} />
        <Stamp at={T.noprod + 0.25} end={T.idea - 0.05} text="SIN PRODUCTO" />
        <Callout at={T.idea + 0.2} end={T.names - 0.05} text="SOLO UNA IDEA" color="#FFD23F" />
        <Names at={T.names} end={T.l3 - 0.05} />
        {/* NIVEL 3 */}
        <LevelCard at={T.l3} title="NIVEL 3" year="ABRIL 2022" />
        <Counter at={T.round + 0.1} end={T.ftx - 0.05} to={580} suffix="MILLONES" label="SERIE B" />
        <DataCard at={T.ftx + 0.1} end={T.go - 0.05} title="¿Quién lideró la ronda?" rows={[{k: 'FTX', v: 'exchange cripto', hi: true}, {k: 'Su fundador', v: 'Sam Bankman-Fried'}, {k: 'FTX puso', v: 'US$500M'}]} accent="#2ee6ff" />
        {/* GAME OVER */}
        <GameOver />
        <Stamp at={T.quiebra} end={T.fraud - 0.05} text="QUIEBRA" rot={6} />
        <Stamp at={T.fraud} end={T.convicted + 0.3} text="FRAUDE" />
        <Stamp at={T.convicted + 0.4} end={T.sink - 0.05} text="CONDENADO" rot={7} top={700} />
        <Continue />
        <Callout at={T.inside + 0.45} end={T.put500 - 0.05} text="EL DINERO YA ESTABA DENTRO" color="#FFC83D" />
        {/* LA APUESTA DE FTX (momento compartible) */}
        <Callout at={T.put500 + 0.2} end={T.sold - 0.05} text="2022: PUSO US$500M" color="#ff4d6d" top={470} />
        <Callout at={T.sold + 0.2} end={T.today - 0.05} text="2024: VENDIÓ POR US$1.300M" sub="los liquidadores de FTX" color="#ffb020" top={470} />
        <DataCard at={T.today + 1.5} end={T.l4 - 0.05} title="La apuesta de FTX en Anthropic" top={420} rows={[{k: 'Puso (2022)', v: 'US$500M'}, {k: 'Vendió (2024)', v: 'US$1.300M'}, {k: 'Hoy valdría', v: '+US$30.000M', hi: true}]} foot="Fuentes: The Block, Crypto Briefing" />
        {/* NIVEL 4 */}
        <LevelCard at={T.l4} title="NIVEL 4" year="MARZO 2023" />
        <Achievement at={T.claude + 0.1} end={T.giants - 0.05} kind="OBJETO EPICO" title="CLAUDE" sub="lanzado en marzo de 2023" color="#c08cff" icon="✦" top={390} />
        <Callout at={T.amzgoo} end={T.l5 - 0.05} text="AMAZON + GOOGLE" sub="miles de millones de dólares" color="#3dffa0" top={460} />
        {/* NIVEL FINAL */}
        <LevelCard at={T.l5} title="FINAL" year="NOV 2026" />
        <Callout at={T.ipo + 0.2} end={T.amount - 0.05} text="SALE A BOLSA" sub="Nasdaq · ticker ANT" color="#3dffa0" top={460} />
        <Counter at={T.amount} end={T.biggest - 0.05} to={81} suffix="MIL MILLONES" label="RECAUDADO EN LA IPO" top={470} />
        <Callout at={T.biggest + 0.1} end={T.spacex + 0.4} text="IPOs MÁS GRANDES" sub="dinero recaudado, en dólares" color="#FFD23F" top={430} />
        <Achievement at={T.spacex + 0.5} end={T.remate - 0.05} kind="LOGRO DESBLOQUEADO" title="LA MAYOR IPO DE LA HISTORIA" sub="Fuente: Al Jazeera, NPR (19-nov-2026)" top={400} />
        {/* REMATE */}
        <BigText at={T.remate} end={T.remate2 - 0.05} top={460} lines={[{t: '7 PERSONAS', c: '#FFD23F', size: 110}, {t: 'QUE RENUNCIARON', size: 78}]} />
        <BigText at={T.remate2} end={T.cta - 0.05} top={460} lines={[{t: '1 IPO', c: '#3dffa0', size: 130}, {t: 'QUE NADIE HABÍA HECHO', size: 66}]} />
        <CommentCTA />
        <Subs />
        <Finish cuts={CUTS} flashes={FLASHES} />
      </>}
      {/* audio */}
      <Audio src={staticFile('audio/anthropic-voz-norm.mp3')} />
      {SFX.map(([at, f, v], i) => (
        <Sequence key={i} from={Math.max(0, Math.round(at * FPS))} durationInFrames={Math.round(2.5 * FPS)} layout="none">
          <Audio src={staticFile(`sfx/${f}.wav`)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
