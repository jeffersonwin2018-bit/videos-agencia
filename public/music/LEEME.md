# Biblioteca de música

Una carpeta por mood. Claude elige la pista según el guion (campo `musica:` de la ficha).

| Carpeta | Para qué | Formatos típicos |
|---|---|---|
| `tension/` | Misterio, documental, "30 días de quebrar" | D (niveles), B |
| `synthwave/` | Retro gamer, arena, historia por niveles | C, D |
| `lofi/` | Tech tranquilo, construir en público, tutoriales | B, E |
| `groove/` | Comedia ligera, sketches | A |
| `epico/` | Remates, logros, cierres grandes | D, C |
| `emotivo/` | Historias de superación (con moderación) | B, D |

## Cómo subir pistas (desde la PC, sin instalar nada)
1. En GitHub abre el repo → rama de trabajo → carpeta `public/music/<mood>/`.
2. **Add file → Upload files** → arrastra las pistas (máx. 25 MB cada una, 100 por subida).
3. Nombre del archivo: `titulo-artista.mp3`, sin espacios raros.
4. Añade una fila por pista en `licencias.csv`:
   `archivo,artista,fuente,atribucion,content_id`
   - `fuente`: URL de donde la bajaste (canal, web, licencia).
   - `atribucion`: el texto que pide el creador en la descripción ("Music: X – Y"), o vacío si no pide.
   - `content_id`: `si`, `no` o `?` (si el creador la tiene registrada en Content ID / Rights Manager).
5. Pide a Claude: "cataloga la música". Corre `npm run musica -- catalogar` y mide duración, volumen y el punto de "drop" de cada pista.

**Sube una selección, no la carpeta entera**: 4–6 pistas por mood (~25–35 en total) bastan. Cada sesión en la nube clona el repo completo.

Las pistas sin fila en `licencias.csv` no se usan en videos publicados.
