// Modo ARENA GAMER (referencia v4): versus pixel art con HUD de pelea, rounds,
// ataques especiales, tablas de resultados y CTA de comentarios.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, spring, interpolate} from 'remotion';
import '@fontsource/press-start-2p/400.css';
import {FPS, PAL, rng} from './core';

const PX = "'Press Start 2P', monospace";
const at = (f: number, s: number) => f - Math.round(s * FPS);

export const ArenaBG: React.FC<{seed?: number}> = ({seed = 5}) => {
  const f = useCurrentFrame(); const r = rng(seed);
  const stars = Array.from({length: 70}, () => [r() * 1080, r() * 900, r() < 0.2 ? 8 : 5, r() * 6]);
  const blds = Array.from({length: 14}, (_, i) => ({x: i * 82 - 20 + r() * 20, w: 70 + r() * 60, h: 250 + r() * 420, seed: r()}));
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, #120828 0%, ${PAL.arenaSky} 45%, ${PAL.arenaSky2} 70%, #1a0d33 100%)`, overflow: 'hidden', imageRendering: 'pixelated'}}>
      {stars.map(([x, y, s, ph], i) => <div key={i} style={{position: 'absolute', left: x, top: y, width: s, height: s, background: '#fff', opacity: 0.5 + 0.5 * Math.sin(f * 0.15 + ph)}} />)}
      {/* reflectores */}
      {[-1, 1].map((d) => (
        <div key={d} style={{position: 'absolute', left: d < 0 ? 80 : 760, top: -200, width: 240, height: 1700, background: 'linear-gradient(180deg, rgba(255,255,255,.14), rgba(255,255,255,0))', transformOrigin: 'top center', transform: `rotate(${d * (18 + 10 * Math.sin(f * 0.03 + d))}deg)`, filter: 'blur(6px)'}} />
      ))}
      {/* skyline pixel */}
      {blds.map((b, i) => {
        const rr = rng(Math.round(b.seed * 1e6));
        return (
          <div key={i} style={{position: 'absolute', left: b.x, bottom: 640, width: b.w, height: b.h, background: '#24124a', borderTop: '6px solid #3a1f6e'}}>
            {Array.from({length: Math.floor(b.h / 28) * 3}, (_, k) => (
              <div key={k} style={{position: 'absolute', left: 8 + (k % 3) * (b.w / 3), top: 14 + Math.floor(k / 3) * 28, width: 10, height: 12, background: rr() < 0.45 ? '#FFD76A' : '#2f1a5c'}} />
            ))}
          </div>
        );
      })}
      {/* piso ajedrez */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 640, background: `repeating-conic-gradient(${PAL.arenaFloor} 0 25%, #2b1757 0 50%) 0 0/80px 80px`}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 632, height: 10, background: '#5b36a8'}} />
    </AbsoluteFill>
  );
};

export type Fighter = {name: string; color: string; glyph: string; stars: number};
export const HUD: React.FC<{fighters: Fighter[]; rounds: string[]; active: number}> = ({fighters, rounds, active}) => (
  <AbsoluteFill style={{padding: '70px 40px', fontFamily: PX, color: '#fff'}}>
    <div style={{display: 'flex', justifyContent: 'space-between'}}>
      {fighters.map((fi) => (
        <div key={fi.name} style={{display: 'flex', gap: 14, alignItems: 'center'}}>
          <div style={{width: 74, height: 74, background: fi.color, border: '5px solid #FFD23F', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34}}>{fi.glyph}</div>
          <div><div style={{fontSize: 22}}>{fi.name}</div><div style={{fontSize: 24, marginTop: 8, color: '#FFD23F'}}>{'★'.repeat(fi.stars)}<span style={{color: '#6b5a9a'}}>{'☆'.repeat(Math.max(0, 3 - fi.stars))}</span></div></div>
        </div>
      ))}
    </div>
    <div style={{display: 'flex', gap: 10, marginTop: 22, justifyContent: 'center', flexWrap: 'wrap'}}>
      {rounds.map((r, i) => <div key={r} style={{fontSize: 15, padding: '8px 10px', background: i === active ? '#4B2A8A' : 'transparent', color: i < active ? '#9e8cc9' : '#fff', border: i === active ? '3px solid #FFD23F' : '3px solid transparent'}}>{i + 1} {r}</div>)}
    </div>
  </AbsoluteFill>
);

