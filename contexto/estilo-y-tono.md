# Estilo y tono

> Claude: lee este archivo completo antes de escribir un guion o diseñar un video.

## Quién es la marca
- **Jefferson Infa Cuti**, 19 años, Villa El Salvador (Lima). Estudia Desarrollo de Sistemas en IDAT. Editor de video (Premiere, CapCut).
- Dueño de la agencia **Xapiensys** (web, IA, automatización; xapiensys.com). Su papá tiene **INFA Soluciones** (servicios generales).
- **Objetivo:** crecer redes y marca para vender webs, sistemas y servicios, y a futuro monetizar canales.
- **Redes:** Instagram personal @jeffersonluneic ("JinfaX"); Xapiensys: instagram.com/jinfaxtech y Facebook profile.php?id=61574070666802.

## Reparto de roles
- **Jefferson:** idea, guion, voz y dirección. **No sale en cámara** (no es su estilo; tampoco muestra su cuarto).
- **Claude:** toda la parte técnica: 3D, motion graphics, efectos, ganchos de edición, sonido, subtítulos y render.

## Tono para guiones y respuestas
- Seco, pragmático, analítico y directo, con trasfondo de superación y evolución técnica.
- Sin autopromoción, clichés ni cursilería motivacional.
- Quiere que le discutan con argumentos, no que le den la razón.
- Antes de producir: revisar el guion y decir qué cambiar, directo.

## La voz
- **Decisión (dic. 2026): Jefferson no graba.** Entrega el guion auditado y la locución se genera con **ElevenLabs vía fal** (ver CLAUDE.md §3), con voces de la biblioteca de ElevenLabs. Sigue sin clonarse su voz.
- Fijar una voz por personaje y no cambiarla: narrador Jefferson/gato, robot Xapiensys, cliente/dueño. Guardar los IDs en `aprendizajes.md` cuando se elijan.
- Lo de abajo (presets y grabación) aplica solo si algún día vuelve a grabar.
- **Preset por defecto: `natural`**: limpieza de ruido, highpass, de-esser, EQ cálida (+3 dB 120 Hz, −2.5 dB 320 Hz, +2.5 dB 3.2 kHz, +1.5 dB 9 kHz), compresión 3.5:1, normalización −14 LUFS.
- Otros presets solo si los pide: `documental` (−1.5 semitonos + sala corta), `cine` (−3 semitonos, graves fuertes), `robot` (capa metálica, para gamer o mascota).
- Tono base ~114 Hz.
- Grabación: WAV/nota de voz de alta calidad, a un palmo de la boca, cuarto con ropa o cortinas (evitar eco), un poco más lento y con pausas cortas entre bloques.
- Sketch con dos voces: graba ambas; la de la mascota se sube de tono con `--pitch`.

## Estilo visual
**3D (sketch):** low-poly de cajas, flat shading, chibi (cabeza ≈ 40% del cuerpo), noche con ciudad de fondo, luz cálida de un lado y relleno azul frío. Glow dorado = cambio de estado.

**Gamer (arena):** pixel art, cielo morado, skyline pixel, piso de ajedrez, HUD de juego de pelea, "ROUND 2/5", ataques especiales (¡HADOKEN!, ¡KAMEHAMEHA!, ¡SUPER SAIYAN!), tabla de resultados con fuente del dato, corona al ganador, caja de comentario tecleándose.

**Historia por niveles (formato preferido):** mundo synthwave (sol retro rayado, rejilla neón rosa, islas voxel flotantes, una por nivel). El gato es jugador y narrador; los NPC son otros gatos sin gorro. HUD arriba: ícono pixel del gato, "NARRADOR · LV N", barra de vida (verde → ámbar → rojo parpadeando), "VALOR" a la derecha, corazones. Tarjetas NIVEL N con cinta de año, GAME OVER → ¿CONTINUAR? 9..8 → INSERT COIN, LOGRO DESBLOQUEADO con trofeo, OBJETO ÉPICO/LEGENDARIO, barras de stats, contador de dinero, palabra-golpe roja, CTA de comentario pixel. SFX: whoosh, golpes, monedas, power-up, glitch, beam, sparkle, riser; música pad suave al 7%.

## Subtítulos (dos sistemas)
- **Sketch:** frase completa, chica, blanca, arriba (~25% desde el borde superior).
- **Gamer/narración:** 1–3 palabras abajo, grandes, borde negro, palabra clave en color (amarillo). Fuente Archivo Black.
- (Regla del proyecto, ver CLAUDE.md: formato 1080x1920 a 30 fps, zonas seguras ~250 px arriba y ~350 px abajo.)

## Avatar: el gato de Jefferson
- Gato **negro**, sentado, voxel/low-poly, chibi. **Ojos ámbar** grandes con brillo blanco. **Lentes** plateados rectangulares.
- **Gorro tejido** gris oscuro acanalado, ribete crema trenzado, orejeras con borlas, pompón. **Emblema: huella de gato blanca. NUNCA el logo de GitHub** (marca registrada).
- Hocico gris oscuro, nariz rosada oscura, bigotes blancos.
- Expresiones: normal, wide, happy (^^), sad, determined. Boca sincronizada con la voz, parpadeo.
- Accesorios: corona, chaqueta de cuero (objeto legendario), plato, moneda, aura dorada.
- Versión pixel 12x10 para el HUD.
- **Mascota Xapiensys:** robot con cabeza-monitor, ojos emisivos blancos, antena con luz, cuerpo granate, emblema **X** coral en el pecho; dorado con `glow`.
- **No copiar** mascotas, logos ni marcas de agua de otras marcas (Claude, ChatGPT, etc.). Se pueden nombrar para comparar.

## Herramientas y límites reales
- **Higgsfield: 0 créditos**, no depender de él. Todo con código: Remotion + Three.js, 0 créditos.
- Render: ~0.6 s por cuadro; 40–57 s de video tardan 10–20 min. Capacidad: 1–2 videos de 30–55 s por sesión.
- **Sí:** 3D estilizado low-poly/voxel, motion graphics, HUD, pixel art, efectos y SFX por código.
- **No:** personajes 3D realistas ni escenas tipo película con gente.
- Lo viral lo decide sobre todo el guion y el gancho; los efectos sostienen la atención, no la crean.

## Reglas técnicas aprendidas
- Vertical: el fov es vertical; fov 42–52 para primeros planos y cámara a 3–4 m.
- Ventanas emisivas ≤ 1.2; flash con peak ≤ 0.45.
- Personaje de espaldas con pelo oscuro = bloque negro: ponerlo de 3/4.
- Fuente pixel: quitar tildes (`pxText()`), las dibuja en minúscula.
- Renderizar solo el set activo. Render con `--concurrency=1` (con 2 salen cuadros corruptos) y QA de cuadros rotos + hoja de contacto antes de entregar.

## Flujo por video
1. Jefferson manda guion + audio.
2. Revisar guion con el checklist (gancho 0–1 s, dolor concreto, réplicas cortas, dato visual, remate/callback, 20–55 s) y **verificar datos con búsqueda**.
3. Voz con `voice_fx.sh` (preset natural) → `prep_audio.py` (normaliza, words.json con whisper, amp.json para bocas).
4. Formato D: `align_lines.py` sincroniza guion con voz real y genera `props.json`.
5. Composición desde la plantilla más cercana; stills de control (máx. 2 en paralelo).
6. Render + QA. 7. Entrega del MP4 + tabla corta de qué pasa en cada momento.

> Nota: el kit de código completo está en `videos-virales-3d-gamer.skill` (41 archivos), que no se incluye en este repo.
