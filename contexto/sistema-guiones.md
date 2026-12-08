# Sistema de guiones — motor Claude + Remotion + fal

> Claude: lee este archivo junto con `estilo-y-tono.md`, `guiones-referencia.md` e `ideas-agencia.md` antes de proponer ideas o escribir un guion. Todo guion sale en el formato de `guiones/_plantilla.md` y pasa la **puerta de calidad** (sección 6) antes de gastar voz, imágenes o render.

## 0. Por qué existe este sistema

Cada video cuesta: grabación de Jefferson, imágenes fal, 10–20 min de render y 1 de los 1–2 videos posibles por sesión. El sistema mueve el esfuerzo **antes** de producir: se descartan ideas en papel, no en render.

Tres verdades de las que parte (fuentes al final):

1. **Lo que decide la distribución es retención + envíos.** Instagram ha señalado como señales principales el tiempo de visualización, likes por alcance y **envíos por alcance** (los envíos pesan más para llegar a no seguidores). YouTube Shorts mide "visto vs. deslizado". TikTok, permanencia y repeticiones. Traducción: gancho que frena el dedo, cuerpo que no suelta y **un momento que alguien quiera mandarle a otra persona**.
2. **Viral ≠ clientes.** El algoritmo optimiza lo que le gusta a más gente, no a la gente que compra. Un video de Jensen Huang puede hacer 200 mil vistas de chicos de 17 años y cero clientes; un sketch sobre "tu pollería no sale en Google" puede hacer 4 mil vistas y dos mensajes de dueños de negocio. Por eso **cada video tiene un solo objetivo declarado** (alcance, confianza o conversión) y se mide contra ese objetivo.
3. **El gancho es la variable más barata de probar.** En Remotion, cambiar los primeros 3 s es cambiar props, no rehacer el video. El sistema produce **2–3 variantes de gancho por guion** y las prueba (sección 8).

## 1. Dos marcas, dos trabajos

| | **Jefferson (@jeffersonluneic · JinfaX)** | **Xapiensys (@jinfaxtech + Facebook)** |
|---|---|---|
| Trabajo | Alcance e identidad: que lo conozcan y lo sigan | Confianza y clientes: que un dueño de negocio escriba |
| Audiencia | Jóvenes y adultos interesados en tech, IA, emprender | Dueños de negocios locales (Lima Sur, Villa El Salvador), 25–55 años |
| Dónde vive esa audiencia | TikTok, Reels, Shorts | **Facebook** + Reels + TikTok local. No asumir que el dueño de la ferretería está en TikTok |
| Voz narrativa | Jefferson + gato narrador | Mascota robot Xapiensys + "cliente" (sketch) o Jefferson |
| Mezcla de objetivos | 70% alcance · 25% confianza · 5% conversión | 30% alcance local · 50% confianza · 20% conversión |
| Puente entre las dos | Bio y comentario fijado apuntan a Xapiensys. 1 de cada ~6 videos personales muestra trabajo real de la agencia ("construyendo en público") | Se reutilizan los formatos que funcionen en la personal, adaptados a dolor de negocio |

## 2. Pilares de contenido

Cada idea pertenece a **un** pilar. Si no cabe en ninguno, no se hace.

### Jefferson
| Pilar | Qué es | Formato típico | Objetivo |
|---|---|---|---|
| J1. De cero a X | Biografías e historias de empresas tech con datos verificados | D (niveles) | Alcance |
| J2. IA sin humo | Comparaciones y pruebas reales de herramientas, con resultado y fuente | C (arena) | Alcance + confianza |
| J3. Construyo en público | Lo que está construyendo, cuánto costó, qué falló (el error como dato) | B (narración) / E (pantalla real) | Confianza |
| J4. Contracorriente | Una opinión técnica defendible que choca con lo que todos repiten | B / A | Alcance (comentarios) |

### Xapiensys
| Pilar | Qué es | Formato típico | Objetivo |
|---|---|---|---|
| X1. El dolor del local | Situación que el dueño vivió ayer: no sale en Google, pierde pedidos por WhatsApp, cliente que pide "pásame tu web" | A (sketch) | Alcance local + confianza |
| X2. Antes / después real | Web o sistema real rehecho, con captura y resultado medible | E (pantalla real) | Confianza → conversión |
| X3. Los números | Cuánto cuesta no tener X, comparativa de opciones (sin web vs. plantilla vs. a medida) | C (arena) | Confianza |
| X4. Demo en 30 s | Una automatización funcionando de verdad (bot que toma pedidos, catálogo, reservas) | E + motion | Conversión |
| X5. Mito vs. realidad | "Mi sobrino me la hace", "una web cuesta 5 mil", "con Facebook basta" | A / C | Alcance local |

