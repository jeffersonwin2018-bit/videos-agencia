"""Genera la librería de efectos de sonido del kit (sin descargar nada).
Uso: python3 tools/sfx.py public/sfx
"""
import sys, os, numpy as np, wave

SR = 44100
out = sys.argv[1] if len(sys.argv) > 1 else 'public/sfx'
os.makedirs(out, exist_ok=True)
rng = np.random.default_rng(1)

def save(name, x, stereo=True):
    x = np.clip(x / (np.max(np.abs(x)) + 1e-9) * 0.89, -1, 1)
    if stereo and x.ndim == 1: x = np.stack([x, x], 1)
    with wave.open(os.path.join(out, name + '.wav'), 'w') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())

def t(d): return np.arange(int(round(SR * d))) / SR
def env(d, a=0.005, r=None):
    n = int(round(SR * d)); e = np.ones(n); na = max(1, int(a * SR)); e[:na] = np.linspace(0, 1, na)
    r = r or d - a; nr = int(r * SR); e[-nr:] *= np.linspace(1, 0, nr) ** 2; return e
def lowpass(x, k):
    k = max(1, int(k)); return np.convolve(x, np.ones(k) / k, mode='same')

# whoosh: ruido filtrado con barrido
d = 0.45; n = rng.normal(size=int(SR * d)); sw = np.sin(np.linspace(0, np.pi, len(n)))
w = lowpass(n, 18) * sw ** 2 + lowpass(n, 6) * sw ** 6 * 0.4
save('whoosh', w)
# hit: golpe grave + click
tt = t(0.6); f = 120 * np.exp(-tt * 9) + 45
save('hit', np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 6) + rng.normal(size=len(tt)) * np.exp(-tt * 60) * 0.3)
# pop (aparece texto / tarjeta)
tt = t(0.12); save('pop', np.sin(2 * np.pi * (900 - 4000 * tt) * tt) * np.exp(-tt * 40))
# blip 8-bit (arena)
tt = t(0.16); save('blip', np.sign(np.sin(2 * np.pi * np.where(tt < 0.07, 880, 1320) * tt)) * env(0.16, 0.002, 0.08) * 0.5)
# coin / estrella 8-bit
tt = t(0.35); save('coin', np.sign(np.sin(2 * np.pi * np.where(tt < 0.08, 988, 1319) * tt)) * env(0.35, 0.002, 0.25) * 0.5)
# power-up (arpegio cuadrado ascendente)
notes = [523, 659, 784, 1047, 1319]; seg = []
for nn in notes: tt = t(0.07); seg.append(np.sign(np.sin(2 * np.pi * nn * tt)) * 0.4)
x = np.concatenate(seg); save('powerup', x * env(len(x) / SR, 0.002, 0.1))
# beam / hadoken: barrido de onda + ruido
tt = t(0.9); fr = 200 + 900 * tt
save('beam', (np.sin(2 * np.pi * np.cumsum(fr) / SR) * 0.6 + lowpass(rng.normal(size=len(tt)), 4) * 0.5) * env(0.9, 0.02, 0.5))
# riser (tensión antes de un golpe)
tt = t(1.5); fr = 150 + 700 * tt ** 2
save('riser', (np.sin(2 * np.pi * np.cumsum(fr) / SR) * 0.4 + lowpass(rng.normal(size=len(tt)), 12) * tt) * (tt / 1.5) ** 2)
# sparkle / logro
x = np.zeros(int(SR * 1.2))
for i, nn in enumerate([1568, 2093, 2637, 3136]):
    s = int(i * 0.06 * SR); tt = t(1.2 - i * 0.06); x[s:s + len(tt)] += np.sin(2 * np.pi * nn * tt) * np.exp(-tt * 5)
save('sparkle', x)
# glitch
g = np.concatenate([np.sign(np.sin(2 * np.pi * rng.uniform(100, 2000) * t(0.03))) * rng.uniform(.3, 1) for _ in range(10)])
save('glitch', g * 0.5)
# pad musical (cama suave, 30 s, acordes lentos Am-F-C-G)
d = 30; tt = t(d); bed = np.zeros_like(tt)
chords = [[220, 261.6, 329.6], [174.6, 220, 261.6], [261.6, 329.6, 392], [196, 246.9, 293.7]]
for k in range(int(d / 3.75)):
    a, b = int(k * 3.75 * SR), int(min(d, (k + 1) * 3.75 + 0.6) * SR)
    ts = np.arange(b - a) / SR; e = np.minimum(1, ts / 1.2) * np.minimum(1, (ts[::-1]) / 1.0)
    for fq in chords[k % 4]:
        bed[a:b] += (np.sin(2 * np.pi * fq * ts) + 0.3 * np.sin(2 * np.pi * fq * 2.003 * ts)) * e
save('pad', lowpass(bed, 6))
print('sfx ok ->', out, sorted(os.listdir(out)))
# --- extras para historias por niveles
# campana de bolsa (opening bell): parciales inarmónicos con decaimiento largo
tt = t(2.2); x = sum(a * np.sin(2 * np.pi * f0 * tt) * np.exp(-tt * d) for f0, a, d in [(830, 1, 1.6), (1660, .5, 2.4), (2290, .35, 3), (3120, .2, 4), (415, .4, 1.2)])
save('bell', x)
# game over: escala descendente cuadrada
seg = []
for nn in [659, 587, 523, 440, 392, 330, 262]: tt = t(0.11); seg.append(np.sign(np.sin(2 * np.pi * nn * tt)) * 0.45)
x = np.concatenate(seg); save('gameover', x * env(len(x) / SR, 0.002, 0.3))
# derrumbe: ruido grave con golpes
tt = t(1.8); n = lowpass(rng.normal(size=len(tt)), 60) * np.exp(-tt * 1.6)
for k in range(6):
    s0 = int(k * 0.22 * SR); tk = t(0.5); n[s0:s0 + len(tk)] += np.sin(2 * np.pi * (70 - 30 * tk) * tk) * np.exp(-tk * 9) * 0.8
