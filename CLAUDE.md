# CLAUDE.md — Reglas de producción de videos-agencia

Proyecto Remotion (v4.0.548) para producir videos cortos verticales para redes sociales.
Estas reglas son obligatorias salvo que el usuario indique explícitamente lo contrario.

## 0. Contexto obligatorio (leer ANTES de cualquier guion o diseño)

Antes de escribir un guion, proponer una idea o diseñar un video, **lee siempre y por completo** estos archivos:

- `contexto/estilo-y-tono.md` — voz, tono, público y estilo visual.
- `contexto/guiones-referencia.md` — guiones modelo de estructura y ritmo.
- `contexto/ideas-agencia.md` — banco de ideas, servicios y ángulos.
- `contexto/sistema-guiones.md` — **sistema de guiones**: pilares por marca, anatomía, banco de ganchos, puerta de calidad (≥ 15/20 para producir), CTA y medición.
- `contexto/aprendizajes.md` — lo que dicen los datos propios; manda sobre las reglas generales cuando hay datos.

Todo guion se escribe con la plantilla `guiones/_plantilla.md` (skill `guion-viral`) y **no se produce** (voz, imágenes, render) si no pasa la puerta de calidad. Tras publicar, registrar en `contexto/registro-videos.md`.

**Panel de equipo:** después de crear o editar cualquier guion o archivo de `contexto/`, ejecuta `npm run panel` para regenerar `panel/index.html` y súbelo en el mismo commit. Cuando el usuario pegue un bloque "Actualiza el guion … con estos cambios del panel", aplícalo al `.md`, revisa la puerta de calidad y regenera. Ver `panel/README.md`.

**Agenda de reels:** las ideas de la semana viven en `agenda/AAAA-MM-DD.md` (una semana por archivo, dos canales: xapiensys y jefferson; por día 3 elegidos + 2 candidatos, meta 3–5). `npm run panel` las publica en `panel/data.json` y Jefferson elige, mueve y marca hecho en xapiensys.com → Equipo → Agenda (eso se guarda en la base del sitio y manda sobre el archivo). Si pega un bloque "Agenda … Así quedó en el panel", escribir las fichas completas de los elegidos que pide.

Sigue su estilo y tono. Si alguno está vacío (solo plantilla), avisa al usuario antes de continuar.

**Nube (Claude Code Web/Móvil):** el MCP de fal está en `.mcp.json` y lee la variable de entorno `FAL_KEY` (configúrala en el entorno del proyecto en la nube; nunca la subas al repo).

## 1. Formato por defecto

- **Resolución:** vertical **1080x1920** (9:16).
- **Frame rate:** **30 fps**.
- Toda nueva `<Composition>` en `src/Root.tsx` usa `width={1080}`, `height={1920}`, `fps={30}`.
- Calcula `durationInFrames` a partir de la duración real del audio de voz (segundos × 30), nunca a ojo.
- Diseña para zonas seguras de móvil: deja libres ~250px arriba y ~350px abajo para la UI de TikTok/Reels/Shorts.

## 2. Skills de Remotion (obligatorio)

Antes de escribir o modificar cualquier código de Remotion, **carga las skills de Remotion**:

- `remotion:remotion-best-practices` — siempre primero (router general).
- `remotion:remotion-markup` — animación, contenido y efectos.
- `remotion:remotion-captions` — transcripción y subtítulos.
- `remotion:remotion-interactivity` — estructura editable en Remotion Studio.
- `remotion:remotion-render` — para exportar.
- `remotion:remotion-studio` — para previsualizar.
- `remotion:remotion-docs` — ante cualquier duda de API.

No inventes APIs de Remotion: consulta las skills/documentación.

## 3. Voz en español — ElevenLabs vía fal.ai

- Genera toda la locución con **ElevenLabs a través de fal.ai** (MCP `fal`), en **español**.
- Usa un modelo multilingüe de ElevenLabs (p. ej. multilingual v2 / v3) y especifica idioma español.
- Guarda el audio en `public/audio/` y referéncialo con `staticFile()`.
- Si es posible, obtén timestamps por palabra (alignment) del TTS; si no, transcribe el audio (ver skill `remotion-captions`) para sincronizar subtítulos.

