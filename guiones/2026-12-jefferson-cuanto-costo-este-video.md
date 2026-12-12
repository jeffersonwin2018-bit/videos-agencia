# Cuánto costó este video

```yaml
id: JeffersonCuantoCostoEsteVideo
marca: jefferson
pilar: J3                      # construyo en público
objetivo: alcance
formato: E                     # prueba real: ticket con costos medidos, el código y el guion reales en pantalla, escena 3D por código
duracion_objetivo_s: 54
palabras: 134
voz: elevenlabs                # eleven-v3, voz "Liam", es; acelerada x1.1 con ffmpeg (atempo)
musica: lofi                   # pista generada (Sonilo) public/music/lofi/costo-video-sonilo.m4a · drop en el ticket total (beat 7)
envio: "Se lo manda al amigo que dice 'no hago contenido porque no tengo cámara' o al que dice que todo hecho con IA es trampa"
cta: "¿Hecho por código cuenta como hecho por ti? Te leo."
puntaje_puerta: 18/20
estado: producción
```

> **v3 (12-dic): el video cuenta su propio costo, no el de la pollería.** La v2 dependía de un video que todavía no existe (G5 en 0). Ahora cada número se mide mientras se hace *este* video: tarifas de fal × uso real, y el render medido con reloj. Además el gancho gana: "este video" es literal.
>
> Los números de la voz salen de `scripts/costo/texto.py` (el texto incluye su propio precio, así que se calcula antes de generar). Si algo cambia, se recalcula ahí y se actualiza `src/costo/costos.json`.

## Ganchos

| Var. | Familia | Voz (0–2 s) | Texto en pantalla | Primer cuadro |
|---|---|---|---|---|
| A | Número que no cuadra | NARRADOR: "Sin cámara. Sin micrófono. Sin editor. Este video costó un sol veintiocho." | ESTE VIDEO COSTÓ · S/ ?.?? (se revela al final del gancho) | Cámara de cine sola en un estudio oscuro, "SIN CÁMARA" tachado en rojo |
| B | Contracorriente | NARRADOR: "No necesitas cámara para hacer contenido. Necesitas un guion." | Cámara ✗ · Guion ✓ | La misma cámara, tachada; corte al guion bajo la lámpara |
| C | Contraste extremo | NARRADOR: "Cincuenta y cuatro segundos de video. Seis minutos de render. Un sol veintiocho." | 54 s · 6 min · S/ 1.28 | Contador de render corriendo sobre el servidor en rojo |

Publicar A (el número es el gancho: S/ 1.28). B y C quedan para Trial Reels si A se desliza mucho en los primeros 3 s.

## Guion por beats

| # | Voz | Pantalla | Visual / escena | Cámara | SFX | Énfasis |
|---|---|---|---|---|---|---|
| 1 | Sin cámara. Sin micrófono. Sin editor. Este video costó un sol veintiocho. | ESTE VIDEO COSTÓ S/ ?.?? → **S/ 1.28** | Cámara / micrófono / escritorio de edición (fal), cada uno tachado en rojo; ticket que sube y el precio se clava | push-in, paneo, rotación; shake al revelar | glitch ×3, impresora, impacto + caja | costó |
| 2 | Este. El que estás viendo. El guion lo escribí yo. Lo demás lo hizo código. | ▶ este mismo video · ✍ guion: una persona · ⚙ lo demás: código | Zoom infinito dentro de un celular que muestra este video; el `.md` del guion tecleándose; el código real de la escena corriendo | zoom recursivo | whoosh, tecleo | código |
| 3 | La voz es una IA. Dos tomas: quince centavos de dólar. | VOZ IA · US$ 0.153 | Micrófono (fal) con la onda real de la voz; tarjeta de partida | push-in lento | caja | IA |
| 4 | Pero una voz sola no retiene. Entonces, subtítulos que siguen cada palabra. Como esta. | RETENCIÓN 92% → 26% → 86% · **ESTA** + `{"text":"esta","start":…}` | Gráfico que cae en rojo y sube en verde; la palabra "esta" gigante con su timestamp real | punch-in en "esta" | glitch, impacto | palabra |
| 5 | Las escenas: cinco imágenes generadas, y el movimiento, tres de por código. Con música y efectos, veintidós centavos. | 5 imágenes · three.js · IMÁGENES US$ 0.063 · MÚSICA + SFX US$ 0.155 | Carrusel 3D (Three.js) con las 5 imágenes, malla en cian, cámara orbitando | órbita + dolly | whoosh, caja | código |
| 6 | Pero lo caro no fue la plata. Fue el render: seis minutos de un servidor sufriendo. | S/ 1.28 "barato" → ● RENDERIZANDO 06:19 | Servidor en rojo (fal), log real del render, 4 núcleos al 100% | shake creciente | riser, ventiladores, impacto | render |
| 7 | Total: un sol veintiocho. Lo único que no se automatiza es el guion. | **Ticket completo** · TOTAL S/ 1.28 · Guion: no se automatiza · sello HECHO POR HUMANO | **Momento compartible**: ticket legible sin audio | estático con zoom mínimo | impresora, caja, sello | guion |
| 8 | El guion pasa una puerta de veinte puntos. Menos de quince, no se produce. Este sacó dieciocho. | PUERTA DE CALIDAD · < 15 NO SE PRODUCE · 18/20 | Tablero G1–G10 con las notas reales de este guion | — | glitch, impacto | dieciocho |
| 9 | Sin cámara, sin micrófono, sin editor. Con guion. | CÁMARA ✗ MICRO ✗ EDITOR ✗ → CON GUION ✓ | **Callback** del gancho: las tres imágenes en tiras, tachadas; luego el guion bajo la lámpara | push-out | glitch ×3, impacto | guion |
| 10 | ¿Hecho por código cuenta como hecho por ti? Te leo. | ¿CUENTA? | Caja de comentario que se escribe sincronizada con la voz | — | tecleo | cuenta |

