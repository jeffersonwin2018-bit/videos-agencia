// Capas 2D: HUD de juego, tarjetas de nivel, contadores, sellos, tarjetas-dato, subtítulos ES/EN.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, spring, interpolate} from 'remotion';
import {FPS, T, inR} from './timeline';
import subs from './subs.json';

const PX = "'Press Start 2P', monospace";
const AB = "'Archivo Black', sans-serif";
const IN = "Inter, sans-serif";
const useT = () => useCurrentFrame() / FPS;
const sp = (t: number, at: number, damping = 12, stiffness = 200) => (t < at ? 0 : spring({frame: Math.round((t - at) * FPS), fps: FPS, config: {damping, stiffness}}));
const fadeOut = (t: number, end: number, d = 0.2) => interpolate(t, [end - d, end], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const stroke = (w = 4) => ({WebkitTextStroke: `${w}px #000`, paintOrder: 'stroke fill' as const});

// ---------- HUD (zona segura: empieza en y=255)
const PIX = ['..XX....XX..', '.XXXX..XXXX.', '.XXXXXXXXXX.', 'XXXXXXXXXXXX', 'XXAAXXXXAAXX', 'XXAAXXXXAAXX', 'XXXXXPPXXXXX', '.XXXXXXXXXX.', '..XXXXXXXX..', '...XXXXXX...'];
const PixelCat: React.FC<{size?: number}> = ({size = 6}) => (
  <div style={{display: 'grid', gridTemplateColumns: `repeat(12, ${size}px)`, gap: 0, border: '4px solid #FFD23F', padding: 4, background: '#1a0d33'}}>
    {PIX.flatMap((row, y) => row.split('').map((ch, x) => <div key={`${x}-${y}`} style={{width: size, height: size, background: ch === 'X' ? '#141218' : ch === 'A' ? '#FFB020' : ch === 'P' ? '#c05a75' : 'transparent'}} />))}
  </div>
);
const levelAt = (t: number) => (t < T.l1 ? '0' : t < T.l2 ? '1' : t < T.l3 ? '2' : t < T.l4 ? '3' : t < T.l5 ? '4' : 'MAX');
const yearAt = (t: number) => (t < T.past ? '2026' : t < T.l3 ? '2021' : t < T.sold ? '2022' : t < T.today ? '2024' : t < T.l4 ? 'HOY' : t < T.l5 ? '2023' : '2026');
export const HUD: React.FC = () => {
  const t = useT(); if (t >= T.cta) return null;
  const dead = inR(t, T.go, T.no);
  const hp = dead ? 0.12 : t < T.no + 0.6 && t >= T.no ? interpolate(t, [T.no, T.no + 0.6], [0.12, 1]) : 1;
  const hpCol = dead ? (Math.floor(t * 6) % 2 ? '#ff2a3d' : '#5a0d16') : hp < 1 ? '#3dffa0' : '#4CC38A';
  const hearts = dead ? 1 : 3;
  return (
    <AbsoluteFill style={{padding: '255px 46px 0', fontFamily: PX, color: '#fff'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
        <div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
          <PixelCat />
          <div>
            <div style={{fontSize: 19, textShadow: '3px 3px 0 #000'}}>NARRADOR · LV {levelAt(t)}</div>
            <div style={{width: 250, height: 22, border: '4px solid #fff', marginTop: 10, background: '#1a0d33', boxShadow: '4px 4px 0 #000'}}>
              <div style={{width: `${hp * 100}%`, height: '100%', background: hpCol}} />
            </div>
          </div>
        </div>
        <div style={{textAlign: 'right'}}>
          <div style={{fontFamily: AB, fontSize: 22, color: '#FFD23F', ...stroke(4)}}>AÑO</div>
          <div style={{fontSize: 34, marginTop: 8, textShadow: '4px 4px 0 #000'}}>{yearAt(t)}</div>
          <div style={{fontSize: 26, marginTop: 8, color: '#ff4d6d', textShadow: '3px 3px 0 #000'}}>{'♥'.repeat(hearts)}<span style={{color: '#4a3a6a'}}>{'♥'.repeat(3 - hearts)}</span></div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- tarjeta de nivel
export const LevelCard: React.FC<{at: number; title: string; year: string; dur?: number}> = ({at, title, year, dur = 2.1}) => {
  const t = useT(); if (t < at || t > at + dur) return null;
  const s = sp(t, at, 10, 210); const r = sp(t, at + 0.2, 14);
  return (
    <AbsoluteFill style={{alignItems: 'center', top: 470, height: 'auto', opacity: fadeOut(t, at + dur)}}>
      <div style={{fontFamily: PX, fontSize: 86, color: '#fff', transform: `scale(${s})`, textShadow: '7px 7px 0 #000, 0 0 30px rgba(255,61,240,.8)'}}>{title}</div>
      <div style={{fontFamily: PX, fontSize: 36, marginTop: 26, background: '#FFD23F', color: '#2a1450', padding: '14px 26px', border: '5px solid #000', transform: `translateX(${(1 - r) * -500}px)`, boxShadow: '6px 6px 0 #000'}}>{year}</div>
    </AbsoluteFill>
  );
};

// ---------- texto grande del gancho / remate
export const BigText: React.FC<{at: number; end: number; lines: {t: string; c?: string; size?: number}[]; top?: number}> = ({at, end, lines, top = 430}) => {
  const t = useT(); if (t < at || t > end) return null;
  return (
    <AbsoluteFill style={{alignItems: 'center', top, height: 'auto', opacity: fadeOut(t, end, 0.15)}}>
      {lines.map((l, i) => {
        const s = sp(t, at + i * 0.18, 11, 230);
        return <div key={i} style={{fontFamily: AB, fontSize: l.size ?? 84, lineHeight: 1.08, color: l.c ?? '#fff', textAlign: 'center', transform: `scale(${s}) rotate(${i % 2 ? 1.5 : -1.5}deg)`, ...stroke(6), textShadow: '0 8px 0 rgba(0,0,0,.55)', padding: '0 40px'}}>{l.t}</div>;
      })}
    </AbsoluteFill>
  );
};

// ---------- etiqueta / callout
export const Callout: React.FC<{at: number; end: number; text: string; sub?: string; color?: string; top?: number; icon?: string}> = ({at, end, text, sub, color = '#3fd0ff', top = 560, icon}) => {
  const t = useT(); if (t < at || t > end) return null;
  const s = sp(t, at, 13, 220);
  return (
    <AbsoluteFill style={{alignItems: 'center', top, height: 'auto', opacity: fadeOut(t, end)}}>
      <div style={{transform: `scale(${s})`, background: 'rgba(12,6,28,.88)', border: `6px solid ${color}`, boxShadow: `8px 8px 0 #000, 0 0 40px ${color}66`, padding: '20px 34px', textAlign: 'center'}}>
        <div style={{fontFamily: AB, fontSize: 64, color, lineHeight: 1}}>{icon ? icon + ' ' : ''}{text}</div>
        {sub && <div style={{fontFamily: IN, fontWeight: 800, fontSize: 34, color: '#fff', marginTop: 12}}>{sub}</div>}
      </div>
    </AbsoluteFill>
  );
};

// ---------- contador de dinero
const fmt = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export const Counter: React.FC<{at: number; end: number; to: number; dur?: number; prefix?: string; suffix?: string; label?: string; color?: string; top?: number}> = ({at, end, to, dur = 1.6, prefix = 'US$', suffix = '', label, color = '#FFD23F', top = 560}) => {
  const t = useT(); if (t < at || t > end) return null;
  const k = interpolate(t, [at, at + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});
  const s = sp(t, at, 12); const done = t > at + dur;
  const bump = done ? 1 + 0.08 * Math.max(0, 1 - (t - at - dur) * 4) : 1;
  return (
    <AbsoluteFill style={{alignItems: 'center', top, height: 'auto', opacity: fadeOut(t, end)}}>
      {label && <div style={{fontFamily: PX, fontSize: 24, color: '#fff', background: '#1a0d33', border: '4px solid #fff', padding: '10px 16px', marginBottom: 18, transform: `scale(${s})`, boxShadow: '5px 5px 0 #000'}}>{label}</div>}
      <div style={{fontFamily: AB, fontSize: 104, color, transform: `scale(${s * bump})`, ...stroke(7), textShadow: '0 10px 0 rgba(0,0,0,.5), 0 0 50px rgba(255,200,60,.55)', whiteSpace: 'nowrap'}}>{prefix}{fmt(to * k)}</div>
      {suffix && <div style={{fontFamily: AB, fontSize: 62, color: '#fff', ...stroke(6), transform: `scale(${s})`, marginTop: -6}}>{suffix}</div>}
    </AbsoluteFill>
  );
};

// ---------- sello
export const Stamp: React.FC<{at: number; end: number; text: string; color?: string; top?: number; rot?: number}> = ({at, end, text, color = '#ff2a3d', top = 640, rot = -9}) => {
  const t = useT(); if (t < at || t > end) return null;
  const k = Math.min(1, (t - at) / 0.12); const sc = 2.4 - 1.4 * k;
  return (
    <AbsoluteFill style={{alignItems: 'center', top, height: 'auto', opacity: fadeOut(t, end) * Math.min(1, k * 1.5)}}>
      <div style={{fontFamily: AB, fontSize: 96, color, border: `10px solid ${color}`, padding: '8px 34px', transform: `scale(${sc}) rotate(${rot}deg)`, background: 'rgba(10,0,8,.55)', textShadow: '0 6px 0 rgba(0,0,0,.6)', letterSpacing: 3}}>{text}</div>
    </AbsoluteFill>
  );
};

// ---------- GAME OVER
export const GameOver: React.FC = () => {
  const t = useT(); if (t < T.go || t > T.collapse + 0.1) return null;
  const s = sp(t, T.go, 9, 260); const g = Math.floor(t * 20) % 3;
  return (
    <AbsoluteFill style={{background: `rgba(40,0,10,${0.45 * s})`, alignItems: 'center', justifyContent: 'flex-start', paddingTop: 560}}>
      <div style={{position: 'relative', fontFamily: PX, fontSize: 112, color: '#ff2a3d', transform: `scale(${s})`, textShadow: '8px 8px 0 #000'}}>
        <span style={{position: 'absolute', left: g * 6, top: -g * 4, color: '#2ee6ff', opacity: 0.6, mixBlendMode: 'screen'}}>GAME</span>GAME
      </div>
      <div style={{fontFamily: PX, fontSize: 112, color: '#ff2a3d', transform: `scale(${s})`, textShadow: '8px 8px 0 #000', marginTop: 30}}>OVER</div>
      {t > T.casi && <div style={{fontFamily: PX, fontSize: 64, color: '#FFD23F', marginTop: 50, transform: `scale(${sp(t, T.casi, 8, 260)})`, textShadow: '6px 6px 0 #000'}}>…CASI</div>}
    </AbsoluteFill>
  );
};

// ---------- ¿CONTINUAR? 9..8..7 → INSERT COIN
export const Continue: React.FC = () => {
  const t = useT();
  if (inR(t, T.sink + 0.2, T.no)) {
    const n = 9 - Math.floor((t - T.sink - 0.2) / 0.55);
    return (
      <AbsoluteFill style={{alignItems: 'center', top: 470, height: 'auto'}}>
        <div style={{background: 'rgba(10,4,24,.85)', border: '6px solid #fff', boxShadow: '10px 10px 0 #000', padding: '30px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{fontFamily: PX, fontSize: 58, color: '#fff', textShadow: '6px 6px 0 #000'}}>¿CONTINUAR?</div>
        <div style={{fontFamily: PX, fontSize: 150, color: '#ff2a3d', marginTop: 30, textShadow: '8px 8px 0 #000', transform: `scale(${1 + 0.15 * (1 - (((t - T.sink - 0.2) / 0.55) % 1))})`}}>{n}</div>
        </div>
      </AbsoluteFill>
    );
  }
  if (inR(t, T.no, T.inside + 0.4)) {
    const s = sp(t, T.no, 9, 260);
    return (
      <AbsoluteFill style={{alignItems: 'center', top: 560, height: 'auto', opacity: fadeOut(t, T.inside + 0.4)}}>
        <div style={{fontFamily: PX, fontSize: 52, color: '#2a1450', background: '#3dffa0', padding: '18px 26px', border: '6px solid #000', boxShadow: '8px 8px 0 #000', transform: `scale(${s})`}}>INSERT COIN ✓</div>
        <div style={{fontFamily: PX, fontSize: 40, color: '#3dffa0', marginTop: 30, textShadow: '5px 5px 0 #000'}}>CONTINUA</div>
      </AbsoluteFill>
    );
  }
  return null;
};

// ---------- tarjeta de datos (estilo app, legible sin audio)
export type Row = {k: string; v: string; hi?: boolean; bad?: boolean};
export const DataCard: React.FC<{at: number; end: number; title: string; rows: Row[]; foot?: string; top?: number; accent?: string}> = ({at, end, title, rows, foot, top = 430, accent = '#3dffa0'}) => {
  const t = useT(); if (t < at || t > end) return null;
  const s = sp(t, at, 15, 180);
  return (
    <AbsoluteFill style={{alignItems: 'center', top, height: 'auto', opacity: fadeOut(t, end)}}>
      <div style={{width: 900, background: '#F6F5F2', borderRadius: 30, padding: '34px 40px', boxShadow: '0 30px 90px rgba(0,0,0,.6)', transform: `translateY(${(1 - s) * 220}px) scale(${0.9 + 0.1 * s})`, fontFamily: IN, color: '#1b1b1f'}}>
        <div style={{fontSize: 30, fontWeight: 800, color: '#7a7a85', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 20}}>{title}</div>
        {rows.map((r, i) => {
          const rs = sp(t, at + 0.15 + i * 0.22, 16);
          return (
            <div key={i} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: r.hi ? `5px solid ${accent}` : '2px solid #e2e0dc', background: r.hi ? '#eafff4' : '#fff', borderRadius: 18, padding: '18px 24px', marginBottom: 14, opacity: rs, transform: `translateX(${(1 - rs) * 40}px)`}}>
              <div style={{fontSize: 36, fontWeight: 800, color: r.bad ? '#e3141b' : '#1b1b1f'}}>{r.k}</div>
              <div style={{fontSize: 40, fontWeight: 800, color: r.hi ? '#0d9c5c' : r.bad ? '#e3141b' : '#1b1b1f'}}>{r.v}</div>
            </div>
          );
        })}
        {foot && <div style={{fontSize: 22, color: '#8a8a92', marginTop: 6}}>{foot}</div>}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 7 nombres
const NAMES = ['Dario Amodei', 'Daniela Amodei', 'Jared Kaplan', 'Jack Clark', 'Tom Brown', 'Sam McCandlish', 'Chris Olah'];
export const Names: React.FC<{at: number; end: number}> = ({at, end}) => {
  const t = useT(); if (t < at || t > end) return null;
  return (
    <AbsoluteFill style={{alignItems: 'center', top: 430, height: 'auto', opacity: fadeOut(t, end, 0.15)}}>
      <div style={{background: 'rgba(12,6,28,.9)', border: '5px solid #FFD23F', padding: '22px 30px', boxShadow: '8px 8px 0 #000'}}>
        <div style={{fontFamily: PX, fontSize: 24, color: '#FFD23F', marginBottom: 14, textAlign: 'center'}}>7 COFUNDADORES</div>
        {NAMES.map((n, i) => <div key={n} style={{fontFamily: PX, fontSize: 25, color: '#fff', padding: '7px 0', opacity: t > at + i * 0.09 ? 1 : 0}}>{i + 1}. {n}</div>)}
      </div>
    </AbsoluteFill>
  );
};

// ---------- logro / objeto
export const Achievement: React.FC<{at: number; end: number; kind: string; title: string; sub?: string; color?: string; icon?: string; top?: number}> = ({at, end, kind, title, sub, color = '#FFD23F', icon, top = 470}) => {
  const t = useT(); if (t < at || t > end) return null;
  const s = sp(t, at, 11, 200);
  return (
    <AbsoluteFill style={{alignItems: 'center', top, height: 'auto', opacity: fadeOut(t, end)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, background: '#140a2a', border: `6px solid ${color}`, padding: '20px 26px', boxShadow: `8px 8px 0 #000, 0 0 50px ${color}77`, transform: `translateY(${(1 - s) * -200}px)`, maxWidth: 960}}>
        {icon ? <div style={{fontSize: 90, color, fontFamily: 'DejaVu Sans', lineHeight: 1}}>{icon}</div> : <Trophy color={color} />}
        <div>
          <div style={{fontFamily: PX, fontSize: 20, color}}>{kind}</div>
          <div style={{fontFamily: AB, fontSize: 52, color: '#fff', lineHeight: 1.05, marginTop: 10}}>{title}</div>
          {sub && <div style={{fontFamily: IN, fontWeight: 600, fontSize: 24, color: '#c9bfe8', marginTop: 8}}>{sub}</div>}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Trophy: React.FC<{color: string}> = ({color}) => (
  <div style={{width: 96, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
    <div style={{width: 84, height: 56, background: color, borderRadius: '0 0 40px 40px', border: '5px solid #000', boxShadow: 'inset -10px -8px 0 rgba(0,0,0,.18)'}} />
    <div style={{width: 18, height: 18, background: color, borderLeft: '5px solid #000', borderRight: '5px solid #000'}} />
    <div style={{width: 60, height: 16, background: color, border: '5px solid #000'}} />
  </div>
);

// ---------- CTA de comentarios
export const CommentCTA: React.FC = () => {
  const t = useT(); if (t < T.cta) return null;
  const s = sp(t, T.cta, 12); const typed = 'COMENTA: SÍ o NO';
  const n = Math.max(0, Math.floor((t - T.cta - 0.8) / 0.09));
  return (
    <AbsoluteFill style={{background: `rgba(8,3,20,${0.55 * s})`}}>
      <div style={{position: 'absolute', top: 330, left: 80, right: 80, border: '7px solid #fff', background: '#1a0d33', padding: '34px 30px', textAlign: 'center', transform: `scale(${s})`, boxShadow: '12px 12px 0 #000'}}>
        <div style={{fontFamily: PX, fontSize: 22, color: '#FFD23F', marginBottom: 22}}>PREGUNTA FINAL</div>
        <div style={{fontFamily: AB, fontSize: 60, color: '#fff', lineHeight: 1.15}}>¿Renunciarías a la empresa más famosa de tu rubro <span style={{color: '#FFD23F'}}>por una idea?</span></div>
      </div>
      <div style={{position: 'absolute', top: 900, left: 130, right: 130, border: '5px solid #58B7FF', background: '#0d0620', padding: '22px 24px', fontFamily: PX, fontSize: 30, color: '#58B7FF', opacity: s}}>
        {typed.slice(0, n)}{Math.floor(t * 3) % 2 ? '█' : ''}
      </div>
    </AbsoluteFill>
  );
};

// ---------- subtítulos: español palabra por palabra + inglés por frase
type W = {w: string; s: number; e: number};
const WORDS = subs.words as W[];
const EN = subs.en as {s: number; e: number; t: string}[];
const KEYS = ['openai', 'anthropic', 'claude', 'ftx', 'fraude', 'quiebra', 'game', 'over', 'spacex', 'amazon', 'google', 'segura', 'idea', 'renunciaron', 'historia', 'gigantes', 'condenado', 'no'];
const CHUNKS: W[][] = (() => {
  const out: W[][] = []; let cur: W[] = [];
  WORDS.forEach((w, i) => {
    cur.push(w);
    const nx = WORDS[i + 1];
    const end = /[.,!?:…]$/.test(w.w) || cur.length >= 3 || cur.map((x) => x.w).join(' ').length > 15 || (nx && nx.s - w.e > 0.35);
    if (end) { out.push(cur); cur = []; }
  });
  if (cur.length) out.push(cur);
  return out;
})();
export const Subs: React.FC = () => {
  const t = useT();
  const ci = CHUNKS.findIndex((c, i) => t >= c[0].s - 0.04 && t < (CHUNKS[i + 1] ? Math.min(CHUNKS[i + 1][0].s - 0.04, c[c.length - 1].e + 0.6) : c[c.length - 1].e + 1.2));
  const c = ci >= 0 ? CHUNKS[ci] : null;
  const en = EN.find((x) => t >= x.s - 0.04 && t < x.e);
  const pop = c ? spring({frame: Math.round((t - c[0].s) * FPS), fps: FPS, config: {damping: 14, stiffness: 300}}) : 0;
  return (
    <AbsoluteFill>
      {c && (() => {
        const len = c.map((w) => w.w).join(' ').length;
        const fs = Math.min(86, Math.floor(980 / (len * 0.74)));
        return (
          <div style={{position: 'absolute', top: 1200, left: 30, right: 30, display: 'flex', justifyContent: 'center', gap: fs * 0.42, whiteSpace: 'nowrap', fontFamily: AB, fontSize: fs, lineHeight: 1.05, transform: `scale(${0.86 + 0.14 * pop})`, ...stroke(9), textShadow: '0 7px 0 rgba(0,0,0,.6)'}}>
            {c.map((w, i) => {
              const clean = w.w.replace(/[.,!?¿¡:…]/g, '').toLowerCase();
              const active = t >= w.s - 0.03 && t < w.e + 0.05;
              const key = /\d/.test(w.w) || KEYS.includes(clean);
              const said = t >= w.s - 0.03;
              return <span key={i} style={{color: active ? '#FFD23F' : key ? '#58E1FF' : '#fff', opacity: said ? 1 : 0.35, display: 'inline-block'}}>{w.w.toUpperCase()}</span>;
            })}
          </div>
        );
      })()}
      {en && (
        <div style={{position: 'absolute', top: 1345, left: 70, right: 70, textAlign: 'center'}}>
          <span style={{fontFamily: IN, fontWeight: 700, fontSize: 40, lineHeight: 1.3, color: '#E8F4FF', background: 'rgba(8,4,20,.72)', padding: '6px 16px', borderRadius: 10, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>
            <span style={{color: '#58B7FF', fontSize: 26, fontWeight: 800, marginRight: 10, verticalAlign: 'middle'}}>EN</span>{en.t}
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- acabado
export const Finish: React.FC<{cuts: number[]; flashes: number[]}> = ({cuts, flashes}) => {
  const f = useCurrentFrame();
  const fl = flashes.map((a) => { const d = f - a * FPS; return d >= -1 && d < 9 ? interpolate(d, [-1, 0, 9], [0, 0.42, 0]) : 0; }).reduce((x, y) => Math.max(x, y), 0);
  const wp = cuts.map((a) => { const d = f - a * FPS; return Math.abs(d) <= 3 ? 1 - Math.abs(d) / 4 : 0; }).reduce((x, y) => Math.max(x, y), 0);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {wp > 0 && <AbsoluteFill style={{backdropFilter: `blur(${wp * 18}px)`, background: `rgba(255,61,240,${wp * 0.08})`}} />}
      {fl > 0 && <AbsoluteFill style={{background: '#fff', opacity: fl, mixBlendMode: 'screen'}} />}
      <AbsoluteFill style={{background: 'repeating-linear-gradient(0deg, rgba(0,0,0,.10) 0px, rgba(0,0,0,.10) 2px, transparent 2px, transparent 5px)'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 50%, rgba(0,0,0,.55) 100%)'}} />
    </AbsoluteFill>
  );
};
