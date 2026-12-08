# Panel de equipo Xapiensys (v1)

Panel con login para gestionar guiones: tablero por etapas, ficha de cada guion, puerta de calidad puntuable, teleprompter para grabar, máquina de ganchos y diagnóstico de métricas.

## Cómo fluye la información

```
Claude escribe/edita guiones/*.md  ──npm run panel──▶  panel/index.html (un solo archivo)
            ▲                                                   │
            └──── "Copiar cambios para Claude" (pegar en chat) ◀┘
```

- **Fuente de verdad: los `.md` del repo.** `panel/index.html` es generado: no se edita a mano.
- Lo que cambias en el panel (texto de voz, estado, puntaje de la puerta) se guarda **solo en ese navegador** y se marca como "editado". Para que sea oficial: botón **Copiar cambios para Claude** → pegar en el chat → Claude actualiza el `.md` y regenera.
- Si editas la plantilla visual: `panel/panel.template.html`.

## Comandos

- `npm run panel` — regenera `panel/index.html` desde los guiones y el contexto.
- `npm run panel:user -- <usuario> <admin|gerente|colaborador> [contraseña]` — crea o cambia un usuario (sin contraseña, genera una). Luego `npm run panel`.

## Roles

| Rol | Ve | Edita |
|---|---|---|
| admin | Todo + Equipo | Sí |
| gerente | Tablero, ganchos, métricas, reglas | Sí |
| colaborador | Tablero, guiones + teleprompter, reglas | No |

## Antes de subirlo a xapiensys.com (importante)

Este login es una **puerta de pantalla, no seguridad**: los guiones y los hashes van dentro del HTML y cualquiera que tenga el archivo puede leerlos con "ver código fuente". Sirve para:

- abrirlo en tu PC o celular,
- verlo como artifact privado en claude.ai,
- subirlo a una ruta oculta solo si su contenido no es sensible (lleva `noindex`, pero eso no lo oculta).

Para equipo real con varias personas en xapiensys.com, pasar a v2:

1. **Auth en servidor** (Neon Auth, Supabase Auth o el auth del hosting) con sesiones y roles.
2. **Guiones en base de datos** (una tabla `guiones` con los campos del YAML + JSON de beats). Claude escribe ahí y el panel lee/escribe ahí: se acaba el "copiar cambios".
3. El HTML de este panel se reutiliza casi entero: solo cambian `verify()` (login) y el origen de `DATA`.

No vale la pena hacer v2 hasta comprobar que el panel se usa: si en 3–4 semanas se publican 3 videos por semana con él, se invierte en backend.
