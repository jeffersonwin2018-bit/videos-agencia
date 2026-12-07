// PLANTILLA de sketch: cliente (A) vs mascota Xapiensys (B). Reemplazar las líneas con el guion
// y los tiempos de words.json. Sin voz este ejemplo solo sirve para stills.
import React from 'react';
import {Sketch, SketchConfig, sketchDuration} from '../kit/Sketch';

export const SKETCH_CFG: SketchConfig = {
  set: 'room',
  A: {glasses: true, shirt: '#3b5f9e', hair: '#2b1d16'},
  B: {kind: 'robot'},
  voice: undefined, // 'voz.wav'
  music: 0.05,
  lines: [
    {who: 'A', s: 0.2, e: 2.0, text: 'Oye, ¿por qué mi negocio no aparece en Google?'},
    {who: 'B', s: 2.3, e: 3.6, text: 'Porque no tienes web.'},
    {who: 'A', s: 3.9, e: 5.6, text: 'Pero tengo Facebook.', mood: 'angry'},
    {who: 'B', s: 5.9, e: 7.4, text: 'Google no lee Facebook.', punch: 'NO LEE'},
    {who: 'A', s: 7.7, e: 9.4, text: '¿Y cuánto me cuesta aparecer?', mood: 'sad'},
    {who: 'B', s: 9.7, e: 12.2, text: 'Menos que lo que pierdes cada mes.', mood: 'glow', card: {title: 'Clientes que te buscaron este mes', big: '37', bigSub: 'y encontraron a tu competencia'}},
    {who: 'A', s: 12.5, e: 13.6, text: '...¿37?', mood: 'shock', shot: 'xclose'},
  ],
};
export const SKETCH_DUR = sketchDuration(SKETCH_CFG);
export const SketchEjemplo: React.FC = () => <Sketch config={SKETCH_CFG} />;