### Formatos del motor
- **A. Sketch 3D** — diálogo, réplicas de 1–3 s, humor sobre un dolor.
- **B. Narración 3D** — una voz contando una historia o un dato.
- **C. Arena gamer** — X vs. Y vs. Z en rounds, con tabla de resultados y fuente.
- **D. Historia por niveles** — "de cero a X", NIVEL N / GAME OVER / LOGRO.
- **E. Prueba real (nuevo)** — capturas o grabación de pantalla reales animadas en Remotion (mockup de celular/laptop, zoom a la parte que importa, cursor, antes/después con cortina). Para clientes, **una captura real vale más que diez imágenes de IA**: las imágenes fal se reservan para ambientar, nunca para "probar" un resultado.

## 3. Anatomía de un guion (30–55 s)

Ritmo de voz (ElevenLabs en español, estimado): **~2.4–2.6 palabras/s**. Se mide con el primer audio real y se anota en `aprendizajes.md`.
30 s ≈ 70 palabras · 40 s ≈ 95 · 55 s ≈ 130. Si el guion pasa de 135 palabras, se corta, no se acelera la voz.

| Tramo | Tiempo | Trabajo | Regla |
|---|---|---|---|
| **1. Gancho** | 0–2 s | Frenar el dedo | Conflicto, contraste o una promesa concreta. Voz, texto en pantalla (3–6 palabras) y primera imagen dicen **lo mismo**. Nada de "hola", logo ni contexto |
| **2. Contexto mínimo** | 2–6 s | Que se entienda de qué va | Una frase. Quién, dónde, qué estaba en juego |
| **3. Escalada** | 6 s – 75% | Sostener | Cadena **"pero / entonces"**, nunca "y luego". Cada 6–10 s se abre una pregunta nueva antes de cerrar la anterior (re-gancho). Algo nuevo en pantalla cada ~2 s |
| **4. Momento compartible** | en el 60–80% | Provocar el envío | El dato, la frase o la tarjeta que alguien le mandaría a otro. Se diseña a propósito (sección 5) |
| **5. Remate + callback** | últimos 5 s | Cerrar el bucle | Repetir una frase o imagen del inicio con sentido nuevo. Si se puede, que el último cuadro empate con el primero (bucle) |
| **6. CTA** | último 1–2 s | Siguiente acción | Según objetivo (sección 7). Uno solo |

## 4. Banco de ganchos

Siempre escribir **3 ganchos** por guion, de **familias distintas**, y elegir con la rúbrica.

| Familia | Plantilla | Ejemplo |
|---|---|---|
| Contraste extremo | "[Origen humilde]. Hoy [resultado enorme]." | "Lavaba platos en un Denny's. Hoy su empresa vale más que Japón." |
| Pérdida concreta | "Tu [negocio] está perdiendo [X] por [causa invisible]." | "Tu pollería pierde pedidos cada noche y no lo sabes." |
| Prueba en curso | "Le di [tarea] a [N] [herramientas]. Una [resultado inesperado]." | "Le pedí la misma web a tres IAs. Una ni siquiera abrió." |
| Contracorriente | "[Creencia común] está mal. [Razón en 5 palabras]." | "No necesitas una web. Necesitas que te encuentren." |
| Situación reconocible | Cita textual de algo que el espectador escuchó ayer | "—¿Tienes página web? —Tengo Facebook." |
| Número que no cuadra | "[Cifra] por [cosa absurda]." | "Ochenta soles al mes por una web que nadie visita." |
| Error propio | "Perdí [X] haciendo [Y]. Esto aprendí." | "Perdí un cliente por responder en dos horas." |

Reglas del gancho:
- Concreto mata abstracto: "pollería en Villa El Salvador" > "negocio local". Nombrar el distrito también ayuda al descubrimiento local.
- Si el gancho necesita la segunda frase para entenderse, está mal.
- El texto en pantalla **no** repite la frase completa: la resume o la tensiona (voz: "Le pedí la misma web a tres IAs" → texto: "3 IAs · 1 web · 0 excusas").
- Prohibido: preguntas que se responden con "no" ("¿Sabías que…?"), "en este video te voy a contar", clickbait que el video no paga.

## 5. Diseñar el envío (sends)

Pregunta obligatoria en cada ficha: **¿a quién se lo mandaría el espectador y por qué?**