## 4. Imágenes cinematográficas económicas — fal.ai

- Genera imágenes con **modelos de imagen económicos de fal.ai** (p. ej. variantes FLUX schnell/dev u otros de bajo costo).
- Estilo: **cinematográfico** — iluminación dramática, profundidad de campo, color grading, composición vertical 9:16.
- Genera directamente en proporción vertical (9:16 / 1080x1920 o superior) para evitar recortes.
- Guarda en `public/images/`.
- **NO usar modelos de video de IA** (Kling, Veo, Seedance, etc.) ni otros modelos costosos **salvo que el usuario lo pida explícitamente**. El movimiento se crea en Remotion (ver punto 5).
- Si el costo de una tanda parece alto, consulta el precio (`get_pricing` / `estimate_cost`) y avisa antes de lanzarla.

## 5. Animación dinámica de cámara en Remotion

Las imágenes estáticas nunca quedan estáticas en pantalla:

- Aplica movimientos de cámara: **Ken Burns, zoom in/out, paneos, push-ins, ligeras rotaciones**.
- Usa `interpolate()` y `spring()` con easing suave; varía el tipo de movimiento entre escenas.
- Añade **zooms de énfasis** (punch-ins) sincronizados con palabras clave o golpes del audio.
- Transiciones entre escenas dinámicas (`@remotion/transitions` o equivalentes), manteniendo ritmo ágil (cambio de plano cada ~2–4 s).
- Renderiza imágenes con `<Img>` de Remotion, ligeramente sobredimensionadas para que el zoom no muestre bordes.

## 6. Subtítulos palabra por palabra de alto contraste

- Subtítulos **sincronizados palabra por palabra** (estilo karaoke / TikTok), usando los timestamps del audio.
- **Alto contraste:** texto blanco o amarillo, fuente bold/black grande (~70–90px), contorno o sombra negra gruesa.
- Resalta la palabra activa (color de acento, escala o fondo) frente al resto.
- Agrupa en frases cortas (1–4 palabras por página) y colócalas en la zona segura, centradas en el tercio inferior-medio.
- Seguir la skill `remotion:remotion-captions` (`@remotion/captions`, `createTikTokStyleCaptions`).

## 7. Música

- Biblioteca en `public/music/<mood>/` con licencias en `public/music/licencias.csv`; catálogo con `npm run musica -- catalogar`. No usar pistas sin licencia registrada en videos publicados.
- Si nada encaja, generar con fal una pista de la duración exacta (económico: Stable Audio 3 Medium o Sonilo; avisar costo si es otro modelo).
- **No meter la música en la composición de Remotion.** Renderizar con voz + SFX y mezclar después: `npm run musica -- mezclar out/<video>.mp4 public/audio/<voz> public/music/<mood>/<pista> [salida] --drop=<seg del momento compartible>`. Entregar las dos versiones (con y sin música).
- Reglas de mezcla en `contexto/sistema-guiones.md` §11.

## Flujo de trabajo estándar

0. Idea puntuada y guion aprobado por la puerta de calidad (`contexto/sistema-guiones.md`) → 1. Guion en español con 2–3 ganchos → 2. Voz (ElevenLabs/fal) → 3. Timestamps por palabra → 4. Imágenes cinematográficas (fal, económico) → 5. Composición Remotion 1080x1920@30 con cámara dinámica → 6. Subtítulos palabra por palabra → 7. Preview en Studio → 8. Render (voz + SFX) → 9. Mezcla de música (con y sin música).

## Comandos

- `npm run dev` — Remotion Studio.
- `npx remotion render <CompositionId> out/<nombre>.mp4` — render final.
- `npm run lint` — ESLint + TypeScript.
- `npm run musica -- catalogar` / `npm run musica -- mezclar …` — música.
- `npm run panel` — regenera el panel de equipo.
