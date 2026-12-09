# No aprendas a programar. Aprende a leer código.

```yaml
id: LeerCodigo
marca: jefferson
pilar: J4                      # contracorriente
objetivo: alcance              # comentarios: el CTA divide opiniones
formato: B                     # narración 3D, tratamiento cinematográfico (niebla, haces de luz, grano, monolito de código)
duracion_objetivo_s: 48
palabras: 114                  # 2.44 palabras/s medidas (voz "Brian", eleven-v4)
voz: elevenlabs                # eleven-v4 vía fal, voz "Brian", language_code es, stability 0.45
musica: tension                # Sonilo v1.1 (leer-codigo-sonilo-a.m4a, 60 s)
envio: "Se lo manda al amigo que copia todo de ChatGPT, o al que dice que ya no vale la pena aprender a programar"
cta: "¿Tiene sentido, o es una excusa para no aprender? Discútemelo."
puntaje_puerta: 18/20
estado: producido              # render 2026-12-09: out/leer-codigo.mp4 (sin música) y out/leer-codigo_musica.mp4
```

> Sale de la agenda (`agenda/2026-12-09.md`, j1209c, puerta 16). Cambios para producir: el título pasa a ser el gancho (se entiende solo y choca), y se agrega un dato verificado (Veracode) para que "el problema es saber si está bien" no quede en opinión. Con eso G5 y G6 suben a 2.

## Ganchos (3 familias distintas)

| Var. | Familia | Voz (0–2 s) | Texto en pantalla | Primer cuadro |
|---|---|---|---|---|
| A (usado) | Contracorriente | NARRADOR: "No aprendas a programar. Aprende a leer código." | NO APRENDAS A PROGRAMAR → APRENDE A LEER CÓDIGO | Monolito de código gigante en la oscuridad, contrapicado, haz de luz encima |
| B | Número que no cuadra | NARRADOR: "Cuarenta y cinco de cada cien. Tantas respuestas de IA traían un hueco de seguridad." | 45 DE 100 | Muro de 100 bloques que se pone rojo |
| C | Situación reconocible | NARRADOR: "—Funciona. —¿Y por qué funciona? —…" | ¿Por qué funciona? | La lupa sobre una línea de código |

B se puede probar como Trial Reel: es el mismo cuerpo con los primeros 3 s cambiados.

## Guion por beats

| # | t (s) | Voz | Pantalla | Visual / escena | Cámara | SFX | Énfasis |
|---|---|---|---|---|---|---|---|
| 1 | 0–3.6 | No aprendas a programar. Aprende a leer código. | NO APRENDAS A PROGRAMAR → APRENDE A **LEER CÓDIGO** | Monolito de código en un vacío con niebla; un escáner ámbar barre el código | contrapicado, push-in lento | braam, impacto, escáner | leer |
| 2 | 3.6–6.9 | Hoy una IA te escribe una función en segundos. | 01 EL PROBLEMA · cronómetro "IA ESCRIBIENDO 2.6s" | Núcleo de IA (icosaedro) dispara las líneas al monolito | órbita lateral | tecleo rápido, ding | segundos |
| 3 | 6.9–9.2 | El problema es saber si está bien. | ¿ESTÁ BIEN? | La línea 7 (`WHERE id=" + pedido.id`) parpadea en rojo | push-in a la línea | glitch | bien |
| 4 | 9.2–16.4 | Veracode lo probó con más de cien IAs: cuarenta y cinco de cada cien respuestas traían una falla de seguridad. | **45 DE 100 · FALLA DE SEGURIDAD** + fuente | Muro de 100 bloques; 45 se ponen rojos uno por uno (momento compartible) | grúa lateral | riser, error, impacto | seguridad |
| 5 | 16.5–20.3 | Escribir se volvió barato. Revisar, no. | ESCRIBIR: BARATO / REVISAR: NO. | Cubo pequeño en un pedestal / monolito "REVISAR" que sale del piso | primer plano / contrapicado con temblor | ding / braam + derrumbe | revisar |
| 6 | 20.3–23.8 | El que lee código encuentra el error antes que el cliente. | ERROR ENCONTRADO → ANTES QUE EL CLIENTE ✓ | El gato narrador con lupa; la lupa baja hasta la línea y aparece el bicho rojo | 3/4 del gato, luego macro sobre la lupa | escáner, error, ding | error |
| 7 | 23.8–27.1 | El que solo copia… lo encuentra en producción. | CTRL+C / CTRL+V → notificación del cliente + PRODUCCIÓN · ERROR 500 | Copias grises del monolito; pasillo de servidores en alarma roja con el bicho gigante | dolly por el pasillo, temblor | pop ×3, impacto, alarma | producción |
| 8 | 27.1–32.6 | Practica al revés: toma código que funciona, y explícalo línea por línea. | ◄◄ REW · AL REVÉS / CÓDIGO QUE FUNCIONA ✓ / tarjeta "LÍNEA N → qué hace" | Rebobinado VHS; todo en verde; travelling vertical línea por línea | dolly atrás, travelling vertical | rewind, ding, ticks | línea |
| 9 | 32.6–38.3 | Si no lo puedes explicar, no lo entiendes. Y si no lo entiendes… no es tuyo. | ¿LO PUEDES EXPLICAR? → **NO ES TUYO.** | Primer plano del gato con "?" flotando; las líneas se desprenden y se van | primer plano / plano abierto | pops, swell, impacto | tuyo |
| 10 | 38.3–42.7 | Programar es escribir. Ser programador… es leer. | PROGRAMAR = ESCRIBIR / SER PROGRAMADOR = **LEER** | **Callback** del plano 1: el código vuelve a su lugar, el gato lee bajo un haz de luz y el escáner barre de nuevo | mismo contrapicado del gancho | subdrop, riser, braam | leer |
| 11 | 42.7–48.3 | ¿Tiene sentido, o es una excusa para no aprender? Discútemelo. | ¿TIENE SENTIDO O ES UNA EXCUSA? · caja "Comenta: SENTIDO o EXCUSA" | Grúa hacia arriba | grúa | pop, tecleo | discútemelo |

