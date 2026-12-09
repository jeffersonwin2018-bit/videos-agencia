# Cuánto costó este video

```yaml
id: JeffersonCuantoCostoEsteVideo
marca: jefferson
pilar: J3                      # construyo en público
objetivo: alcance
formato: E                     # prueba real: capturas de Remotion Studio, terminal e historial de fal + ticket animado; gato narrador en el HUD
duracion_objetivo_s: 48
palabras: 120                  # contando cada [PENDIENTE] como ~2 palabras habladas; ~48 s
voz: elevenlabs                # voz fija del narrador (gato); la misma en todos los videos de Jefferson
musica: lofi                   # drop en el beat 7 (ticket total)
envio: "Se lo manda al amigo que dice 'no hago contenido porque no tengo cámara' o al que dice que todo hecho con IA es trampa"
cta: "¿Hecho por código cuenta como hecho por ti? Te leo."
puntaje_puerta: 18/20
estado: idea                   # bloqueado por G5 hasta producir el video de la pollería y tener los números reales
```

> **Depende del video de la pollería.** Este guion cuenta cuánto costó hacer *ese* video. Todos los `[PENDIENTE]` se llenan con el historial de fal (costo real de voz e imágenes), el tiempo de render medido y las capturas reales del proceso. Si un número sale aburrido, se cambia el gancho, no el número.

## Ganchos

| Var. | Familia | Voz (0–2 s) | Texto en pantalla | Primer cuadro |
|---|---|---|---|---|
| A | Número que no cuadra | NARRADOR: "Sin cámara, sin micrófono, sin editor. Este video costó [PENDIENTE: S/ X]." | Costo total: S/ [X] | Ticket pixel imprimiéndose sobre un cuadro del video de la pollería |
| B | Contracorriente | NARRADOR: "No necesitas cámara para hacer contenido. Necesitas un guion." | Cámara ✗ · Guion ✓ | Una cámara pixel que se rompe en pedazos; queda una hoja de guion |
| C | Contraste extremo | NARRADOR: "Un video de cincuenta segundos. [PENDIENTE: N] minutos de render. [PENDIENTE: S/ X] de costo." | 50 s · [N] min · S/ [X] | Barra de progreso de render llenándose a toda velocidad |

Recomendado publicar A si el costo total es menor a S/ 1 (el número es el gancho). Si sale más caro, publicar B.

## Guion por beats

| # | t (s) | Voz | Pantalla | Visual / escena | Cámara | SFX | Énfasis |
|---|---|---|---|---|---|---|---|
| 1 | 0–3 | NARRADOR: Sin cámara, sin micrófono, sin editor. Este video costó [PENDIENTE: S/ X]. | Costo total: S/ [X] | Ticket pixel saliendo de una impresora sobre un cuadro del video de la pollería | push-in al total | impresora + moneda | costó |
| 2 | 3–6 | NARRADOR: Este, el de la pollería. Lo escribí yo. Lo demás lo hizo código. | Guion: yo · Resto: código | Hoja de guion real (captura del .md) que se convierte en terminal | barrido lateral | whoosh | código |
| 3 | 6–10 | NARRADOR: La voz es una IA: [PENDIENTE: N] caracteres, [PENDIENTE: US$ X]. | Voz · US$ [X] | Onda de audio real + línea 1 del ticket | punch-in en el precio | moneda | IA |
| 4 | 10–14 | NARRADOR: Pero una voz sola no retiene. Entonces, subtítulos que siguen cada palabra. | | Captura real de Remotion Studio con la línea de tiempo y los subtítulos | zoom a la palabra activa | tecleo | palabra |
| 5 | 14–18 | NARRADOR: Las escenas: 3D por código, [PENDIENTE: N] imágenes generadas. [PENDIENTE: US$ X]. | Escenas · US$ [X] | Escena 3D del sketch girando + línea 2 del ticket | órbita lenta | moneda | código |
| 6 | 18–23 | NARRADOR: Pero lo caro no fue la plata. Fue el render: [PENDIENTE: N] minutos con la compu sufriendo. | RENDER: [N] min | Captura real de la terminal con el progreso del render; ventilador pixel que tiembla | shake suave | ventilador / riser | render |
| 7 | 23–29 | NARRADOR: Total: [PENDIENTE: S/ X] y [PENDIENTE: N] minutos. Lo único que no se automatiza es el guion. | Voz US$ [X] · Escenas US$ [X] · Render [N] min · **TOTAL S/ [X]** | **Tarjeta-ticket** completa (momento compartible), legible sin audio | estático, ticket centrado | beam + sello | guion |
| 8 | 29–34 | NARRADOR: El guion pasa una puerta de veinte puntos. Menos de quince, no se produce. Ese sacó diecinueve. | 19/20 ✓ | Captura real del panel con la puerta de calidad | punch-in en "19/20" | power-up | diecinueve |
| 9 | 34–37 | NARRADOR: Sin cámara, sin micrófono, sin editor. Con guion. | Con guion. | **Callback** del beat 1: el mismo ticket, ahora con el sello "GUION ✓" | mismo push-in del inicio | sello | guion |
| 10 | 37–40 | NARRADOR: ¿Hecho por código cuenta como hecho por ti? Te leo. | ¿Cuenta? | Caja de comentario pixel tecleándose | zoom suave | tecleo | cuenta |

