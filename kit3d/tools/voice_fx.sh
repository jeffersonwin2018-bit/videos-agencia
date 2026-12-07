#!/bin/bash
# Voz narradora de Jefferson: misma voz, procesada como estudio. Uso:
#   tools/voice_fx.sh <entrada> <salida.wav> <natural|documental|cine|robot>
# Requiere tools/ir_room.wav y tools/ir_hall.wav (se crean solos la primera vez).
set -e; IN=$1; OUT=$2; P=${3:-documental}; T=$(dirname "$0")
[ -f "$T/ir_room.wav" ] || python3 - "$T" <<'PY'
import sys, numpy as np, wave
T=sys.argv[1]; SR=48000
def ir(name,dur,decay,pre=0.0,seed=0):
    r=np.random.default_rng(seed); n=int(SR*dur); t=np.arange(n)/SR; out=[]
    for ch in range(2):
        x=r.normal(size=n)*np.exp(-t*decay); k=np.exp(-t*decay*0.5)
        x=np.convolve(x,np.ones(6)/6,'same')*k+x*(1-k)*0.3
        for d,g in [(0.011,.5),(0.019,.35),(0.027,.3),(0.041,.2)]: x[int((d+ch*0.002)*SR)]+=g*3
        x=np.concatenate([np.zeros(int(pre*SR)),x]); x[0]=0; out.append(x)
    m=np.stack(out,1); m/=np.max(np.abs(m))
    with wave.open(f'{T}/{name}','w') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767*0.9).astype(np.int16).tobytes())
ir('ir_room.wav',0.5,14); ir('ir_hall.wav',2.2,3.2,pre=0.02,seed=1)
PY
CLEAN="highpass=f=75,afftdn=nf=-28:nr=12,deesser=i=0.4"
EQ="equalizer=f=120:t=q:w=1:g=3,equalizer=f=320:t=q:w=1.2:g=-2.5,equalizer=f=3200:t=q:w=1.5:g=2.5,equalizer=f=9000:t=q:w=1.5:g=1.5"
COMP="acompressor=threshold=0.1:ratio=3.5:attack=6:release=90:makeup=2,asoftclip=type=tanh:threshold=0.95"
LN="loudnorm=I=-14:TP=-1.5:LRA=7"
case $P in
 natural) ffmpeg -loglevel error -y -i "$IN" -af "$CLEAN,$EQ,$COMP,$LN" -ar 48000 -ac 2 "$OUT";;
 documental) ffmpeg -loglevel error -y -i "$IN" -i "$T/ir_room.wav" -filter_complex "[0]aformat=channel_layouts=mono,$CLEAN,rubberband=pitch=0.917:formant=preserved:pitchq=quality,$EQ,$COMP,asplit[d][w];[w]aformat=channel_layouts=stereo[ws];[ws][1]afir=dry=10:wet=10[r];[d]aformat=channel_layouts=stereo[ds];[ds][r]amix=inputs=2:weights=1 0.18:normalize=0,$LN" -ar 48000 "$OUT";;
 cine) ffmpeg -loglevel error -y -i "$IN" -i "$T/ir_hall.wav" -filter_complex "[0]aformat=channel_layouts=mono,$CLEAN,rubberband=pitch=0.841:formant=preserved:pitchq=quality,equalizer=f=100:t=q:w=1:g=5,equalizer=f=350:t=q:w=1.2:g=-3,equalizer=f=2800:t=q:w=1.5:g=3,acompressor=threshold=0.06:ratio=5:attack=4:release=120:makeup=3,aexciter=amount=1.5:drive=4,asplit[d][w];[w]aformat=channel_layouts=stereo[ws];[ws][1]afir=dry=10:wet=10[r];[d]aformat=channel_layouts=stereo,haas=level_in=1:side_gain=0.3[ds];[ds][r]amix=inputs=2:weights=1 0.22:normalize=0,$LN" -ar 48000 "$OUT";;
 robot) ffmpeg -loglevel error -y -i "$IN" -filter_complex "[0]aformat=channel_layouts=mono,$CLEAN,rubberband=pitch=0.944:formant=preserved,$EQ,asplit[a][b];[b]aecho=0.8:0.9:7|13:0.5|0.35,flanger=delay=2:depth=2:speed=0.3,acrusher=bits=10:mix=0.25,highpass=f=300[rb];[a][rb]amix=inputs=2:weights=1 0.6:normalize=0,$COMP,$LN" -ar 48000 -ac 2 "$OUT";;
 *) echo "preset: natural|documental|cine|robot"; exit 1;;
esac
echo "ok $P -> $OUT"
