# Compute por niveles (formato D, ~46 s, 1080x1920@30)

Base: guion de Gemini, reescrito. Datos verificados (ver abajo).

## Qué se cambió y por qué
- Gancho: Gemini abría con "Hi guys, what's up?" (regla: nunca saludo, conflicto en 0–1 s).
- Dato roto: "1995 = 1 gigaflop → hoy mil millones de veces más rápido" es falso. En 1997 ASCI Red ya hacía ~1 teraflop. La cifra correcta es **más de un millón de veces**.
- "COMPUTE: O(2^n)" mezcla complejidad algorítmica con crecimiento de hardware. Un dev lo nota. Se quita.
- "Algoritmos en tiempo real bajaron el costo a órbita" es incorrecto: la causa es la reutilización de cohetes.
- Sin cierre motivacional ("Stay sharp"). Remate con callback al gancho + pregunta para comentarios.
- Sin clips de video IA (regla del proyecto). El movimiento lo hace Remotion.

## Guion (voz EN, subtítulos ES)

| t | EN (voz) | ES (subtítulo) | Visual |
|---|---|---|---|
| 0–4 s | In 1997, one machine hit one teraflop. The world called it a miracle. | En 1997, una máquina llegó a 1 teraflop. El mundo lo llamó un milagro. | Pantalla negra → "INSERT COIN" → LEVEL 1 |
| 4–13 s | ASCI Red. Over nine thousand processors. One trillion operations per second. The fastest computer on Earth. | ASCI Red. Más de nueve mil procesadores. Un billón de operaciones por segundo. La más rápida del planeta. | LV1 1997: sala de racks pixel/neón, contador sube a 1 TFLOPS |
| 13–24 s | Level two. El Capitan. One point seven exaflops. More than a million times faster. | Nivel dos. El Capitan. 1,7 exaflops. Más de un millón de veces más rápida. | LV2 hoy: data center (imagen fal) + contador 10^12 → 10^18, barra de "poder" desbordando |
| 24–35 s | Level three. A kilo to orbit cost fifty-four thousand dollars on the Shuttle. Reusable rockets: about twenty-seven hundred. Twenty times cheaper. | Nivel tres. Un kilo a órbita costaba 54 mil dólares en el Shuttle. Con cohetes reutilizables, unos 2,700. Veinte veces menos. | LV3: cohete aterrizando (imagen fal) + tarjeta comparativa $54,500 vs $2,700 |
| 35–42 s | When something gets twenty times cheaper, someone builds what used to be impossible. | Cuando algo se vuelve veinte veces más barato, alguien construye lo que antes era imposible. | Texto grande, palabra clave en amarillo, punch-in |
| 42–46 s | In 1997, one teraflop was a miracle. Today it's a rounding error. What are you building with it? | En 1997, un teraflop era un milagro. Hoy es un error de redondeo. ¿Y tú, qué estás construyendo con eso? | LOGRO DESBLOQUEADO + caja de comentario tecleándose |

## Datos (verificados el 2026-12-07)
- ASCI Red (Sandia, Intel): primer sistema teraflop, nº 1 del TOP500 de jun-1997 a jun-2000, ~1.07 TFLOPS Linpack, ~9,152 núcleos. https://top500.org/resources/top-systems/asci-red-sandia-national-laboratory
- El Capitan (LLNL): 1.742 EFLOPS HPL (nov-2024); medición posterior 1.809 EFLOPS. 1.742e18 / 1.068e12 ≈ 1.6 millones de veces. https://www.top500.org/news/el-capitan-achieves-top-spot-frontier-and-aurora-follow-behind/
- Shuttle ≈ $54,500/kg a LEO vs Falcon 9 ≈ $2,720/kg (precio publicitario, 22,800 kg): ~20x. Estudio NASA: https://ntrs.nasa.gov/citations/20200001093
- Ojo: El Capitan ya no es el nº 1 en la lista de jun-2026. Decir "El Capitan" sin "el más rápido".
