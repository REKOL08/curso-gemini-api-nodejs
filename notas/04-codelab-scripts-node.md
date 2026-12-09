# 04 · Escribir secuencias de comandos con la API de Gemini (opcional)

Fuente: <https://developers.google.com/codelabs/solutions/ai-gemini-101/codelab-2> (12 min; última actualización indicada: 18 sep 2024) · Leído el 2026-12-09. **Estado: práctica hecha el 2026-12-09 (con una variación, ver abajo).**

## Qué enseña (resumen propio)
Pasar un prompt de AI Studio a un script de Node.js: crear una clave de API, probarla con cURL, usar **Get code** (pestañas cURL y JavaScript), instalar la biblioteca cliente con npm y ejecutar `node test.js`. Sin clave válida el script falla con «API key not valid».

## Por qué no lo hice
Requiere **crear una clave de API de tu cuenta**. Esa clave debe crearla y guardarla la persona dueña de la cuenta (en una variable de entorno `GEMINI_API_KEY`, nunca en el repo). No la creé ni la usé.

## Ojo: el código del codelab puede estar desactualizado
Usa el paquete `@google/generative-ai` y el modelo `gemini-pro`, y escribe la clave en el código. **No estoy seguro** de que sigan vigentes (el codelab es de sept. 2024): conviene copiar el código actual desde **Get code** en AI Studio y consultar la documentación vigente antes de ejecutarlo.

## Para completar
Crear la clave, exportarla como variable de entorno, generar el script desde **Get code** y guardarlo en `src/` con una captura o salida de la ejecución como evidencia.

## Práctica realizada (evidencia)
- **Clave creada por la persona** en AI Studio y guardada como secreto del repo `GEMINI_API_KEY` (nunca en archivos). Prueba: <https://github.com/REKOL08/curso-gemini-api-nodejs/actions/runs/48361276741> → «Clave válida», 50 modelos listados.
- **Script `src/correo-soporte.mjs`**: llama a `generateContent` por REST con `fetch` (sin dependencias), con instrucciones de sistema y el prompt de soporte por correo del codelab. Ejecutado en GitHub Actions: <https://github.com/REKOL08/curso-gemini-api-nodejs/actions/runs/48361457529> → terminó en verde y devolvió una respuesta de soporte en español, con pasos para activar el autocompletado de contraseñas en Chrome. En el registro la clave aparece como `***`.
- Modelo usado: el alias `gemini-flash-latest`, tomado de la lista de modelos disponibles para la clave.

## Diferencias con el codelab
- El codelab instala una biblioteca cliente con npm (`@google/generative-ai`) y usa `gemini-pro`; yo usé la API REST directa porque así no hay dependencias y el modelo existe hoy. **No usé ni verifiqué el SDK**, así que esa parte del codelab queda sin practicar.
- No usé la función **Get code** de AI Studio ni cURL en terminal local; la ejecución fue en Actions.
