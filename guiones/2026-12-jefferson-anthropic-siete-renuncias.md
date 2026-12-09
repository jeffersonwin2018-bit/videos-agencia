# Anthropic: siete personas que renunciaron

```yaml
id: AnthropicNiveles
marca: jefferson
pilar: J1                      # historias de tecnología contadas por niveles
objetivo: alcance
formato: D                     # niveles gamer: islas voxel 3D, HUD del gato narrador, game over / continue
duracion_objetivo_s: 98        # pedido explícito de Jefferson (~1:30); fuera de la regla de 20–55 s
palabras: 210
voz: elevenlabs                # eleven-v4 vía fal, voz "Brian", language_code es, stability 0.45
musica: synthwave              # Sonilo v1.1 (anthropic-musica.m4a, 114 s); drop en la tarjeta de FTX (~66 s)
envio: "Se lo manda al amigo que dice que renunciar a un buen trabajo es una locura"
cta: "¿Renunciarías a la empresa más famosa de tu rubro… por una idea?"
puntaje_puerta: 17/20
estado: producido              # render 2026-12-09: out/anthropic-niveles.mp4 (sin música) y out/anthropic-niveles_musica.mp4
```

> Sale de la agenda (`agenda/2026-12-09.md`, j1209e / j1211a, puerta 16–17). Jefferson pidió ~1:30 con gráficos 3D, música, SFX y subtítulos en español e inglés, así que se amplió de 5 a 6 niveles con los datos que hacen girar la historia (qué pasó con la plata de FTX, Claude, Amazon y Google, la comparación con SpaceX). En la voz, "IPO" se dice "salida a bolsa"; en pantalla queda "IPO".

## Ganchos (3 familias distintas)

| Var. | Familia | Voz (0–2 s) | Texto en pantalla | Primer cuadro |
|---|---|---|---|---|
| A (usado) | Contraste extremo | NARRADOR: "La empresa detrás de Claude acaba de hacer la mayor salida a bolsa de la historia. Hace cinco años, eran siete personas que renunciaron." | LA MAYOR IPO DE LA HISTORIA → contador a US$81 mil millones | Isla final con la torre Nasdaq y el contador subiendo |
| B | Número que no cuadra | NARRADOR: "Quinientos millones que valían treinta mil. Y los vendieron por mil trescientos." | US$500M → US$30.000M | Barra 3D que crece y se parte |
| C | Contracorriente | NARRADOR: "Siete personas renunciaron a la empresa de IA más famosa del mundo. Les fue mejor." | 7 renuncias | Siete gatos voxel saliendo de un edificio |

A se usó porque el resultado (IPO récord) es la noticia de la semana y se entiende en silencio. B sirve como recorte corto de 20 s del nivel 3.

## Guion por beats

| # | t (s) | Voz | Pantalla | Visual / escena | Cámara | SFX | Énfasis |
|---|---|---|---|---|---|---|---|
| 1 | 0–5 | La empresa detrás de Claude acaba de hacer la mayor salida a bolsa de la historia. Hace cinco años, eran siete personas que renunciaron a OpenAI. | LA MAYOR IPO · contador 81 MIL MILLONES · HACE 5 AÑOS: 7 PERSONAS RENUNCIARON | Torre Nasdaq + ticker ANT, luego los 7 gatos | push-in, corte a plano de grupo | boom, riser, coin | historia, siete |
| 2 | 5–11.7 | Así pasaron cada nivel. | 5 NIVELES 2021→2026 | Vuelo sobre todas las islas en un mundo synthwave | flyover lateral | whoosh | nivel |
| 3 | 11.7–23.7 | Nivel uno. Dos mil veintiuno. Siete investigadores dejan OpenAI. ¿Por qué? Diferencias sobre cómo construir una IA segura. Fundan Anthropic. | NIVEL 1 · 2021 · callout SEGURIDAD | Gatos saliendo del edificio OpenAI; escudo 3D; nace el edificio Anthropic | dolly + punch-in al escudo | powerup, stamp | segura |
| 4 | 23.7–32.7 | Nivel dos. Mayo. Levantan ciento veinticuatro millones de dólares. Sin producto. Solo una idea… y siete nombres. | NIVEL 2 · US$124M · lista de los 7 cofundadores | Lluvia de monedas, caja vacía con X, foco, nombres | órbita | coin, cash, type | idea |
| 5 | 32.7–43.8 | Nivel tres. Abril de 2022. Una ronda de quinientos ochenta millones… liderada por FTX, el exchange de criptomonedas de Sam Bankman-Fried. | NIVEL 3 · US$580M · tarjeta FTX | Torre FTX dorada | grúa | cash, glitch | FTX |
| 6 | 43.8–54 | Game over… casi. Siete meses después, FTX quiebra. Fraude. Su fundador termina condenado. ¿Se hunde Anthropic con él? | GAME OVER · sellos QUIEBRA / FRAUDE / CONDENADO · CONTINUE? | La torre FTX se derrumba y se pone roja | shake | gameover, rumble, stamp ×3, tick | quiebra |
| 7 | 54–68 | No. El dinero ya estaba dentro. FTX había puesto quinientos millones. Sus liquidadores venden esas acciones por unos mil trescientos millones. Hoy, ese paquete valdría más de treinta mil millones. | INSERT COIN ✓ · **tarjeta "La apuesta de FTX en Anthropic"** (US$500M → US$1.300M → +US$30.000M) | Gráfico 3D de 3 barras; la tercera sube hasta el cielo | tilt hacia arriba siguiendo la barra | coin, riser, boom | treinta mil |
| 8 | 68–77.5 | Nivel cuatro. Marzo de 2023. Lanzan Claude. Y llegan los gigantes: Amazon y Google ponen miles de millones. | NIVEL 4 · OBJETO ÉPICO: CLAUDE · AMAZON + GOOGLE | Monitor con chat de Claude; dos gigantes voxel | push-in al monitor, plano abierto | sparkle, hit | gigantes |
| 9 | 77.5–88.7 | Nivel final. Noviembre de 2026. Anthropic sale a bolsa. Ochenta y un mil millones de dólares. La más grande de la historia. Más que SpaceX. | NIVEL FINAL · SALE A BOLSA · IPOs MÁS GRANDES (Aramco 25.6 · SpaceX 75 · Anthropic 81.3) · logro LA MAYOR IPO | Carrera de barras 3D con corona | travelling lateral | bell, boom, powerup | SpaceX |
| 10 | 88.7–93.9 | Siete personas que renunciaron. Una salida a bolsa que nadie había hecho. | 7 RENUNCIAS → 1 IPO RÉCORD | **Callback** al plano de grupo del beat 1 | mismo push-in del inicio | stamp | nadie |
| 11 | 93.9–99.5 | ¿Renunciarías a la empresa más famosa de tu rubro… por una idea? | COMENTA: SÍ o NO | Caja de comentario pixel | zoom suave | type, pop | idea |

