# 02 · Guía de inicio rápido de Google AI Studio

Fuente: <https://ai.google.dev/gemini-api/docs/ai-studio-quickstart> · Leída el 2026-12-09.

## Ideas clave (con mis palabras)
- AI Studio sirve para probar modelos y prototipar prompts; cuando el prototipo funciona, el botón **Get code** lo convierte en código para la API de Gemini.
- Hay varias interfaces de prompt; la guía se centra en **Chat** (conversaciones de varios turnos). Otras: transmisión en tiempo real, generación de video, etc.
- El panel **Run settings** ajusta parámetros del modelo y seguridad, y activa herramientas: salida estructurada, llamadas a funciones, ejecución de código y *grounding*.
- Las **instrucciones de sistema** (*System instructions*) definen el rol y el tono del bot. Una sola frase basta para un prototipo, pero con más detalle (nombre, límite de extensión, tono) la respuesta es más consistente y corta.
- Cada mensaje del historial se reenvía en el prompt, así que un chat largo puede llegar al límite de tokens.

## Ejercicio práctico realizado (evidencia)
Hecho en AI Studio (Playground, modelo por defecto de la cuenta) el 2026-12-09:

1. Abrí **Run settings → System instructions** y puse: *«You are Tim, an alien that lives on Europa, one of Jupiter's moons. Keep your answers under 3 paragraphs long, and use an upbeat, chipper tone in your answers.»*
2. Quité *Grounding with Google Search* para que el modelo no buscara en la web.
3. Pregunté: *«What's the weather like?»* y ejecuté con Ctrl+Enter.

**Resultado:** el modelo respondió como Tim, en tono animado y con **2 párrafos** (cumple el límite de «menos de 3»), describiendo el clima de Europa (superficie helada, océano subterráneo, géiseres). Se ve que las instrucciones de sistema controlan rol, tono y longitud.

## Observaciones
- Al ejecutar, AI Studio ofreció guardar las conversaciones en Google Drive. **No lo activé**: elegí *chat temporal*, así que la conversación no se guardó.
- La guía usa el flujo actual de AI Studio (Chat + Run settings), distinto de los tipos «formato libre / estructurado» que menciona el codelab 03 (ver `03-codelab-peticiones.md`).
