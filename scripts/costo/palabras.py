"""Transcribe la voz con faster-whisper (local, gratis) y alinea las palabras con el guion.
Uso: python3 palabras.py <audio> <guion.json con 'lineas'> <salida words.json>
Devuelve palabras del GUION (texto correcto) con los tiempos de Whisper."""
import json, sys, re, unicodedata, difflib
from faster_whisper import WhisperModel

audio, guion, out = sys.argv[1:4]
lines = json.load(open(guion))["lineas"]
model = WhisperModel("small", device="cpu", compute_type="int8")
segs, info = model.transcribe(audio, language="es", word_timestamps=True, beam_size=5)
heard = [w for s in segs for w in s.words]

def norm(w):
    w = unicodedata.normalize("NFD", w.lower())
    return re.sub(r"[^a-z0-9]", "", "".join(c for c in w if unicodedata.category(c) != "Mn"))

script = []
for li, l in enumerate(lines):
    for w in l.split():
        script.append({"text": w, "line": li})
a = [norm(s["text"]) for s in script]
b = [norm(h.word) for h in heard]
sm = difflib.SequenceMatcher(a=a, b=b, autojunk=False)
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == "equal" or (tag == "replace" and i2 - i1 == j2 - j1):
        for k in range(i2 - i1):
            script[i1 + k]["start"] = heard[j1 + k].start
            script[i1 + k]["end"] = heard[j1 + k].end
    elif tag == "replace" and j2 > j1:
        t0, t1 = heard[j1].start, heard[j2 - 1].end
        n = i2 - i1
        for k in range(n):
            script[i1 + k]["start"] = t0 + (t1 - t0) * k / n
            script[i1 + k]["end"] = t0 + (t1 - t0) * (k + 1) / n
# interpolar huecos
for i, s in enumerate(script):
    if "start" not in s:
        prev = next((script[j]["end"] for j in range(i - 1, -1, -1) if "end" in script[j]), 0)
        nxt = next((script[j]["start"] for j in range(i + 1, len(script)) if "start" in script[j]), prev + 0.3)
        s["start"], s["end"] = prev, min(nxt, prev + 0.3)
json.dump({"heard": " ".join(h.word.strip() for h in heard), "words": script}, open(out, "w"), ensure_ascii=False, indent=0)
print("ESCUCHADO:", " ".join(h.word.strip() for h in heard))
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag != "equal":
        print(tag, [s["text"] for s in script[i1:i2]], "->", [h.word for h in heard[j1:j2]])