## Datos y fuentes

| Dato dicho en el video | Fuente | Verificado |
|---|---|---|
| Voz: US$ 0.153 (2 tomas × ~760 caracteres a US$ 0.10 / 1000) | Tarifa `fal-ai/elevenlabs/tts/eleven-v3` (get_pricing de fal) × caracteres reales del texto | 12-dic-2026 |
| Imágenes: US$ 0.063 (5 × 1088×1920 a US$ 0.006 / MP) | Tarifa `fal-ai/flux-2/klein/9b` × megapíxeles reales | 12-dic-2026 |
| Música: US$ 0.125 (50 s a US$ 0.0025 / s) | Tarifa `sonilo/v1.1/text-to-music` | 12-dic-2026 |
| Efectos: US$ 0.030 (9 SFX, 14.9 s a US$ 0.002 / s) | Tarifa `elevenlabs/sound-effects/v3` | 12-dic-2026 |
| Total S/ 1.28 | US$ 0.370 × S/ 3.47 (dólar a inicios de dic-2026, [TuCambista](https://tucambista.pe/noticias/dolares-a-soles-7-diciembre-2026)) | 12-dic-2026; actualizar el TC del día si se publica más tarde |
| Render: 6 minutos | Reloj del render real (`npx remotion render … --concurrency=1`) en el servidor de Claude Code en la nube, 4 núcleos | Medido: 6 min 19 s (379 s) en un render completo de la misma composición con la toma 1 de voz; 1627 cuadros. Render final (toma 2, 1611 cuadros): 5 min 51 s. Ambos redondean a "seis"; el reloj en pantalla muestra el medido (06:19) |
| 18/20 en la puerta | Esta misma ficha (sección de abajo) | 12-dic-2026 |
| "Lo demás lo hizo código" | Composición en `src/costo/`; Claude Code (plan mensual, no se cobra por video) — el ticket lo declara | — |

Lo que el ticket **no** cuenta y lo dice: la suscripción de Claude (costo fijo mensual). El ticket muestra el costo marginal de este video.

## Puerta de calidad

| G1 | G2 | G3 | G4 | G5 | G6 | G7 | G8 | G9 | G10 | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | 1 | 2 | 1 | 2 | 2 | 2 | 2 | 2 | 2 | 18/20 |

- **G2 en 1:** el deseo ("hacer contenido sin cámara") es real pero de nicho creador; no es un dolor que el público vivió ayer.
- **G4 en 1:** los beats 3 y 5 son partidas de un ticket, se acercan a una lista. Lo sostienen los dos "pero / entonces" y el contador "SUMANDO S/ x / 1.28" arriba, que abre la pregunta de si llega al total.
- Declarar la voz como IA (beat 3 lo dice y la pantalla también) y activar la etiqueta de contenido con IA de cada red.
- Trae creadores, no clientes: correcto para la cuenta de Jefferson (alcance). No publicarlo en Xapiensys.

## Texto del post

- Descripción: Sin cámara, sin micrófono, sin editor: S/ 1.28. ¿Hecho por código cuenta como hecho por ti?
- Comentario fijado: El ticket completo está en el segundo ~36. Lo único que no se automatizó fue el guion.
- Hashtags: #IA #Remotion #CreadorDeContenido #Programacion
