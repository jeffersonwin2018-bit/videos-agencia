// Capas 2D cinematográficas: títulos, capítulos, dato compartible, notificación, rebobinado, subtítulos ES/EN y acabado.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, spring, interpolate} from 'remotion';
import {FPS, T, inR, p01} from './timeline';
import {CODE, EXPLAIN} from './code';
import subs from './subs.json';

const AN = "Anton, 'Archivo Black', sans-serif";
const AB = "'Archivo Black', sans-serif";
const MONO = "'JetBrains Mono', monospace";
const IN = 'Inter, sans-serif';
const AMBER = '#FFC24A';
const RED = '#FF3B4E';
const CYAN = '#58E1FF';
const GREEN = '#3DFF95';
const useT = () => useCurrentFrame() / FPS;
const sp = (t: number, at: number, damping = 14, stiffness = 180) => (t < at ? 0 : spring({frame: Math.round((t - at) * FPS), fps: FPS, config: {damping, stiffness}}));
const fadeOut = (t: number, end: number, d = 0.18) => interpolate(t, [end - d, end], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const shadow = '0 6px 30px rgba(0,0,0,.85), 0 2px 0 rgba(0,0,0,.9)';

// ---------- título de cine (aparece con desenfoque y tracking)
type Ln = {t: string; c?: string; size?: number; hi?: string[]};
export const Title: React.FC<{at: number; end: number; lines: Ln[]; top?: number; instant?: boolean}> = ({at, end, lines, top = 360, instant}) => {
  const t = useT();
  if (!inR(t, at, end)) return null;
  const o = fadeOut(t, end);
  return (
    <AbsoluteFill style={{top, alignItems: 'center', justifyContent: 'flex-start', opacity: o}}>
      {lines.map((l, i) => {
        const k = instant && i === 0 ? 1 : p01(t, at + i * 0.12, at + i * 0.12 + 0.35);
        const size = l.size ?? 120;
        return (
          <div key={i} style={{fontFamily: AN, fontSize: size, lineHeight: 1.0, color: l.c ?? '#F4F1EA', letterSpacing: `${0.02 + (1 - k) * 0.18}em`, textAlign: 'center', filter: `blur(${(1 - k) * 14}px)`, opacity: k, transform: `scale(${1.08 - 0.08 * k})`, textShadow: shadow, whiteSpace: 'nowrap'}}>
            {l.hi ? l.t.split(' ').map((w, j) => <span key={j} style={{color: l.hi!.includes(w) ? AMBER : undefined}}>{j ? ' ' : ''}{w}</span>) : l.t}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- capítulo (arriba, dentro de la zona segura)
const CH: [number, number, string, string][] = [
  [T.ai, T.vera, '01', 'EL PROBLEMA'], [T.vera, T.cheap, '02', 'LA PRUEBA'], [T.cheap, T.reader, '03', 'EL COSTO'],
  [T.reader, T.reverse, '04', 'LA DIFERENCIA'], [T.reverse, T.rem1, '05', 'EL MÉTODO'], [T.rem1, T.cta, '06', 'LA REGLA'],
];
export const Chapter: React.FC = () => {
  const t = useT();
  const c = CH.find(([a, b]) => inR(t, a, b));
  if (!c) return null;
  const k = p01(t, c[0], c[0] + 0.4);
  return (
    <div style={{position: 'absolute', top: 262, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, opacity: k * fadeOut(t, c[1]), fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: '0.28em', color: '#cfd8e6', textShadow: shadow}}>
      <span style={{color: AMBER}}>{c[2]}</span>
      <span style={{width: 70 * k, height: 2, background: 'rgba(255,255,255,.55)'}} />
      <span>{c[3]}</span>
    </div>
  );
};

// ---------- cronómetro: la IA escribe
export const Stopwatch: React.FC = () => {
  const t = useT();
  if (!inR(t, T.ai + 0.3, T.problem - 0.05)) return null;
  const el = Math.min(t - (T.ai + 0.4), 2.6);
  const done = t > T.ai + 3.0;
  const k = sp(t, T.ai + 0.3);
  return (
    <div style={{position: 'absolute', top: 360, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: k * fadeOut(t, T.problem - 0.05)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '18px 34px', borderRadius: 18, background: 'rgba(6,14,24,.72)', border: `2px solid ${done ? GREEN : CYAN}`, boxShadow: `0 0 40px ${done ? GREEN : CYAN}55`}}>
        <span style={{width: 18, height: 18, borderRadius: 9, background: done ? GREEN : CYAN, opacity: done ? 1 : 0.4 + 0.6 * Math.abs(Math.sin(t * 9))}} />
        <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 40, color: '#e6f3ff', letterSpacing: '0.06em'}}>{done ? 'IA · LISTO' : 'IA ESCRIBIENDO'}</span>
        <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 52, color: done ? GREEN : CYAN}}>{Math.max(0, el).toFixed(1)}s</span>
      </div>
    </div>
  );
};

// ---------- el dato compartible: 45 de cada 100
export const Stat45: React.FC = () => {
  const t = useT();
  if (!inR(t, T.vera + 0.2, T.cheap)) return null;
  const o = fadeOut(t, T.cheap);
  const n = Math.round(45 * p01(t, T.n45 + 0.15, T.n45 + 0.15 + 44 * 0.048, (x) => x));
  const showN = t >= T.n45;
  const k1 = sp(t, T.vera + 0.2);
  return (
    <AbsoluteFill style={{top: 300, alignItems: 'center', justifyContent: 'flex-start', opacity: o}}>
      {!showN ? (
        <div style={{opacity: k1, textAlign: 'center'}}>
          <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 34, letterSpacing: '0.3em', color: '#cfd8e6', textShadow: shadow}}>VERACODE PROBÓ</div>
          <div style={{fontFamily: AN, fontSize: 150, color: '#F4F1EA', lineHeight: 1.0, textShadow: shadow}}>+100 IAs</div>
        </div>
      ) : (
        <div style={{textAlign: 'center', transform: `scale(${0.9 + 0.1 * sp(t, T.n45)})`}}>
          <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 14, textShadow: shadow}}>
            <span style={{fontFamily: AN, fontSize: 230, lineHeight: 0.95, color: RED}}>{n}</span>
            <span style={{fontFamily: AN, fontSize: 96, color: '#F4F1EA'}}>DE 100</span>
          </div>
          <div style={{fontFamily: AB, fontSize: 44, color: '#F4F1EA', marginTop: 4, textShadow: shadow}}>respuestas con una</div>
          <div style={{display: 'inline-block', marginTop: 10, padding: '6px 20px', background: RED, color: '#14040a', fontFamily: AB, fontSize: 50, transform: 'rotate(-1.5deg)'}}>FALLA DE SEGURIDAD</div>
          <div style={{fontFamily: IN, fontWeight: 600, fontSize: 25, color: 'rgba(230,238,250,.8)', marginTop: 18, textShadow: shadow}}>Fuente: Veracode, GenAI Code Security Report (2025) · 80 tareas, +100 modelos</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- etiqueta / sello
export const Tag: React.FC<{at: number; end: number; text: string; color?: string; top?: number; rot?: number; size?: number; solid?: boolean}> = ({at, end, text, color = RED, top = 420, rot = -3, size = 56, solid}) => {
  const t = useT();
  if (!inR(t, at, end)) return null;
  const k = sp(t, at, 10, 260);
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: Math.min(1, k * 1.5) * fadeOut(t, end)}}>
      <div style={{fontFamily: AB, fontSize: size, padding: '8px 26px', color: solid ? '#0b0b0f' : color, background: solid ? color : 'rgba(6,8,14,.6)', border: `5px solid ${color}`, borderRadius: 10, transform: `rotate(${rot}deg) scale(${1.6 - 0.6 * k})`, boxShadow: `0 0 40px ${color}66`, whiteSpace: 'nowrap'}}>{text}</div>
    </div>
  );
};

