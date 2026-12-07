// Capas 2D encima del 3D: subtítulos, palabra-golpe, tarjetas de app, efectos de cámara.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, spring, interpolate, Img, staticFile} from 'remotion';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/800.css';
import '@fontsource/archivo-black/400.css';
import {FPS, PAL, Word, rng, clamp01} from './core';

// --- Subtítulo estilo sketch (referencias v0/v5/v6): frase completa, chica, blanca, arriba-centro.
export type Line = {text: string; s: number; e: number};
export const SkitSubs: React.FC<{lines: Line[]; top?: number; size?: number}> = ({lines, top = 0.27, size = 46}) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const l = lines.find((x) => t >= x.s && t < x.e);
  if (!l) return null;
  return (
    <AbsoluteFill style={{alignItems: 'center', top: `${top * 100}%`, height: 'auto', padding: '0 110px'}}>
      <div style={{fontFamily: 'Inter', fontWeight: 600, fontSize: size, lineHeight: 1.25, color: '#fff', textAlign: 'center', textShadow: '0 2px 10px rgba(0,0,0,.85), 0 0 2px rgba(0,0,0,.9)'}}>{l.text}</div>
    </AbsoluteFill>
  );
};

// --- Subtítulo por bloques de 1-3 palabras (referencia v4 / v1), con palabra clave en color.
export const ChunkSubs: React.FC<{words: Word[]; keys?: string[]; bottom?: number; size?: number; maxWords?: number; font?: string; keyColor?: string}> = ({
  words, keys = [], bottom = 0.2, size = 78, maxWords = 3, font = 'Archivo Black', keyColor = '#58B7FF',
}) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const chunks: Word[][] = []; let cur: Word[] = [];
  words.forEach((w, i) => {
    cur.push(w);
    const end = /[.,!?¿¡:]$/.test(w.w) || cur.length >= maxWords || (words[i + 1] && words[i + 1].s - w.e > 0.35);
    if (end) { chunks.push(cur); cur = []; }
  });
  if (cur.length) chunks.push(cur);
  const c = chunks.find((ch, i) => t >= ch[0].s - 0.05 && t < (chunks[i + 1] ? chunks[i + 1][0].s - 0.05 : ch[ch.length - 1].e + 0.4));
  if (!c) return null;
  const pop = spring({frame: f - Math.round(c[0].s * FPS), fps: FPS, config: {damping: 14, stiffness: 260}});
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: `${bottom * 100}%`}}>
      <div style={{fontFamily: font, fontSize: size, color: '#fff', textAlign: 'center', transform: `scale(${0.85 + 0.15 * pop})`, WebkitTextStroke: '3px #000', paintOrder: 'stroke fill', textShadow: '0 6px 0 rgba(0,0,0,.55)', padding: '0 60px', lineHeight: 1.05}}>
        {c.map((w, i) => {
          const clean = w.w.replace(/[.,!?¿¡:]/g, '').toLowerCase();
          const isKey = keys.some((k) => k.toLowerCase() === clean) || /^\d+$/.test(clean);
          return <span key={i} style={{color: isKey ? keyColor : '#fff', opacity: t >= w.s - 0.05 ? 1 : 0.0}}>{w.w} </span>;
        })}
      </div>
    </AbsoluteFill>
  );
};

// --- Palabra-golpe grande (referencia v6: "JUEVES"). Entra con rebote y sale.
export const Punch: React.FC<{text: string; at: number; dur?: number; color?: string; size?: number; y?: number; rotate?: number}> = ({
  text, at, dur = 1.2, color = PAL.punch, size = 150, y = 0.42, rotate = -4,
}) => {
  const f = useCurrentFrame(); const a = Math.round(at * FPS), b = Math.round((at + dur) * FPS);
  if (f < a || f > b) return null;
  const s = spring({frame: f - a, fps: FPS, config: {damping: 9, stiffness: 220}});
  const out = interpolate(f, [b - 6, b], [1, 0], {extrapolateLeft: 'clamp'});
  return (
    <AbsoluteFill style={{alignItems: 'center', top: `${y * 100}%`, height: 'auto'}}>
      <div style={{fontFamily: 'Archivo Black', fontSize: size, color, transform: `scale(${s}) rotate(${rotate}deg)`, opacity: out, WebkitTextStroke: '5px #000', paintOrder: 'stroke fill', textShadow: '0 10px 0 rgba(0,0,0,.5), 0 0 40px rgba(255,180,60,.5)', letterSpacing: 2}}>{text}</div>
    </AbsoluteFill>
  );
};

