#!/usr/bin/env bash
# Hoja de contacto: renderiza fotogramas sueltos (escala 0.35) y los une en una cuadrícula.
# Uso: scripts/costo/hoja.sh "9,42,145" salida.jpg
set -e
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
D=$(mktemp -d)
IFS=, read -ra FR <<< "$1"
for f in "${FR[@]}"; do
  npx remotion still JeffersonCuantoCostoEsteVideo "$D/$(printf %05d $f).png" --frame=$f --browser-executable=$B --scale=0.35 --log=error >/dev/null 2>&1 || echo "falló $f"
done
python3 - "$D" "$2" <<'PY'
import sys,glob
from PIL import Image, ImageDraw
fs=sorted(glob.glob(sys.argv[1]+'/*.png')); ims=[Image.open(f) for f in fs]
w,h=ims[0].size; cols=7; rows=(len(ims)+cols-1)//cols
s=Image.new('RGB',(cols*w,rows*h),'black')
for i,(im,f) in enumerate(zip(ims,fs)):
    s.paste(im,((i%cols)*w,(i//cols)*h)); ImageDraw.Draw(s).text(((i%cols)*w+8,(i//cols)*h+8),f.split('/')[-1],fill='red')
s.save(sys.argv[2],quality=85)
PY
rm -rf "$D"