// ---------- notificación del cliente (producción)
export const Notif: React.FC = () => {
  const t = useT();
  if (!inR(t, T.prod + 0.35, T.reverse)) return null;
  const k = sp(t, T.prod + 0.35, 13, 200);
  const shake = Math.sin(t * 60) * 6 * Math.max(0, 1 - (t - T.prod - 0.35) * 2);
  return (
    <div style={{position: 'absolute', top: 300 - (1 - k) * 160, left: 70, right: 70, opacity: k * fadeOut(t, T.reverse), transform: `translateX(${shake}px)`}}>
      <div style={{background: 'rgba(28,30,38,.92)', borderRadius: 34, padding: '24px 30px', boxShadow: '0 20px 60px rgba(0,0,0,.6)', border: '1px solid rgba(255,255,255,.08)'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: IN, fontWeight: 700, fontSize: 28, color: 'rgba(235,235,245,.6)'}}>
          <span style={{width: 46, height: 46, borderRadius: 12, background: GREEN, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#05140b', fontFamily: AB, fontSize: 26}}>C</span>
          CLIENTE <span style={{marginLeft: 'auto'}}>ahora</span>
        </div>
        <div style={{fontFamily: IN, fontWeight: 800, fontSize: 42, color: '#fff', marginTop: 12}}>¿Por qué no funciona el pago?</div>
        <div style={{fontFamily: IN, fontWeight: 600, fontSize: 32, color: 'rgba(235,235,245,.75)', marginTop: 4}}>Los clientes no pueden comprar.</div>
      </div>
      <div style={{display: 'flex', justifyContent: 'center', marginTop: 30}}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 40, color: RED, letterSpacing: '0.2em', textShadow: `0 0 20px ${RED}`, opacity: 0.6 + 0.4 * Math.abs(Math.sin(t * 8))}}>● PRODUCCIÓN · ERROR 500</div>
      </div>
    </div>
  );
};