save('rumble', n)
# tick de cuenta regresiva
tt = t(0.09); save('tick', np.sign(np.sin(2 * np.pi * 1200 * tt)) * np.exp(-tt * 30) * 0.5)
# tecleo
x = np.zeros(int(SR * 1.6))
for k in range(14):
    s0 = int((k * 0.11 + rng.uniform(0, .03)) * SR); tk = t(0.03); x[s0:s0 + len(tk)] += rng.normal(size=len(tk)) * np.exp(-tk * 200)
save('type', x)
# sello / stamp
tt = t(0.35); save('stamp', np.sin(2 * np.pi * (90 - 40 * tt) * tt) * np.exp(-tt * 14) + lowpass(rng.normal(size=len(tt)), 3) * np.exp(-tt * 40) * .6)
# caja registradora / cash
x = np.zeros(int(SR * 0.7)); tk = t(0.05); x[:len(tk)] += rng.normal(size=len(tk)) * np.exp(-tk * 90)
for i, nn in enumerate([2093, 2637]):
    s0 = int((0.05 + i * 0.07) * SR); tk = t(0.55); x[s0:s0 + len(tk)] += np.sin(2 * np.pi * nn * tk) * np.exp(-tk * 7) * 0.6
save('cash', x)
# boom grave (drop / impacto grande)
tt = t(1.4); save('boom', np.sin(2 * np.pi * np.cumsum(55 * np.exp(-tt * 1.5) + 30) / SR) * np.exp(-tt * 2.5) + lowpass(rng.normal(size=len(tt)), 30) * np.exp(-tt * 6) * .5)
print('extras ok')
# --- extras cinematográficos (video "leer código")
def reverb(x, dur=1.6, mix=0.35):
    n = int(SR * dur); ir = lowpass(rng.normal(size=n), 8) * np.exp(-np.arange(n) / SR * 4)
    w = np.convolve(x, ir)[:len(x) + n]
    y = np.concatenate([x, np.zeros(n)])[:len(w)]; return y + w * mix / (np.max(np.abs(w)) + 1e-9) * np.max(np.abs(x))
# braam: metal grave de tráiler
tt = t(2.6); ph = lambda f0: (np.cumsum(np.full(len(tt), f0)) / SR) % 1 * 2 - 1
x = (ph(55) + ph(55.4) * .8 + ph(110.3) * .5 + ph(82.4) * .4); x = np.tanh(lowpass(x, 14) * 2.5)
save('braam', reverb(x * np.minimum(1, tt / 0.08) * np.exp(-tt * 1.1)))
# impacto profundo con cola
tt = t(1.2); x = np.sin(2 * np.pi * np.cumsum(70 * np.exp(-tt * 5) + 32) / SR) * np.exp(-tt * 3.5) + lowpass(rng.normal(size=len(tt)), 20) * np.exp(-tt * 12) * .7
save('impact', reverb(x, 1.8, .5))
# sub drop
tt = t(1.3); save('subdrop', np.sin(2 * np.pi * np.cumsum(95 * np.exp(-tt * 2.2) + 28) / SR) * np.exp(-tt * 1.8))
# alarma de producción (dos tonos)
tt = t(1.7); fr = np.where((tt // 0.21) % 2 == 0, 880, 640)
save('alarm', lowpass(np.sign(np.sin(2 * np.pi * np.cumsum(fr) / SR)), 5) * 0.6 * env(1.7, 0.01, 0.3))
# rebobinado de cinta
tt = t(1.1); fr = 300 + 2600 * tt ** 1.5 + 200 * np.sin(2 * np.pi * 23 * tt)
save('rewind', (np.sin(2 * np.pi * np.cumsum(fr) / SR) * .35 + lowpass(rng.normal(size=len(tt)), 3) * .5 * (0.5 + 0.5 * np.sin(2 * np.pi * 31 * tt))) * env(1.1, .02, .15))
# escáner sci-fi
tt = t(1.3); fr = 400 + 2000 * tt / 1.3
save('scan', (np.sin(2 * np.pi * np.cumsum(fr) / SR) * (0.6 + 0.4 * np.sin(2 * np.pi * 18 * tt)) + lowpass(rng.normal(size=len(tt)), 5) * .15) * env(1.3, .05, .4))
# tecleo rápido (IA escribiendo)
x = np.zeros(int(SR * 1.4))
for k in range(38):
    s0 = int((k * 0.034 + rng.uniform(0, .012)) * SR); tk = t(0.022); x[s0:s0 + len(tk)] += rng.normal(size=len(tk)) * np.exp(-tk * 260) * rng.uniform(.5, 1)
save('keys', x)
# barrido inverso (swell antes de un corte)
tt = t(1.1); save('swell', lowpass(rng.normal(size=len(tt)), 4) * (tt / 1.1) ** 3)
# error / denegado
tt = t(0.4); save('error', lowpass(np.sign(np.sin(2 * np.pi * 110 * tt)) + np.sign(np.sin(2 * np.pi * 116 * tt)), 4) * env(0.4, .005, .1) * .5)
# acierto suave
tt = t(0.9); save('ding', (np.sin(2 * np.pi * 1318.5 * tt) + .6 * np.sin(2 * np.pi * 1975.5 * tt)) * np.exp(-tt * 5))
print('cine ok')
