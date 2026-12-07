# kit3d — videos 3D/gamer (Remotion + Three.js)

Proyecto Remotion independiente (su propio package.json) con el video `Compute` ("Cómputo por niveles").

    cd kit3d && npm i
    npx remotion render src/index.ts Compute out/compute-3d.mp4 --gl=swangle --concurrency=1 --crf=20

Notas: usar `--concurrency=1` con WebGL (swangle); `--frames=a-b` para re-renderizar tramos.
En la nube sin descarga de navegador: `--browser-executable=/opt/pw-browsers/chromium --chrome-mode=chrome-for-testing`.
Voz: ElevenLabs "Liam" (genérica, no es la voz de Jefferson). Audio en `public/voz.wav`, tiempos en `src/videos/computeWords.ts`.
