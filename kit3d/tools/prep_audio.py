"""Prepara la voz para el render.
- Convierte a WAV 48k, normaliza (loudnorm -14 LUFS, bueno para redes).
- Transcribe con whisper (tiempos por palabra) -> words.json
- Calcula la amplitud por frame (para mover bocas) -> amp.json
- Opcional: --pitch "s-e:factor,..." sube/baja el tono de tramos (voz de mascota/robot con tu propia voz).
Uso: python3 tools/prep_audio.py voz.mp3 public/ [--model /root/models/whisper-small] [--pitch 3.2-5.0:1.25]
"""
import sys, json, subprocess, argparse, numpy as np

ap = argparse.ArgumentParser(); ap.add_argument('src'); ap.add_argument('outdir')
ap.add_argument('--model', default='/root/models/whisper-small'); ap.add_argument('--pitch', default='')
ap.add_argument('--fps', type=int, default=30); ap.add_argument('--start', type=float, default=0); ap.add_argument('--end', type=float, default=0)
a = ap.parse_args()
out = a.outdir.rstrip('/')
trim = ['-ss', str(a.start)] + (['-to', str(a.end)] if a.end else [])
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', *trim, '-i', a.src, '-af', 'highpass=f=70,afftdn=nf=-25,loudnorm=I=-14:TP=-1.5:LRA=9', '-ar', '48000', '-ac', '1', f'{out}/voz_base.wav'], check=True)

if a.pitch:  # tramos con otro tono: robot/mascota
    parts = []
    for p in a.pitch.split(','):
        rng_, fac = p.split(':'); s, e = map(float, rng_.split('-')); parts.append((s, e, float(fac)))
    raw = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f'{out}/voz_base.wav', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32)
    for s, e, fac in parts:
        i0, i1 = int(s * 48000), int(e * 48000); seg = raw[i0:i1]
        p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 's16le', '-ar', '48000', '-ac', '1', '-i', '-', '-af', f'asetrate={int(48000 * fac)},aresample=48000,atempo={1 / fac:.4f},aecho=0.6:0.3:12:0.25', '-f', 's16le', '-'], input=seg.astype(np.int16).tobytes(), capture_output=True)
        new = np.frombuffer(p.stdout, np.int16).astype(np.float32)[: i1 - i0]
        raw[i0:i0 + len(new)] = new
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 's16le', '-ar', '48000', '-ac', '1', '-i', '-', f'{out}/voz.wav'], input=raw.astype(np.int16).tobytes(), check=True)
else:
    subprocess.run(['cp', f'{out}/voz_base.wav', f'{out}/voz.wav'])

# amplitud por frame
pcm = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f'{out}/voz.wav', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
hop = 16000 // a.fps; n = len(pcm) // hop
rms = np.array([np.sqrt(np.mean(pcm[i * hop:(i + 1) * hop] ** 2)) for i in range(n)])
amp = np.clip((rms / (np.percentile(rms, 95) + 1e-9)), 0, 1)
amp = np.round(np.convolve(amp, [0.25, 0.5, 0.25], 'same'), 3)
json.dump(amp.tolist(), open(f'{out}/amp.json', 'w'))

# palabras
from faster_whisper import WhisperModel
m = WhisperModel(a.model, device='cpu', compute_type='int8', cpu_threads=2)
segs, _ = m.transcribe(pcm, language='es', word_timestamps=True)
words = [{'w': w.word.strip(), 's': round(w.start, 3), 'e': round(w.end, 3)} for s in segs for w in s.words]
json.dump(words, open(f'{out}/words.json', 'w'), ensure_ascii=False)
print(f'dur={len(pcm)/16000:.2f}s frames={n} palabras={len(words)}')
print(' '.join(f"{w['w']}@{w['s']:.2f}" for w in words))