- Jefferson: "a mi amigo que dice que la IA no sirve", "a mi pata que quiere emprender".
- Xapiensys: "al dueño del local de la esquina", "a mi tío que tiene la ferretería", "a mi socio".

Mecanismos que generan envíos: una **tarjeta-dato** limpia (precio, ranking, antes/después) que se entiende sin audio; una **frase citable** de ≤ 10 palabras; una situación tan reconocible que el envío es el chiste ("esto eres tú").

Recordatorio: buena parte de la gente ve sin sonido al principio. El gancho y la tarjeta-dato deben funcionar **en silencio** (texto en pantalla + subtítulos).

## 6. Puerta de calidad (antes de producir)

Puntuar 0–2 cada criterio. **Se produce con ≥ 15/20 y sin ningún 0 en G1, G2 o G5.** Entre 12 y 14 se reescribe. Menos de 12, se descarta o vuelve al banco.

| # | Criterio | 0 | 1 | 2 |
|---|---|---|---|---|
| G1 | Gancho 0–2 s | Contexto o saludo | Interesante pero tibio | Conflicto/contraste que se entiende en silencio |
| G2 | Dolor o deseo concreto | Abstracto ("la tecnología") | Genérico | Algo que el público vivió esta semana |
| G3 | Encaje de marca | No es pilar | Pilar forzado | Pilar claro y objetivo declarado |
| G4 | Escalada | Lista de datos | Algo de tensión | Cadena pero/entonces con re-gancho cada 6–10 s |
| G5 | Verdad | Dato sin fuente o inventado | Fuente débil | Datos verificados y fuente anotada |
| G6 | Momento compartible | No hay | Hay pero débil | Tarjeta o frase que se manda sola |
| G7 | Remate | Se apaga | Cierra | Callback o giro que invita a re-ver |
| G8 | Factibilidad del motor | Pide personas realistas o video IA | Exige mucho render | Cabe en un formato A–E con lo que ya existe |
| G9 | Duración | > 60 s o < 15 s | 55–60 s | 20–55 s y ≤ 135 palabras |
| G10 | Voz de la marca | Cursi, autopromoción, clichés | Correcto pero plano | Seco, directo, con criterio propio |

Además, antes de producir: búsqueda web para verificar cada dato y **lectura en voz alta** (teleprompter del panel): si una frase cuesta decirla, a la IA también le sonará rara.

## 7. CTA según objetivo

| Objetivo | CTA | Ejemplo |
|---|---|---|
| Alcance | Pregunta que divide opiniones o pide experiencia | "¿Cuántos días le darías a tu idea?" |
| Confianza | Pregunta sobre su caso o invitación a ver la parte 2 | "¿Tu negocio sale en Google? Búscalo y dime en qué puesto." |
| Conversión | Palabra clave → mensaje directo con algo de valor gratis | "Comenta WEB y te mando cómo sale tu negocio en Google, gratis." |

Reglas: nunca "sígueme" como CTA principal. Máximo **1 video de conversión por cada 4 de valor** en Xapiensys. Toda palabra clave debe tener respuesta lista (plantilla de DM y la mini-auditoría gratis definida) **antes** de publicar.

## 8. Producción y prueba de ganchos

1. La ficha define 2–3 ganchos (`hooks[]`). La composición en Remotion recibe el gancho por props: el cuerpo se renderiza una vez y solo cambian los primeros 2–4 s.
2. Publicar la variante A normal. Probar B (y C) como **Trial Reels** de Instagram (se muestran primero a no seguidores) o en días distintos en Shorts/TikTok.
3. La variante ganadora se queda como gancho oficial y su familia suma un punto en `contexto/aprendizajes.md`.
4. Mismo archivo a TikTok, Reels, Shorts y Facebook Reels (cambia solo el texto del post). Cuatro tiradas por el costo de una.

## 9. Medir y aprender

Registrar cada video en `contexto/registro-videos.md` a las 48 h y a los 7 días. Diagnóstico:

| Síntoma | Problema | Acción |
|---|---|---|
| Se van en los primeros 3 s / "deslizado" alto en Shorts | Gancho | Cambiar familia de gancho; primer cuadro más claro en silencio |
| Buena retención a 3 s, caída en la mitad | Escalada | Más "pero/entonces", re-gancho antes del segundo 15, cortar contexto |
| Buena retención, pocos envíos | Momento compartible | Tarjeta-dato más clara; frase citable |
| Muchas vistas, cero mensajes | Objetivo o audiencia equivocados | Normal en contenido de alcance; si era de conversión, el tema atrae a quien no compra |
| Pocas vistas, mensajes de dueños | **Funciona**. No es un fracaso | Hacer más de ese pilar |