Subtítulos palabra por palabra en español (números convertidos a cifras) + línea en inglés debajo.

## Datos y fuentes

| Dato dicho en el video | Fuente | Verificado |
|---|---|---|
| IPO 19-nov-2026 en Nasdaq (ANT), US$81.3 mil millones, la mayor de la historia | [Al Jazeera](https://www.aljazeera.com/economy/2026/11/19/anthropic-raises-81-3bn-in-biggest-ipo-of-all-time), [NPR](https://www.npr.org/2026/11/19/nx-s1-6042558/anthropic-ipo-breaks-records-100-billion), [CNBC](https://www.cnbc.com/2026/11/18/anthropic-ipo-ai-offering-price.html) | Sí, 2026-12-09 |
| SpaceX recaudó US$75 mil millones (jun-2026); Saudi Aramco US$25.6 mil millones (2019) | [NPR](https://www.npr.org/2026/06/11/nx-s1-5853199) | Sí |
| 7 cofundadores: Dario y Daniela Amodei, Jared Kaplan, Jack Clark, Tom Brown, Sam McCandlish, Chris Olah | [The Week](https://theweek.com/tech/the-new-anthropic-multibillionaires), Wikipedia | Sí |
| Serie A US$124M, mayo 2021 | Wikipedia / comunicados de Anthropic | Sí |
| Serie B US$580M, abril 2022, liderada por FTX (~US$500M) | [The Block](https://www.theblock.co/post/284480), [Blockworks](https://blockworks.co/news/ftx-to-sell-anthropic-shares) | Sí |
| FTX quiebra (nov-2022); Bankman-Fried condenado | Cobertura general | Sí |
| El estado de FTX vende la participación por ~US$1.300M (2024: US$884M + ~US$452M) | [The Block](https://www.theblock.co/post/298010) | Sí |
| Ese paquete hoy valdría más de US$30.000M | [Crypto Briefing](https://cryptobriefing.com/ftx-anthropic-stake-worth-over-30-billion), FourWeekMBA | Estimación de terceros (se dice "valdría") |
| Claude se lanza en marzo de 2023; Amazon y Google invierten miles de millones | Comunicados de Anthropic / Amazon / Google | Sí |

## Puerta de calidad

| G1 | G2 | G3 | G4 | G5 | G6 | G7 | G8 | G9 | G10 | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | 1 | 2 | 2 | 2 | 2 | 2 | 2 | 0 | 2 | 17/20 |

- **G9 en 0 a propósito:** 98 s y 210 palabras. Jefferson pidió ~1:30. Riesgo de retención: para compensar, pasa algo en pantalla cada 1–3 s (niveles, sellos, tarjetas, SFX). Si la retención cae, el recorte de 45 s es: beats 1, 5, 6, 7, 9 y 10.
- G2 en 1: no es un dolor del público; funciona por deseo/curiosidad (dinero, renunciar y ganar).
- Ritmo medido de la voz: **2.15 palabras/s** (más lento que el estimado de 2.4–2.6). Anotado en `contexto/aprendizajes.md`.

## Texto del post

- Descripción: Renunciaron a OpenAI. Cinco años después, la mayor IPO de la historia. Y FTX vendió su parte por una fracción. ¿Tú renunciarías?
- Comentario fijado: Fuentes: Al Jazeera, NPR, CNBC, The Block. Los US$30.000M son una estimación de lo que valdría hoy la parte de FTX.
- Hashtags: #Anthropic #Claude #IA #IPO #Startups
