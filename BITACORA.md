# Bitácora

Registro cronológico (lo más reciente al final).

- 2026-12-09 · Preparación: repositorio creado, estructura de carpetas, `progress.json` con 6 actividades y script de actualización. Ninguna actividad iniciada todavía.
- 2026-12-09 · [02-guia-inicio-rapido] completado — Leída y ejercicio práctico hecho en AI Studio (rol Tim, 2 párrafos)
- 2026-12-09 · [03-codelab-peticiones] en_curso — Codelab leído; práctica pendiente (verificar si los tipos de prompt siguen existiendo)
- 2026-12-09 · [04-codelab-scripts-node] en_curso — Codelab leído; falta la clave de API que debe crear la persona
- 2026-12-09 · [05-ejemplos-peticiones] en_curso — Lectura parcial (~15 %) de la guía de diseño de prompts
- 2026-12-09 · 01 (video) y 06 (cuestionario) siguen pendientes: los hace la persona.
- 2026-12-09 · Preparado para crear la clave de API: src/.env.example, src/package.json, src/probar-clave.mjs y notas/guia-clave-api.md. La clave la crea la persona; no se creó ni se usó ninguna.
- 2026-12-09 · Agregado src/configurar-clave.mjs (npm run configurar): guarda la clave en src/.env sin mostrarla. Probado solo con una clave falsa y entrada por tubería; el modo interactivo no se pudo probar.
- 2026-12-09 · Agregado workflow manual probar-clave.yml que usa el secreto de repo GEMINI_API_KEY (la persona lo crea en Settings > Secrets). No se creó ni usó ninguna clave.
- 2026-12-09 · [04-codelab-scripts-node] completado — Script Node con la API de Gemini ejecutado con clave propia en GitHub Actions (variación: REST en vez del SDK del codelab)
- 2026-12-09 · Clave de API creada por la persona y validada (50 modelos). Pruebas en Actions: probar-clave y correo-soporte, ambas en verde.