Cada 10 videos: resumir en `contexto/aprendizajes.md` qué familias de gancho, pilares y formatos ganan, y ajustar las mezclas de la sección 1. **Los datos propios mandan sobre este documento.**

## 10. Cadencia realista

Con 1–2 videos por sesión: **3 por semana** (2 Xapiensys + 1 Jefferson) se sostiene; más que eso baja la calidad. Mejor 3 que pasen la puerta que 7 que no. Generar la voz de 2–3 guiones juntos y revisar la pronunciación de nombres propios antes de renderizar.

## 11. Música

La música sostiene, no protagoniza: si se nota, está alta.

- **Biblioteca propia primero** (`public/music/<mood>/`, ver `public/music/LEEME.md`). Solo pistas con fila en `licencias.csv`.
- **Si ninguna encaja:** generar con fal una pista a medida de la duración exacta. Por precio y licencia: Stable Audio 3 Medium (~US$0.04 por pista, entrenado con datos licenciados) o Sonilo (~US$0.0025/s, licencia comercial). ElevenLabs Music solo si hace falta más calidad (~US$0.60/min).
- **Mood por formato:** A sketch → `groove` · B narración → `lofi`/`tension` · C arena → `synthwave` · D niveles → `synthwave`/`tension` + `epico` en el logro final · E prueba real → `lofi`.
- **Mezcla:** voz a −14 LUFS; música a −22 LUFS que baja ~10 dB sola cuando hay voz (sidechain). Sin silencio al inicio: la música ya suena en el cuadro 0. El **drop** de la pista se alinea con el momento compartible o el remate (`--drop=SEG`).
- **La música se mezcla después del render** (`npm run musica -- mezclar`, segundos con ffmpeg). Así se cambia de pista sin volver a renderizar, y el render original sirve como versión **sin música** para poner un audio en tendencia dentro de TikTok/Instagram cuando convenga.
- "Sin copyright" casi nunca significa sin condiciones: muchas pistas piden atribución o están en Content ID (YouTube reclama los ingresos; Instagram/Facebook pueden silenciar). Por eso se registra la licencia de cada una.

## Fuentes de la investigación (dic. 2026)

- Señales de Instagram (watch time, likes y envíos por alcance; envíos pesan más para no seguidores): [Social Media Today](https://www.socialmediatoday.com/news/instagram-shares-algorithm-2025/738034/), [Buffer](https://buffer.com/resources//instagram-algorithms/).
- "Visto vs. deslizado" en Shorts y ausencia de un umbral oficial: [YouTube Help](https://support.google.com/youtube/answer/12220281), [Buffer](https://buffer.com/resources/the-creators-guide-to-youtube-shorts-analytics).
- Gancho visual + hablado + texto alineados (Kallaway, resúmenes de terceros): [SozAI](https://sozai.app/transcript/create-hooks-better-than-99-percent-people/), [Recapio](https://recapio.com/digest/how-to-create-a-killer-hook-impossible-to-skip-by-kallaway).
- Regla "pero / entonces" y bucles abiertos: [SozAI](https://sozai.app/transcript/master-storytelling-beginner-advanced/), [Kitces (Nate Hoskin)](https://kitces.com/wp-content/uploads/2024/04/Nate-Hoskin-Scripting-Process-April-2024-Kitces-Summit.pdf).
- Vistas ≠ ventas; dar hasta que pidan: [Postiz sobre Hormozi](https://postiz.com/blog/hormozi-2026-audience-growth-playbook), [Shortform](https://www.shortform.com/podcast/episode/the-game-w-alex-hormozi-2026-06-30-episode-summary-how-to-create-content-that-leads-to-buyers-ep-983).
- Primer tramo como el que más audiencia pierde (documento de producción de MrBeast, autenticidad no confirmada): [Simon Willison](https://simonwillison.net/2024/Sep/15/how-to-succeed-in-mrbeast-production/).
- Pipelines parecidos (Claude Code + Remotion + TTS): [claude-faceless-shorts-creator](https://github.com/hassancs91/claude-faceless-shorts-creator) (beats como contrato, cuadro 0 = miniatura, QA de cuadros antes de entregar, guardar los medios generados), [short-video-maker](https://unpkg.com/short-video-maker@1.3.0/README.md), [template-prompt-to-video de Remotion](https://github.com/remotion-dev/template-prompt-to-video).

> Los porcentajes de retención que circulan en blogs (p. ej. "65% a los 3 s") no tienen metodología publicada. Se usan como orientación; el umbral real sale de nuestro propio registro.
