---
name: guion-viral
description: Genera, revisa y puntúa guiones de videos cortos para Jefferson o Xapiensys con el sistema de guiones del proyecto (pilares, 3 ganchos, beats para Remotion, puerta de calidad). Usar cuando pidan un guion, ideas de video, revisar un guion o "/guion-viral".
---

# Guion viral

## 1. Cargar contexto (siempre, completo)
- `contexto/sistema-guiones.md` (las reglas)
- `contexto/estilo-y-tono.md`, `contexto/guiones-referencia.md`, `contexto/ideas-agencia.md`
- `contexto/aprendizajes.md` (si tiene datos, manda sobre las reglas generales)
- `guiones/_plantilla.md` (formato de salida)

## 2. Según lo que pidan

**"Dame ideas" / sin tema:**
1. Proponer 5 ideas: marca, pilar, objetivo, formato, gancho A y a quién se lo mandarían.
2. Puntuar cada una con la puerta (§6) de forma rápida y ordenar de mayor a menor.
3. Recomendar 1 y decir por qué las otras pierden. No escribir guiones completos hasta que elijan.

**"Escribe el guion de X":**
1. Fijar marca, pilar y objetivo (preguntar solo si no se puede deducir).
2. Verificar con búsqueda web cada dato que se vaya a decir y anotarlo en la tabla de fuentes. Si un dato no se puede verificar, se quita.
3. Escribir 3 ganchos de familias distintas y el guion por beats (2–4 s por fila) con voz, pantalla, visual, cámara, SFX y palabra de énfasis.
4. Contar palabras (≤ 135; ~2.4 palabras/s) y calcular la duración.
5. Puntuar la puerta con honestidad. Si da < 15 o hay 0 en G1/G2/G5, decirlo y proponer la reescritura, no maquillar el puntaje.
6. Guardar en `guiones/AAAA-MM-slug.md`.

**"Revisa este guion" (de Jefferson):**
1. Puntuar con la puerta.
2. Decir directo qué cambiar: gancho (con 3 alternativas), frases que se traban al leer, datos a verificar, dónde falta el "pero/entonces" y el momento compartible.
3. Pasarlo al formato de la plantilla.

## 3. Reglas que no se negocian
- Tono: seco, directo, analítico. Sin autopromoción, clichés ni cursilería.
- Nada de datos inventados. Pruebas y resultados "reales" solo si existen; si no, marcar `[PENDIENTE]` y bloquear por G5.
- Jefferson no sale en cámara. Nada de personas realistas ni video IA salvo que lo pida.
- No usar logos ni mascotas de otras marcas (se pueden nombrar).
- Un objetivo y un CTA por video.

## 4. Panel
Tras guardar o editar un guion, ejecutar `npm run panel` y commitear `panel/index.html` junto con el `.md`. Si el usuario pega cambios copiados del panel, aplicarlos al `.md` (revisar la puerta) y regenerar.

## 5. Después de producir
Cuando el video se publique, añadir la fila en `contexto/registro-videos.md`. Cada 10 filas, actualizar `contexto/aprendizajes.md`.
