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
# lluvia (loop 20 s)
d = 20; n = rng.normal(size=SR * d); r = lowpass(n, 3) - lowpass(n, 40) * 0.7
drops = np.zeros_like(n); idx = rng.integers(0, len(n) - 400, 900)
for i in idx: drops[i:i + 400] += np.sin(2 * np.pi * rng.uniform(2000, 5000) * t(400 / SR)) * np.exp(-t(400 / SR) * 120) * rng.uniform(.05, .3)
save('rain', r * 0.6 + drops)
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
