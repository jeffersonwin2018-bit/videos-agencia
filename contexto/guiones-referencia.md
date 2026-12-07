# Guiones de referencia

> Claude: usa estos modelos y la fórmula de abajo como referencia de estructura, ritmo y estilo.

## La fórmula viral (análisis de 7 referencias de TikTok, 576x1024, 30 fps)

| # | Cuenta | Dur. | Cortes | Formato |
|---|---|---|---|---|
| v0 | @claudesinpermiso | 69 s | 15 | Sketch 3D: humano con gorro rojo vs mascota-caja naranja |
| v1 | @masacresssonica | 21 s | 20 (1 por s) | Sketch 3D: jefe exige cosas absurdas → "Límite alcanzado" → "¡NOOO!" |
| v2 | @hizmtbs | 14 s | 0 | Loop estético (mano + logo girando) |
| v3 | @mg.hand | 12 s | 1 | Interfaz oscura, chat de IA que escribe solo |
| v4 | @marcel.systems | 54 s | 4 | Arena gamer pixel: 3 IAs en 5 rounds con datos reales |
| v5 | @daybi.go | 47 s | 21 | Sketch 3D: humano con lentes vs robot "modelo barato" ($1 vs $200) |
| v6 | @daybi.go | 43 s | 19 | Sketch 3D: robot dorado → "límite… vuelve el JUEVES" (callback) |

1. **Dolor concreto y compartido** (límites, precios, "que no parezca IA"). Humor sobre algo que el espectador vivió ayer, nunca explicación técnica.
2. **Gancho en el segundo 0–1 con conflicto** (pregunta o reclamo). Nunca "hola" ni contexto.
3. **Réplicas de 1–3 s**: corte a quien habla.
4. **Escalada → remate → callback** (repetir una frase anterior al final): hace que lo vean dos veces.
5. **Prueba visual**: tarjeta limpia con el dato (precio, límite, ranking). Es lo que se comparte.
6. **Duración 20–55 s**, algo nuevo cada ~2 s.
7. **Cierre con pregunta para comentarios**, no "sígueme".

## Formatos disponibles
| Formato | Cuándo | Plantilla |
|---|---|---|
| A. Sketch 3D | Diálogo humano vs IA/mascota/cliente, humor sobre un dolor | `SketchEjemplo.tsx` + `Sketch.tsx` |
| B. Narración 3D | Una voz contando historia o dato | `Lluvia.tsx` |
| C. Arena gamer | Comparaciones, rankings, "X vs Y vs Z" | `ArenaDemo.tsx` ("Sin web vs Plantilla vs A medida") |
| D. Historia por niveles | Biografías e historias de empresas, "de cero a X". **El que más le gustó** | `Jensen.tsx` |

## Guion modelo: Jensen Huang (formato D, ~55 s, datos verificados)

> **[GANCHO]** Lavaba platos en un Denny's. Hoy su empresa vale más que toda la economía de Japón.
> **[NIVEL 1 — 1993]** Mil novecientos noventa y tres. Jensen Huang y dos amigos se sientan en ese mismo Denny's a diseñar un chip para gráficos 3D. Ninguno sabía cómo hacerlo.
> **[NIVEL 2 — 1995]** Su primer chip fracasa. Microsoft cambia las reglas, Sega los deja… y les quedan treinta días de dinero.
> **[GAME OVER… CASI]** Jensen vuela a Japón, admite el fracaso en persona, y Sega le da cinco millones para seguir vivo.
> **[NIVEL 3 — 1997]** Despiden a la mitad del equipo y apuestan todo a un chip que tenía que salir perfecto. Sale perfecto.
> **[NIVEL 4 — 1999/2006]** En el noventa y nueve lanzan la primera GPU. En el dos mil seis la abren para que cualquiera programe en ella. Nadie entiende para qué.
> **[NIVEL FINAL — 2012]** Seis años después, unos investigadores entrenan una IA con dos tarjetas de videojuegos… y empieza la era de la inteligencia artificial.
> **[CIERRE]** Hoy NVIDIA vale más de cinco billones de dólares. Y su lema sigue siendo el mismo: estamos a treinta días de quebrar.
> **[CTA]** ¿Y tú, cuántos días le darías a tu idea?

Escenas construidas: lavaplatos con burbujas → lluvia de monedas + barras NVIDIA vs PIB de Japón → diner con 3 gatos y holograma del chip → chip que se parte en rojo ("30 DÍAS") → GAME OVER → avión a Japón → INSERT COIN +$5.000.000 → forja con 1 vida → logro CHIP PERFECTO → GPU + CUDA ítem épico → red neuronal con dos GPU → ciudad de datos + contador a $5 billones + chaqueta de cuero → "30 DÍAS" → caja de comentario.

## Guion en revisión: Historia de Anthropic (narración 3D o por niveles)
- **Problema:** gancho al revés. Abre con "Anthropic nació en 2021…" y lo fuerte llega en el segundo 10.
- **Gancho propuesto:** *"La empresa detrás de Claude acaba de hacer la mayor salida a bolsa de la historia. Hace cinco años eran siete personas que renunciaron a OpenAI."*
- **Correcciones de dicción:** s.2 "decisión" → **"escisión"**; s.51 "defender" → **"depender"**.
- **Datos verificados:** IPO 19-nov-2026, la mayor de la historia (~US$81 mil millones); 7 cofundadores; US$124 M en mayo de 2021; Serie B de US$580 M en abril de 2022 liderada por FTX.

## Sketch propuesto: cliente vs mascota Xapiensys
- Tema: "¿por qué mi negocio no aparece en Google?" (plantilla `SketchEjemplo`). Aún sin guion escrito.