// Luchador pixel: cabeza-cartel con glifo/logo + traje. hit = sacudida, fire = aura, crown = corona.
export const PixelFighter: React.FC<{x: number; color: string; glyph: string; label?: string; hit?: number; fire?: number; crown?: boolean; idle?: number; scale?: number}> = ({
  x, color, glyph, hit = 0, fire = 0, crown = false, idle = 0, scale = 1.55,
}) => {
  const f = useCurrentFrame();
  const shake = hit > 0 ? Math.sin(f * 2.3) * 14 * hit : 0;
  const bob = Math.round(Math.sin(f * 0.25 + idle) * 4 / 4) * 4;
  return (
    <div style={{position: 'absolute', left: x - 90 + shake, bottom: 470 + bob, width: 180, transform: `scale(${scale})`, transformOrigin: 'bottom center'}}>
      {fire > 0 && Array.from({length: 9}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: -20 + i * 26, bottom: 0, width: 26, height: 120 + 90 * Math.abs(Math.sin(f * 0.6 + i)), background: i % 2 ? '#FFB31A' : '#FF6A00', opacity: fire, filter: 'blur(1px)'}} />
      ))}
      {crown && <div style={{position: 'absolute', left: 50, top: -70, width: 80, height: 50, background: '#FFD23F', clipPath: 'polygon(0 100%,0 20%,25% 60%,50% 0,75% 60%,100% 20%,100% 100%)', border: '4px solid #000'}} />}
      <div style={{margin: '0 auto', width: 150, height: 150, background: '#f7f5ef', border: '6px solid #111', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 70, fontFamily: PX, color}}>{glyph}</div>
      <div style={{margin: '0 auto', width: 130, height: 150, background: '#151320', borderLeft: '6px solid #000', borderRight: '6px solid #000', position: 'relative'}}>
        <div style={{position: 'absolute', left: 50, top: 0, width: 30, height: 30, background: '#fff', clipPath: 'polygon(0 0,100% 0,50% 100%)'}} />
        <div style={{position: 'absolute', left: 58, top: 22, width: 14, height: 80, background: color}} />
      </div>
      <div style={{display: 'flex', justifyContent: 'center', gap: 14}}><div style={{width: 40, height: 60, background: '#151320'}} /><div style={{width: 40, height: 60, background: '#151320'}} /></div>
    </div>
  );
};

export const RoundBanner: React.FC<{at: number; dur?: number; title: string; sub?: string}> = ({at: s0, dur = 1.6, title, sub}) => {
  const f = useCurrentFrame(); const d = at(f, s0); if (d < 0 || d > dur * FPS) return null;
  const s = spring({frame: d, fps: FPS, config: {damping: 10, stiffness: 200}});
  const out = interpolate(d, [dur * FPS - 6, dur * FPS], [1, 0], {extrapolateLeft: 'clamp'});
  return (
    <AbsoluteFill style={{alignItems: 'center', top: '24%', height: 'auto', opacity: out}}>
      <div style={{fontFamily: PX, fontSize: 84, color: '#fff', transform: `scale(${s})`, textShadow: '6px 6px 0 #000, -2px -2px 0 #000'}}>{title}</div>
      {sub && <div style={{fontFamily: PX, fontSize: 26, marginTop: 26, background: '#FFD23F', color: '#2a1450', padding: '12px 18px', border: '4px solid #000', transform: `translateX(${(1 - s) * -400}px)`}}>{sub}</div>}
    </AbsoluteFill>
  );
};

// "¡HADOKEN!" letra por letra rebotando
export const MoveText: React.FC<{at: number; dur?: number; text: string; color?: string; y?: number}> = ({at: s0, dur = 1.2, text, color = '#FFD23F', y = 0.33}) => {
  const f = useCurrentFrame(); const d = at(f, s0); if (d < 0 || d > dur * FPS) return null;
  return (
    <AbsoluteFill style={{alignItems: 'flex-start', top: `${y * 100}%`, height: 'auto', flexDirection: 'row', justifyContent: 'center'}}>
      {text.split('').map((ch, i) => {
        const s = spring({frame: d - i * 2, fps: FPS, config: {damping: 8, stiffness: 300}});
        return <span key={i} style={{fontFamily: PX, fontSize: 70, color, display: 'inline-block', transform: `translateY(${(1 - s) * -80 + Math.sin((d + i * 3) * 0.4) * 6}px) rotate(${-8 + i * 2}deg)`, opacity: s, textShadow: '6px 6px 0 #000'}}>{ch}</span>;
      })}
    </AbsoluteFill>
  );
};

