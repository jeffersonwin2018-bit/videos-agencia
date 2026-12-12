"""Prepara src/costo/voz.json: duración, palabras con tiempos y amplitud por cuadro.
Uso:
  python3 preparar.py <audio> <guion.json> [--el palabras_el.json] [--speed 1.1]
--el: lista [[palabra, inicio_s, fin_s], ...] en tiempos del audio ORIGINAL (timestamps de ElevenLabs);
      se dividen por --speed porque el audio final se aceleró con atempo.
Sin --el: reparte el tiempo por caracteres entre las pausas que detecta ffmpeg (borrador)."""
import json, subprocess, sys, re
import numpy as np

args = sys.argv[1:]
audio, guion = args[0], args[1]
el = args[args.index("--el") + 1] if "--el" in args else None
speed = float(args[args.index("--speed") + 1]) if "--speed" in args else 1.0
FPS = 30
lines = json.load(open(guion))["lineas"]

dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", audio]))
pcm = subprocess.check_output(["ffmpeg", "-v", "error", "-i", audio, "-ac", "1", "-ar", "16000", "-f", "s16le", "-"])
x = np.frombuffer(pcm, dtype=np.int16).astype(np.float32) / 32768
hop = 16000 // FPS
n = len(x) // hop
rms = np.sqrt(np.mean(x[: n * hop].reshape(n, hop) ** 2, axis=1))
amp = (rms / (np.percentile(rms, 98) + 1e-9)).clip(0, 1)

words = [{"text": w, "line": li} for li, l in enumerate(lines) for w in l.split()]

if el:
    src = json.load(open(el))
    assert len(src) == len(words), (len(src), len(words))
    for w, (t, s, e) in zip(words, src):
        w["start"], w["end"] = round(s / speed, 3), round(e / speed, 3)
else:
    out = subprocess.run(["ffmpeg", "-i", audio, "-af", "silencedetect=n=-35dB:d=0.18", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    starts = [float(v) for v in re.findall(r"silence_start: ([\d.]+)", out)]
    ends = [float(v) for v in re.findall(r"silence_end: ([\d.]+)", out)]
    sil = [(s, e) for s, e in zip(starts, ends) if s > 0.05 and e < dur - 0.05]
    # tramos de habla
    speech, t = [], 0.0
    for s, e in sil:
        speech.append((t, s)); t = e
    speech.append((t, dur))
    # chunks del guion separados por puntuación fuerte
    chunks, cur = [], []
    for i, w in enumerate(words):
        cur.append(i)
        if re.search(r"[.,:?]$", w["text"]):
            chunks.append(cur); cur = []
    if cur: chunks.append(cur)
    # asignar chunks a tramos en proporción de caracteres (secuencial)
    clen = [sum(len(words[i]["text"]) + 1 for i in c) for c in chunks]
    slen = [e - s for s, e in speech]
    total_c, total_s = sum(clen), sum(slen)
    # posición esperada (en segundos de habla) del final de cada chunk -> tramo más cercano
    acc, ci = 0, 0
    groups = [[] for _ in speech]
    for k, c in enumerate(chunks):
        mid = (acc + clen[k] / 2) / total_c * total_s
        a, si = 0, 0
        for si, L in enumerate(slen):
            if a + L >= mid: break
            a += L
        groups[si].append(k); acc += clen[k]
    for si, g in enumerate(groups):
        if not g: continue
        s0, s1 = speech[si]
        idx = [i for k in g for i in chunks[k]]
        L = sum(len(words[i]["text"]) + 1 for i in idx)
        t = s0
        for i in idx:
            d = (len(words[i]["text"]) + 1) / L * (s1 - s0)
            words[i]["start"], words[i]["end"] = round(t, 3), round(t + d, 3); t += d

json.dump({"durationSec": round(dur, 3), "fps": FPS, "lines": lines, "words": words,
           "amp": [round(float(a), 3) for a in amp]}, open("src/costo/voz.json", "w"), ensure_ascii=False)
print("dur", dur, "words", len(words))
for li in range(len(lines)):
    ws = [w for w in words if w["line"] == li]
    print(li, ws[0]["start"], ws[-1]["end"], ws[0]["text"], "...", ws[-1]["text"])
