# Guía: crear tu clave de API de Gemini (para las actividades 03–04)

Todo está listo en `src/`; solo falta que **tú** crees la clave (la clave es tuya y no la crea ni la ve nadie más).

## Pasos
1. Abre <https://aistudio.google.com/apikey> con tu cuenta de Google.
2. Pulsa **Crear clave de API** y elige un proyecto (o crea uno nuevo, p. ej. `curso-gemini`). Conviene una clave **dedicada al curso**, así puedes borrarla sin afectar otros proyectos.
3. Copia la clave. No la pegues en chats, issues, capturas ni en el código.
4. En tu computador (Node.js 20.6 o superior):
   ```bash
   git clone https://github.com/REKOL08/curso-gemini-api-nodejs
   cd curso-gemini-api-nodejs/src
   npm run configurar        # pega la clave (no se ve en pantalla) y Enter
   npm run probar-clave
   ```
   `npm run configurar` guarda la clave en `src/.env`, que git ignora. Alternativa manual: `cp .env.example .env` y pega la clave después de `GEMINI_API_KEY=`.
5. Si ves «Clave válida» y una lista de modelos, la clave funciona. Después usa **Get code** en AI Studio para pasar tu prompt a un script (actividad 04) y guárdalo en `src/`.

## Opción sin instalar nada: guardar la clave como secreto de GitHub
Un secreto de GitHub es el único sitio seguro del repo para la clave (el repo es público: **nunca** pegues la clave en un archivo ni en un issue).
1. Ve a <https://github.com/REKOL08/curso-gemini-api-nodejs/settings/secrets/actions/new>.
2. Nombre: `GEMINI_API_KEY`. Valor: tu clave. Pulsa **Add secret**.
3. En la pestaña **Actions**, ejecuta **Probar clave de API** (*Run workflow*). Si termina en verde, la clave funciona.
Los secretos no se pueden volver a leer en GitHub; solo reemplazar o borrar.

## Seguridad
- `.env` está en `.gitignore`: nunca se sube. Revisa con `git status` antes de cada commit que no aparezca.
- Si una clave se filtra por error: bórrala en la misma página de claves y crea otra.
- Trabaja en el nivel gratuito salvo que decidas configurar facturación; revisa los límites vigentes en la documentación de la API.

## Qué falta verificar
- `probar-clave.mjs` usa el endpoint REST de listado de modelos con la cabecera `x-goog-api-key`. Es el formato que recuerdo de la documentación, pero **no pude probarlo con una clave real**; si da error, compara con la doc vigente.
