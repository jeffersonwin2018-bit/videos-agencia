# La torta que se vendió en otro lado

```yaml
id: XapiensysWhatsappDosHoras
marca: xapiensys
pilar: X1                      # el dolor del local
objetivo: confianza
formato: A                     # sketch: dueña (gata NPC con gorro de pastelera) vs. robot Xapiensys + chat animado
duracion_objetivo_s: 42
palabras: 104                  # ~42 s a 2.5 palabras/s
voz: elevenlabs                # dueña (adulta, cálida), robot (la misma voz del video de la pollería), cliente (joven)
musica: groove                 # drop en el beat 6 (tarjeta de las 3 funciones)
envio: "Se lo manda a la tía de la pastelería o al dueño que siempre responde tarde, porque 'eres tú'"
cta: "¿Cuánto tarda tu negocio en responder un WhatsApp? Sé honesto."
puntaje_puerta: 19/20
estado: aprobado               # falta revisión de Jefferson
```

## Ganchos

| Var. | Familia | Voz (0–2 s) | Texto en pantalla | Primer cuadro |
|---|---|---|---|---|
| A | Situación reconocible | CLIENTE: "¿Tienen torta de tres leches para hoy?" | 9:41 p. m. | Chat de WhatsApp genérico (sin logo) a pantalla completa; la burbuja del cliente aparece con doble check gris |
| B | Pérdida concreta | ROBOT: "Tu pastelería no pierde clientes por el precio. Los pierde por el visto." | Los pierde el "visto" | Torta en vitrina; un doble check que se pone azul y la torta se apaga |
| C | Número que no cuadra | ROBOT: "Dos horas para contestar 'sí hay'." | 2 h para decir "sí hay" | Reloj que gira rápido sobre la burbuja "Sí hay, joven 😊" |

Recomendado publicar A (se entiende en silencio: cualquiera ha visto ese chat). B y C como Trial Reels.

## Guion por beats

| # | t (s) | Voz | Pantalla | Visual / escena | Cámara | SFX | Énfasis |
|---|---|---|---|---|---|---|---|
| 1 | 0–3 | CLIENTE: ¿Tienen torta de tres leches para hoy? | 9:41 p. m. | Chat genérico; burbuja del cliente con hora | push-in al chat | pop de mensaje | hoy |
| 2 | 3–6 | DUEÑA: Sí hay, joven. / CLIENTE: Ya compré en otro lado. | 11:52 p. m. · 2 h 11 min | El reloj del chat corre de 9:41 a 11:52; llega la respuesta y al instante la del cliente | corte seco + punch-in en "11:52" | reloj acelerado + pop | otro lado |
| 3 | 6–9 | DUEÑA: ¡Pero estaba horneando! / ROBOT: Y él estaba antojado. | | Dueña con bandeja humeante → robot cruzado de brazos | corte a cada réplica | horno "ding" | antojado |
| 4 | 9–13 | DUEÑA: No puedo estar pegada al celular todo el día. / ROBOT: No tienes que. Tu WhatsApp puede contestar solo. | | Dueña con harina hasta los codos; el celular vibra sobre la mesa | paneo lateral | vibración | solo |
| 5 | 13–16 | DUEÑA: ¿Y eso cuánto cuesta? / ROBOT: Nada. Viene en WhatsApp Business. | GRATIS | Sello "GRATIS" sobre un celular genérico | punch-in en el sello | sello | nada |
| 6 | 16–23 | ROBOT: Tres cosas: un mensaje de bienvenida, un mensaje de ausencia y respuestas rápidas. | 1. Bienvenida · 2. Ausencia · 3. Respuestas rápidas | **Tarjeta-dato** (momento compartible): tres casillas que se marcan, limpia, legible sin audio | estático, tarjeta | beam ×3 | tres |
| 7 | 23–28 | ROBOT: Ausencia: "Estoy horneando. Te respondo en veinte minutos. Precios aquí." | "Estoy horneando. Te respondo en 20 min." | El mensaje se escribe solo dentro del chat | push-in lento | tecleo | veinte |
| 8 | 28–32 | DUEÑA: ¿Y eso vende? / ROBOT: Solo no. Pero evita que se vaya a buscar otra. | | Cliente-gato con el dedo sobre "buscar"… y lo retira | corte a 2 planos | — | otra |
| 9 | 32–37 | CLIENTE: ¿Tienen torta de tres leches para hoy? / CLIENTE: Ok, la separo. | 9:41 p. m. · respondido al instante | **Callback** del beat 1: mismo chat, misma hora; el mensaje de ausencia llega al toque; glow dorado | mismo push-in del inicio | pop + power-up | separo |
| 10 | 37–41 | ROBOT: ¿Cuánto tarda tu negocio en responder un WhatsApp? Sé honesto. | ¿Cuánto tardas tú? | Caja de comentario tecleándose | zoom suave | tecleo | honesto |

## Datos y fuentes

| Dato dicho en el video | Fuente | Verificado |
|---|---|---|
| La app WhatsApp Business es gratuita e incluye mensaje de bienvenida, mensaje de ausencia y respuestas rápidas | [WhatsApp Business: funciones de la app](https://whatsappbusiness.com/products/business-app-features/?lang=en_US) | 2026-12-09 (búsqueda; confirmar los nombres de los menús en la app en español antes de grabar) |
| "9:41 → 11:52" y "Ya compré en otro lado" | Ficción del sketch; no se presenta como estadística | — |

Nota técnica (no va en el video): el mensaje de ausencia solo sale si el celular tiene internet. Si alguien lo pregunta en comentarios, esa es la respuesta.

## Puerta de calidad

| G1 | G2 | G3 | G4 | G5 | G6 | G7 | G8 | G9 | G10 | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 1 | 19/20 |

Qué cambiar antes de grabar:
- Si al generar la voz pasa de 45 s, cortar primero el beat 4 (la queja de la dueña); el beat 6 no se toca.
- La palabra AUSENCIA del comentario fijado necesita su respuesta lista antes de publicar (sección de abajo).
- G10: "Y él estaba antojado" es la frase que hace el video. Si la voz de ElevenLabs la dice plana, regenerar solo esa línea con más intención antes de tocar el resto.
- Chat dibujado en Remotion con colores neutros: nada del logo ni del verde exacto de WhatsApp.
- No es el mismo video que el de la pollería: aquel es "que te encuentren"; este es "que no se vayan después de encontrarte". Publicarlo después del de la pollería.

## Texto del post

- Descripción: No perdiste la venta por el precio. La perdiste por el visto. ¿Cuánto tardas en responder?
- Comentario fijado: Las tres funciones están en WhatsApp Business → Herramientas para la empresa. Si quieres, comenta AUSENCIA y te paso tres mensajes listos para copiar.
- Hashtags: #VillaElSalvador #NegociosLima #Emprendedores #WhatsAppBusiness

## Respuesta lista para la palabra AUSENCIA (tener antes de publicar)

> Aquí van. Cámbiales el nombre y el horario:
> 1. **Bienvenida:** "Hola, gracias por escribir a [Negocio]. Precios y pedidos aquí: [enlace]. ¿Qué te gustaría?"
> 2. **Ausencia:** "Estoy atendiendo/horneando. Te respondo en [20] minutos. Mientras, mira los precios aquí: [enlace]."
> 3. **Fuera de horario:** "Ya cerramos por hoy. Abrimos a las [hora]. Si dejas tu pedido aquí, lo separamos primero."
> Se activan en WhatsApp Business → Herramientas para la empresa.