// ---------- rebobinado VHS
export const Rewind: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (!inR(t, T.reverse, T.take)) return null;
  const o = fadeOut(t, T.take, 0.25);
  const band = ((t - T.reverse) * 1300) % 2100 - 100;
  return (
    <AbsoluteFill style={{opacity: o, pointerEvents: 'none'}}>
      <AbsoluteFill style={{background: 'repeating-linear-gradient(0deg, rgba(255,255,255,.05) 0 2px, transparent 2px 6px)', mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', top: band, left: 0, right: 0, height: 90, background: 'linear-gradient(180deg, transparent, rgba(255,255,255,.14), rgba(80,200,255,.12), transparent)', transform: `translateX(${(f % 3) * 6}px)`}} />
      <div style={{position: 'absolute', top: 300, left: 70, fontFamily: MONO, fontWeight: 800, fontSize: 64, color: '#fff', textShadow: `4px 0 0 ${RED}, -4px 0 0 ${CYAN}`, letterSpacing: '0.08em'}}>◄◄ REW</div>
      <div style={{position: 'absolute', top: 420, left: 0, right: 0, textAlign: 'center', fontFamily: AN, fontSize: 150, color: '#F4F1EA', textShadow: `5px 0 0 ${RED}88, -5px 0 0 ${CYAN}88, ${shadow}`}}>AL REVÉS</div>
    </AbsoluteFill>
  );
};

// ---------- explicación línea por línea
export const Explain: React.FC = () => {
  const t = useT();
  if (!inR(t, T.explain, T.cant)) return null;
  const seg = (T.cant - T.explain) / EXPLAIN.length;
  const i = Math.min(EXPLAIN.length - 1, Math.floor((t - T.explain) / seg));
  const e = EXPLAIN[i];
  const k = sp(t, T.explain + i * seg, 14, 260);
  return (
    <div style={{position: 'absolute', top: 330, left: 60, right: 60, opacity: fadeOut(t, T.cant)}}>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: '0.24em', color: '#cfd8e6', textAlign: 'center', textShadow: shadow, marginBottom: 14}}>LÍNEA {e.line + 1} DE {CODE.length}</div>
      <div style={{background: 'rgba(6,10,18,.94)', border: `2px solid ${AMBER}`, borderRadius: 16, padding: '20px 26px', transform: `translateY(${(1 - k) * 30}px)`, opacity: k, boxShadow: `0 0 40px ${AMBER}33`}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34, color: '#d9e2f2', whiteSpace: 'pre'}}>{CODE[e.line].trim()}</div>
        <div style={{fontFamily: AB, fontSize: 50, color: AMBER, marginTop: 10}}>→ {e.text}</div>
      </div>
    </div>
  );
};

// ---------- CTA
export const CTA: React.FC = () => {
  const t = useT();
  if (t < T.cta) return null;
  const k = sp(t, T.cta, 14, 160);
  const typed = 'SENTIDO o EXCUSA';
  const n = Math.floor(Math.max(0, t - T.cta - 0.9) * 14);
  return (
    <div style={{position: 'absolute', top: 330, left: 70, right: 70, opacity: k, transform: `translateY(${(1 - k) * 40}px)`}}>
      <div style={{fontFamily: AN, fontSize: 92, lineHeight: 1.02, color: '#F4F1EA', textAlign: 'center', textShadow: shadow}}>¿TIENE SENTIDO</div>
      <div style={{fontFamily: AN, fontSize: 92, lineHeight: 1.02, color: AMBER, textAlign: 'center', textShadow: shadow}}>O ES UNA EXCUSA?</div>
      <div style={{marginTop: 30, background: 'rgba(8,10,16,.85)', border: '2px solid rgba(255,255,255,.18)', borderRadius: 18, padding: '18px 24px', display: 'flex', alignItems: 'center', gap: 14}}>
        <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: 'rgba(230,238,250,.6)'}}>Comenta:</span>
        <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 36, color: '#fff'}}>{typed.slice(0, n)}</span>
        <span style={{width: 4, height: 40, background: '#fff', opacity: Math.floor(t * 3) % 2}} />
        <span style={{marginLeft: 'auto', fontFamily: AB, fontSize: 28, color: '#0b0b0f', background: AMBER, borderRadius: 10, padding: '6px 14px'}}>DISCÚTEMELO</span>
      </div>
    </div>
  );
};