Subtítulos palabra por palabra en español (cifras: 100, 45) + línea en inglés debajo.

## Datos y fuentes

| Dato dicho en el video | Fuente | Verificado |
|---|---|---|
| Veracode probó más de 100 modelos de IA; en el 45 % de las tareas el código traía una vulnerabilidad (OWASP Top 10) | [Veracode, nota de prensa (30-jul-2025)](https://www.veracode.com/press-release/ai-generated-code-poses-major-security-risks-in-nearly-half-of-all-development-tasks-veracode-research-reveals/), [Help Net Security](https://www.helpnetsecurity.com/2025/08/07/create-ai-code-security-risks/) | Sí, 2026-12-09. Ojo: es 45 % de 80 tareas de prueba elegidas por su riesgo de seguridad, no "de todo el código de IA". Por eso la voz dice "respuestas" y la tarjeta cita la prueba |
| (Respaldo, no dicho) 66 % de los programadores dice que su mayor frustración son respuestas de IA "casi correctas"; solo 33 % confía en su precisión | [Stack Overflow Developer Survey 2025](https://stackoverflow.blog/2025/07/29/developers-remain-willing-but-reluctant-to-use-ai-the-2025-developer-survey-results-are-here), [The Register](https://www.theregister.com/2025/07/29/coders_are_using_ai_tools/) | Sí. Sirve para el comentario fijado o una parte 2 |

## Puerta de calidad

| G1 | G2 | G3 | G4 | G5 | G6 | G7 | G8 | G9 | G10 | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | 1 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 1 | 18/20 |

- G2 en 1: el dolor ("copio y no sé si está bien") es real para estudiantes y juniors, pero no lo vivió todo el público.
- G10 en 1: "si no lo entiendes, no es tuyo" roza la frase de póster. Se queda porque prepara el remate.
- Duración 48 s y 114 palabras: dentro de la regla.

## Texto del post

- Descripción: Escribir código se volvió barato. Revisarlo, no. ¿Tiene sentido o es una excusa?
- Comentario fijado: El dato: Veracode probó +100 modelos de IA en 80 tareas y en el 45 % el código traía una falla de seguridad (2025). Y en la encuesta de Stack Overflow, solo 33 % de los programadores confía en lo que escribe la IA.
- Hashtags: #Programacion #IA #AprenderAProgramar #DesarrolloWeb #Codigo
