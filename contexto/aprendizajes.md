# Aprendizajes (datos propios)

> Claude: este archivo manda sobre las reglas generales de `sistema-guiones.md` cuando hay datos suficientes (≥ 5 videos comparables). Actualízalo cada 10 videos del registro.

## Familias de gancho
| Familia | Veces usada | Ganó prueba A/B | Notas |
|---|---|---|---|
| Contraste extremo | 0 | 0 | |
| Pérdida concreta | 0 | 0 | |
| Prueba en curso | 0 | 0 | |
| Contracorriente | 0 | 0 | |
| Situación reconocible | 0 | 0 | |
| Número que no cuadra | 0 | 0 | |
| Error propio | 0 | 0 | |

## Voz (ElevenLabs vía fal)
- Voz del narrador usada en "Anthropic: siete personas que renunciaron" (9-dic-2026): `elevenlabs/tts/eleven-v4`, voz **Brian**, `language_code: es`, stability 0.45. Ritmo medido: **2.15 palabras/s** (210 palabras = 98 s), más lento que el 2.4–2.6 estimado en `sistema-guiones.md`. Con esta voz: 30 s ≈ 65 palabras · 55 s ≈ 118.
- Los números dichos en letras ("ochenta y un mil millones") alargan mucho: en pantalla van en cifras.
- Segundo video con la misma voz ("No aprendas a programar", 9-dic-2026): **2.44 palabras/s** (114 palabras = 46.8 s), frases cortas y pocos números. El ritmo depende del guion: con muchas cifras y pausas dramáticas baja a ~2.15. Para calcular la duración usar 2.3 como promedio.
- ElevenLabs v4 vía fal devuelve `timestamps` por carácter con `timestamps: true`: alcanza para los subtítulos sin pasar por whisper.

## Pilares y formatos que funcionan
- (vacío: sin datos todavía)

## Cosas que no repetir
- (vacío)
