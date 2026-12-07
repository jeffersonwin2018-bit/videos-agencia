#!/bin/bash
# Modelo whisper small (CTranslate2 int8) desde npm, porque HuggingFace está bloqueado.
set -e
[ -f ~/models/whisper-small/model.bin ] && { echo "ya existe"; exit 0; }
mkdir -p ~/dl && cd ~/dl && for i in 0 1 2 3; do npm pack --ignore-scripts @skillninja/shortmovie-telop-model-p$i >/dev/null; done
for f in *.tgz; do d=x_${f%.tgz}; mkdir -p $d; tar xzf $f -C $d; done
mkdir -p ~/models/whisper-small && cd ~/models/whisper-small
cp ~/dl/x_*p0*/package/{config.json,preprocessor_config.json,tokenizer.json,vocabulary.json} .
cat ~/dl/x_*p0*/package/model.bin.part0 ~/dl/x_*p1*/package/model.bin.part1 ~/dl/x_*p2*/package/model.bin.part2 ~/dl/x_*p3*/package/model.bin.part3 > model.bin
sha256sum model.bin; cat ~/dl/x_*p0*/package/model.sha256