// Bola de energía de x1 a x2 (px) a la altura y (px desde abajo)
export const Beam: React.FC<{at: number; dur?: number; x1: number; x2: number; y?: number; color?: string}> = ({at: s0, dur = 0.7, x1, x2, y = 760, color = '#5EC8FF'}) => {
  const f = useCurrentFrame(); const d = at(f, s0); const n = dur * FPS; if (d < 0 || d > n + 6) return null;
  const t = Math.min(1, d / n); const x = x1 + (x2 - x1) * t;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: Math.min(x1, x), bottom: y + 30, width: Math.abs(x - x1), height: 26, background: `linear-gradient(90deg, transparent, ${color})`, opacity: 0.8}} />
      <div style={{position: 'absolute', left: x - 50, bottom: y, width: 100, height: 100, borderRadius: '50%', background: `radial-gradient(circle, #fff 0%, ${color} 45%, transparent 72%)`, boxShadow: `0 0 80px ${color}`, transform: `scale(${d > n ? 1 + (d - n) * 0.4 : 1})`, opacity: d > n ? 1 - (d - n) / 6 : 1}} />
    </AbsoluteFill>
  );
};

export type LBRow = {rank: string; name: string; score: string; bad?: boolean; win?: boolean};
export const Leaderboard: React.FC<{at: number; dur: number; title: string; rows: LBRow[]; source?: string}> = ({at: s0, dur, title, rows, source}) => {
  const f = useCurrentFrame(); const d = at(f, s0); if (d < 0 || d > dur * FPS) return null;
  const s = spring({frame: d, fps: FPS, config: {damping: 14}});
  return (
    <AbsoluteFill style={{alignItems: 'center', top: '17%', height: 'auto'}}>
      <div style={{width: 900, background: '#1a0d33', border: '6px solid #FFD23F', padding: 28, fontFamily: PX, color: '#fff', transform: `scaleY(${s})`, boxShadow: '10px 10px 0 #000'}}>
        <div style={{fontSize: 24, color: '#FFD23F', textAlign: 'center', marginBottom: 22}}>{title}</div>
        {rows.map((r, i) => {
          const rs = d - 8 - i * 6 > 0 ? 1 : 0;
          return (
            <div key={i} style={{display: 'flex', justifyContent: 'space-between', fontSize: 26, padding: '12px 6px', opacity: rs, color: r.win ? '#7CFF9B' : r.bad ? '#FF5A6E' : '#fff'}}>
              <span>{r.rank} {r.name}</span><span>{r.score}</span>
            </div>
          );
        })}
        {source && <div style={{fontSize: 14, color: '#9e8cc9', textAlign: 'center', marginTop: 16}}>{source}</div>}
      </div>
    </AbsoluteFill>
  );
};

export const CommentCTA: React.FC<{at: number; question: string; typed?: string}> = ({at: s0, question, typed = 'COMENTA: '}) => {
  const f = useCurrentFrame(); const d = at(f, s0); if (d < 0) return null;
  const s = spring({frame: d, fps: FPS, config: {damping: 12}});
  const n = Math.max(0, Math.floor((d - 15) / 3));
  return (
    <AbsoluteFill style={{fontFamily: PX, color: '#fff'}}>
      <div style={{position: 'absolute', top: 360, left: 90, right: 90, border: '6px solid #fff', background: '#1a0d33', padding: 30, textAlign: 'center', fontSize: 40, lineHeight: 1.5, transform: `scale(${s})`, boxShadow: '10px 10px 0 #000'}}>{question}</div>
      <div style={{position: 'absolute', bottom: 300, left: 140, right: 140, border: '4px solid #58B7FF', background: '#0d0620', padding: '16px 20px', fontSize: 24, color: '#58B7FF'}}>{typed.slice(0, n)}{Math.floor(d / 10) % 2 ? '█' : ''}</div>
    </AbsoluteFill>
  );
};