## Datos y fuentes

| Dato dicho en el video | Fuente | Verificado |
|---|---|---|
| Costo de la voz (ElevenLabs vía fal) | Historial de solicitudes de fal del video de la pollería. Referencia de tarifa: US$ 0.10 por 1000 caracteres (`fal-ai/elevenlabs/tts/multilingual-v2` y `eleven-v3`) | Tarifa consultada 2026-12-09; el costo real, [PENDIENTE] |
| Costo de imágenes | Historial de fal. Referencia: FLUX schnell US$ 0.003/megapíxel (~US$ 0.006 por imagen 1080x1920) | Tarifa consultada 2026-12-09; el costo real, [PENDIENTE] |
| Minutos de render | Medir con `time npx remotion render …` del video de la pollería | [PENDIENTE] |
| Puntaje 19/20 del guion de la pollería (v2) | `guiones/2026-12-xapiensys-no-sale-en-google.md` | Sí (si el guion cambia antes de producirse, actualizar) |
| Tipo de cambio para pasar US$ a S/ | Tipo de cambio del día de publicación (SBS) | [PENDIENTE] |

## Puerta de calidad

| G1 | G2 | G3 | G4 | G5 | G6 | G7 | G8 | G9 | G10 | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | 2 | 2 | 2 | 0 | 2 | 2 | 2 | 2 | 2 | 18/20 |

Qué cambiar antes de grabar:
- v2 (9-dic): el beat 2 ahora señala el video ("Este, el de la pollería") con un clip real en pantalla; quien llega a este video no vio el otro. Puntaje de la pollería actualizado a 19.
- **G5 en 0 a propósito:** no se produce hasta tener los números reales del video de la pollería. Con ellos, G5 pasa a 2.
- Declarar la voz como IA (ya lo dice el beat 3) y activar la etiqueta de contenido con IA de cada red al publicar. En este video la transparencia es el contenido, no un riesgo.
- Ojo con a quién atrae: este video trae creadores, no clientes. Es correcto para la cuenta de Jefferson (alcance). No publicarlo en Xapiensys.

## Texto del post

- Descripción: Sin cámara, sin micrófono, sin editor. Esto costó. ¿Cuenta como hecho por mí?
- Comentario fijado: El video del que hablo está en @jinfaxtech. Ahí va todo lo que hacemos para negocios.
- Hashtags: #IA #Remotion #CreadorDeContenido #Programacion
