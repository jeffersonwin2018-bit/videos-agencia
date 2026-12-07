// DEMO del modo ARENA GAMER (sin voz): "Sin web vs Plantilla vs Web a medida".
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {FPS, sec, Word} from '../kit/core';
import {ArenaBG, HUD, PixelFighter, RoundBanner, MoveText, Beam, Leaderboard, CommentCTA} from '../kit/Arena';
import {ChunkSubs, Flash, Vignette} from '../kit/Overlay';

export const ARENA_DUR = sec(16);

// texto en pantalla con tiempos (cuando haya voz, esto sale de words.json)
const phrase = (txt: string, s: number, e: number): Word[] => {
  const ws = txt.split(' '); const d = (e - s) / ws.length;
  return ws.map((w, i) => ({w, s: s + i * d, e: s + (i + 1) * d}));
};
const WORDS: Word[] = [
  ...phrase('¿Tu negocio necesita web?', 0.2, 1.9),
  ...phrase('Tres peleadores.', 2.0, 2.9),
  ...phrase('Velocidad:', 3.0, 3.7),
  ...phrase('la plantilla ataca...', 4.0, 5.0),
  ...phrase('y a medida arrasa.', 5.2, 6.4),
  ...phrase('Google:', 8.6, 9.2),
  ...phrase('sin web ni aparece.', 9.3, 10.6),
  ...phrase('Gana a medida.', 10.8, 11.9),
];

const F = [
  {name: 'SIN WEB', color: '#FF5A6E', glyph: '?'},
  {name: 'PLANTILLA', color: '#9AA3B5', glyph: 'T'},
  {name: 'A MEDIDA', color: '#E8825F', glyph: 'X'},
];

export const ArenaDemo: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS;
  const stars = [0, t > 6 ? 1 : 0, t > 6 ? 2 : t > 11 ? 3 : 1].map((v, i) => (i === 2 && t > 11 ? 3 : v));
  const round = t < 8 ? 0 : t < 12 ? 1 : 2;
  const sfx = (name: string, at: number, vol = 0.5, d = 1.2) => (
    <Sequence from={sec(at)} durationInFrames={sec(d)}><Audio src={staticFile(`sfx/${name}.wav`)} volume={vol} /></Sequence>
  );
  return (
    <AbsoluteFill>
      <ArenaBG />
      <PixelFighter x={200} color={F[0].color} glyph={F[0].glyph} idle={0} hit={t > 9.4 && t < 10.2 ? 1 : 0} />
      <PixelFighter x={540} color={F[1].color} glyph={F[1].glyph} idle={1.5} hit={t > 5.6 && t < 6.3 ? 1 : 0} />
      <PixelFighter x={880} color={F[2].color} glyph={F[2].glyph} idle={3} fire={t > 10.8 ? 1 : 0} crown={t > 11.5} />
      <HUD fighters={F.map((x, i) => ({...x, stars: stars[i]}))} rounds={['VELOCIDAD', 'GOOGLE', 'VEREDICTO']} active={round} />
      <RoundBanner at={2.0} title="ROUND 1/2" sub="VELOCIDAD" />
      <MoveText at={4.9} text="¡HADOKEN!" y={0.36} />
      <Beam at={5.0} x1={860} x2={580} y={820} />
      <Leaderboard at={6.4} dur={2.0} title="CARGA DE LA WEB" rows={[{rank: '1.', name: 'A MEDIDA', score: '0.8 s', win: true}, {rank: '2.', name: 'PLANTILLA', score: '4.2 s'}, {rank: '3.', name: 'SIN WEB', score: '---', bad: true}]} source="DATOS DE EJEMPLO" />
      <RoundBanner at={8.4} title="ROUND 2/2" sub="APARECER EN GOOGLE" />
      <MoveText at={10.6} text="¡SUPER SAIYAN!" color="#FFB31A" y={0.36} />
      <Flash at={10.8} dur={0.4} color="#FFD23F" peak={0.6} />
      {t > 12.2 && <CommentCTA at={12.2} question="¿Y TU NEGOCIO CON CUÁL PELEA?" typed="COMENTA: A MEDIDA" />}
      {t < 12.2 && <ChunkSubs words={WORDS} keys={['web', 'google', 'medida']} bottom={0.08} size={70} />}
      <Vignette strength={0.35} />
      {/* audio 8-bit */}
      <Audio src={staticFile('sfx/pad.wav')} volume={0.08} />
      {sfx('blip', 0.2)}{sfx('hit', 2.0, 0.5)}{sfx('blip', 3.0)}{sfx('beam', 4.95, 0.45)}{sfx('hit', 5.6, 0.6)}
      {sfx('coin', 6.4)}{sfx('hit', 8.4, 0.5)}{sfx('glitch', 9.4, 0.3)}{sfx('powerup', 10.7, 0.5)}{sfx('coin', 11.5)}{sfx('pop', 12.2)}
    </AbsoluteFill>
  );
};