// --- Tarjeta de app (referencia v5/v6: precios, límites, chat). Entra deslizando.
export type CardRow = {label: string; sub?: string; value?: string; highlight?: boolean; bad?: boolean};
export const UICard: React.FC<{at: number; dur: number; title?: string; rows?: CardRow[]; big?: string; bigSub?: string; footer?: string; accent?: string}> = ({
  at, dur, title, rows = [], big, bigSub, footer, accent = PAL.green,
}) => {
  const f = useCurrentFrame(); const a = Math.round(at * FPS), b = Math.round((at + dur) * FPS);
  if (f < a || f > b) return null;
  const s = spring({frame: f - a, fps: FPS, config: {damping: 15, stiffness: 180}});
  const out = interpolate(f, [b - 5, b], [1, 0], {extrapolateLeft: 'clamp'});
  return (
    <AbsoluteFill style={{background: `rgba(5,6,12,${0.55 * s * out})`, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{width: 760, background: '#F6F5F2', borderRadius: 34, padding: '44px 46px', boxShadow: '0 40px 120px rgba(0,0,0,.6)', transform: `translateY(${(1 - s) * 260}px) perspective(1400px) rotateX(${(1 - s) * 18}deg) scale(${0.92 + 0.08 * s})`, opacity: out, fontFamily: 'Inter', color: '#1b1b1f'}}>
        {title && <div style={{fontSize: 28, fontWeight: 600, color: '#8a8a92', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 26}}>{title}</div>}
        {big && <div style={{textAlign: 'center', fontSize: 150, fontWeight: 800, color: PAL.red, lineHeight: 1}}>{big}</div>}
        {bigSub && <div style={{textAlign: 'center', fontSize: 40, fontWeight: 600, marginTop: 8}}>{bigSub}</div>}
        {rows.map((r, i) => {
          const rs = spring({frame: f - a - 6 - i * 5, fps: FPS, config: {damping: 16}});
          return (
            <div key={i} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: r.highlight ? `4px solid ${accent}` : '2px solid #e2e0dc', borderRadius: 20, padding: '24px 28px', marginBottom: 18, opacity: rs, transform: `translateX(${(1 - rs) * 40}px)`, background: r.highlight ? '#f0fbf5' : '#fff'}}>
              <div><div style={{fontSize: 40, fontWeight: 800, color: r.bad ? PAL.red : '#1b1b1f'}}>{r.label}</div>{r.sub && <div style={{fontSize: 27, color: '#7b7b85', marginTop: 4}}>{r.sub}</div>}</div>
              {r.value && <div style={{fontSize: 40, fontWeight: 800, color: r.highlight ? accent : r.bad ? PAL.red : '#1b1b1f'}}>{r.value}</div>}
            </div>
          );
        })}
        {footer && <div style={{fontSize: 34, fontWeight: 800, color: accent, marginTop: 10}}>{footer}</div>}
      </div>
    </AbsoluteFill>
  );
};

// --- Efectos de acabado
export const Grain: React.FC<{amount?: number}> = ({amount = 0.07}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'overlay', opacity: amount * 6}}>
      <svg width="100%" height="100%"><filter id={'g' + (f % 7)}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f % 97} /><feColorMatrix type="saturate" values="0" /></filter><rect width="100%" height="100%" filter={`url(#g${f % 7})`} opacity={0.5} /></svg>
    </AbsoluteFill>
  );
};
export const Vignette: React.FC<{strength?: number}> = ({strength = 0.55}) => (
  <AbsoluteFill style={{pointerEvents: 'none', background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,${strength}) 100%)`}} />
);
// Destello blanco/cálido en un instante (cortes de impacto)
export const Flash: React.FC<{at: number; dur?: number; color?: string; peak?: number}> = ({at, dur = 0.35, color = '#fff', peak = 0.9}) => {
  const f = useCurrentFrame(); const a = at * FPS, b = (at + dur) * FPS;
  if (f < a - 2 || f > b) return null;
  const o = interpolate(f, [a - 2, a, b], [0, peak, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{background: color, opacity: o, mixBlendMode: 'screen'}} />;
};
// Barrido con desenfoque en un corte (whip). Se pone sobre el corte.
export const Whip: React.FC<{at: number; dir?: 1 | -1}> = ({at, dir = 1}) => {
  const f = useCurrentFrame(); const a = at * FPS;
  const d = f - a; if (d < -4 || d > 4) return null;
  const k = 1 - Math.abs(d) / 4;
  return <AbsoluteFill style={{backdropFilter: `blur(${k * 26}px)`, transform: `translateX(${dir * d * 40}px)`, background: `rgba(255,255,255,${k * 0.08})`}} />;
};
// Barras de cine / letterbox opcional
export const Letterbox: React.FC<{h?: number}> = ({h = 120}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}><div style={{height: h, background: '#000'}} /><div style={{flex: 1}} /><div style={{height: h, background: '#000'}} /></AbsoluteFill>
);
// Chispas que suben (momento "perfecto", logros)
export const Sparkles: React.FC<{at: number; dur?: number; n?: number; color?: string; cx?: number; cy?: number}> = ({at, dur = 1.6, n = 40, color = '#FFD97A', cx = 0.5, cy = 0.55}) => {
  const f = useCurrentFrame(); const a = at * FPS, b = (at + dur) * FPS;
  if (f < a || f > b) return null;
  const r = rng(Math.round(at * 100)); const t = (f - a) / (b - a);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {Array.from({length: n}, (_, i) => {
        const ang = r() * Math.PI * 2, sp = 200 + r() * 500, sz = 6 + r() * 14;
        const x = cx * 1080 + Math.cos(ang) * sp * t, y = cy * 1920 + Math.sin(ang) * sp * t - 300 * t * t;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: sz, height: sz, background: color, opacity: clamp01(1 - t) , transform: `rotate(45deg)`, boxShadow: `0 0 16px ${color}`}} />;
      })}
    </AbsoluteFill>
  );
};
export {Img, staticFile};