// ---------- subtítulos: español palabra por palabra + inglés por frase
type W = {w: string; s: number; e: number};
const WORDS = subs.words as W[];
const EN = subs.en as {s: number; e: number; t: string}[];
const KEYS = ['leer', 'código', 'ia', 'bien', 'veracode', 'seguridad', 'barato', 'revisar', 'error', 'cliente', 'copia', 'producción', 'revés', 'línea', 'explicar', 'entiendes', 'tuyo', 'escribir', 'programador', 'excusa', 'discútemelo', 'programar'];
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
          <div style={{position: 'absolute', top: 1200, left: 30, right: 30, display: 'flex', justifyContent: 'center', gap: fs * 0.42, whiteSpace: 'nowrap', fontFamily: AB, fontSize: fs, lineHeight: 1.05, transform: `scale(${0.86 + 0.14 * pop})`, WebkitTextStroke: '9px #000', paintOrder: 'stroke fill', textShadow: '0 7px 0 rgba(0,0,0,.6)'}}>
            {c.map((w, i) => {
              const clean = w.w.replace(/[.,!?¿¡:…]/g, '').toLowerCase();
              const active = t >= w.s - 0.03 && t < w.e + 0.05;
              const key = /\d/.test(w.w) || KEYS.includes(clean);
              const said = t >= w.s - 0.03;
              return <span key={i} style={{color: active ? '#FFD23F' : key ? CYAN : '#fff', opacity: said ? 1 : 0.35, display: 'inline-block'}}>{w.w.toUpperCase()}</span>;
            })}
          </div>
        );
      })()}
      {en && (
        <div style={{position: 'absolute', top: 1345, left: 70, right: 70, textAlign: 'center'}}>
          <span style={{fontFamily: IN, fontWeight: 700, fontSize: 40, lineHeight: 1.3, color: '#E8F4FF', background: 'rgba(4,6,12,.72)', padding: '6px 16px', borderRadius: 10, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>
            <span style={{color: '#58B7FF', fontSize: 26, fontWeight: 800, marginRight: 10, verticalAlign: 'middle'}}>EN</span>{en.t}
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- acabado de cine: grano, viñeta, aberración en los cortes, destellos, alarma roja
export const Finish: React.FC<{cuts: number[]; flashes: number[]}> = ({cuts, flashes}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const fl = flashes.map((a) => { const d = f - a * FPS; return d >= -1 && d < 8 ? interpolate(d, [-1, 0, 8], [0, 0.4, 0]) : 0; }).reduce((x, y) => Math.max(x, y), 0);
  const ab = cuts.map((a) => { const d = f - a * FPS; return d >= 0 && d < 4 ? 1 - d / 4 : 0; }).reduce((x, y) => Math.max(x, y), 0);
  const alarm = inR(t, T.prod, T.reverse) ? 0.18 + 0.14 * Math.max(0, Math.sin(t * 7)) : 0;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {ab > 0 && <>
        <AbsoluteFill style={{background: RED, opacity: ab * 0.07, transform: `translateX(${ab * 10}px)`, mixBlendMode: 'screen'}} />
        <AbsoluteFill style={{background: CYAN, opacity: ab * 0.07, transform: `translateX(${-ab * 10}px)`, mixBlendMode: 'screen'}} />
      </>}
      {alarm > 0 && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 35%, #ff1030 120%)', opacity: alarm * 2.2}} />}
      {fl > 0 && <AbsoluteFill style={{background: '#fff', opacity: fl, mixBlendMode: 'screen'}} />}
      {/* gradación: sombras frías, luces cálidas */}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,40,70,.22) 0%, transparent 30%, transparent 70%, rgba(40,20,0,.18) 100%)', mixBlendMode: 'soft-light'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 45%, rgba(0,0,0,.62) 100%)'}} />
      {/* grano de película */}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 0.11, mixBlendMode: 'overlay'}}>
        <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 97} stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};
