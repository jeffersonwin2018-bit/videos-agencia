# Le pedí la misma web a tres IAs

```yaml
id: JeffersonTresIAsUnaWeb
marca: jefferson
pilar: J2                      # IA sin humo (puente hacia Xapiensys)
objetivo: alcance
formato: C                     # arena gamer: 3 rounds + tabla
duracion_objetivo_s: 48
palabras: ~115
voz: elevenlabs                # narrador
musica: synthwave              # drop en la tabla final (beat 6)
envio: "Se lo manda al amigo que dice 'para qué pagas una web si la IA te la hace'"
cta: "¿Cuál contratarías tú? ¿O la harías a mano?"
puntaje_puerta: 13/20          # NO producir hasta hacer la prueba real (G5 = 0)
estado: idea
```

> **Bloqueado por G5.** Este guion depende de una prueba que todavía no existe. Los `[RESULTADO]` se rellenan solo con lo que pase de verdad, con capturas reales (formato E dentro de la arena). Si el resultado sale aburrido (las tres lo hacen bien), el video cambia de ángulo, no se maquilla.

## La prueba (hacer antes de escribir la versión final)

- Mismo prompt exacto para las 3 herramientas: "Web de una pollería en Villa El Salvador: menú con precios, botón de WhatsApp, ubicación y horario. Que cargue bien en celular."
- Medir lo mismo en las tres: ¿abre en celular?, ¿el botón de WhatsApp funciona?, ¿se puede publicar sin saber programar?, tiempo hasta tener algo usable, costo.
- Guardar capturas y grabación de pantalla en `public/images/` y `public/video/`.

## Ganchos

| Var. | Familia | Voz (0–2 s) | Texto en pantalla | Primer cuadro |
|---|---|---|---|---|
| A | Prueba en curso | Le pedí la misma web a tres IAs. Una [RESULTADO más llamativo]. | 3 IAs · 1 web | Arena pixel, 3 luchadores-monitor, "ROUND 1" |
| B | Contracorriente | "La IA ya hace webs." Sí. Te enseño cuáles funcionan. | ¿Funcionan de verdad? | Celular con 3 webs lado a lado |
| C | Número que no cuadra | Tres IAs, una pollería y [N] minutos. | [N] MIN | Cronómetro + pollo a la brasa pixel |

## Guion por beats (esqueleto)

| # | t (s) | Voz | Pantalla | Visual / escena | Cámara | SFX | Énfasis |
|---|---|---|---|---|---|---|---|
| 1 | 0–3 | GANCHO | | Arena, 3 luchadores | push-in | riser | |
| 2 | 3–7 | Mismo pedido: menú, WhatsApp, ubicación. Para una pollería de Villa El Salvador. | El pedido | Pergamino pixel con el prompt | paneo vertical | whoosh | pollería |
| 3 | 7–15 | ROUND 1 — ¿Abre bien en celular? [RESULTADO] | ROUND 1/3 | Capturas reales en mockup de celular | punch-in al fallo | golpe | celular |
| 4 | 15–23 | Pero el cliente no lee, escribe. ROUND 2 — el botón de WhatsApp. [RESULTADO] | ROUND 2/3 | Dedo tocando el botón (grabación real) | zoom al botón | beam / fail | WhatsApp |
| 5 | 23–31 | Entonces, ¿quién la publica? ROUND 3 — subirla a internet sin saber código. [RESULTADO] | ROUND 3/3 | Barra de vida de cada IA bajando | sacudida en el KO | KO | publica |
| 6 | 31–38 | **Tabla final**: [ganadora], [segunda], [tercera]. Tiempo y costo de cada una. | RESULTADOS | **Tarjeta-dato** con fuente/fecha de la prueba (momento compartible) | estático | monedas | [ganadora] |
| 7 | 38–44 | Remate: lo que ninguna hizo [p. ej. "ninguna puso a la pollería en Google"]. | | Callback al pedido del beat 2 con el punto que quedó sin cumplir en rojo | push-in | glitch | ninguna |
| 8 | 44–48 | ¿Cuál contratarías tú? ¿O la harías a mano? | | Caja de comentario pixel | zoom suave | tecleo | |

## Datos y fuentes

| Dato | Fuente | Verificado |
|---|---|---|
| Todos los resultados | Prueba propia, con fecha y capturas | Pendiente |
| Precios de cada herramienta | Página de precios oficial de cada una | Pendiente |

## Puerta de calidad (estado actual)

| G1 | G2 | G3 | G4 | G5 | G6 | G7 | G8 | G9 | G10 | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | 1 | 2 | 2 | 0 | 2 | 1 | 1 | 1 | 1 | 13/20 |

Qué cambiar:
- G5: hacer la prueba. Sin eso no hay video.
- G2: el dolor es tibio para quien no tiene negocio. Si la prueba revela un fallo concreto (el botón de WhatsApp no funciona, no carga en celular), subirlo al gancho.
- G8: la arena ya existe (`ArenaDemo`); el costo extra es grabar pantallas reales. Vale la pena: es lo que vuelve creíble el video.
- Puente a Xapiensys: el remate (beat 7) apunta a lo que ninguna IA resuelve sola. Sin decir "contrátame".
