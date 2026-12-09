# 03 · Crear peticiones de texto con Google AI Studio y la API de Gemini

Fuente: <https://developers.google.com/codelabs/solutions/ai-gemini-101/codelab-1> (13 min; última actualización indicada: 18 sep 2024) · Leído el 2026-12-09. **Estado: leído, práctica sin hacer.**

## Qué enseña (resumen propio)
Caso de uso: respuestas de soporte por correo generadas con IA. Se prueban tres tipos de prompt:
1. **Formato libre:** un solo texto; respuesta larga y genérica.
2. **Estructurado:** tabla de ejemplos entrada/salida (dispositivo, pregunta → tipo, respuesta). Añadir como ejemplos las filas que salieron bien mejora el resultado de las siguientes (en el codelab, una pregunta sobre YouTube y derechos de autor mejoró al añadir ejemplos de YouTube).
3. **Chat:** ejemplos de conversación de ida y vuelta.
Reflexión: probar el mismo problema con los tres tipos ayuda a elegir el mejor enfoque.

## Pendiente / verificar
- El codelab es de 2024. **No comprobé** si «formato libre» y «estructurado» siguen existiendo en el AI Studio actual; el Playground que vi hoy mostraba una interfaz de chat con *Run settings*. Hay que revisarlo antes de hacer la práctica.
- La URL que cita el codelab (`makersuite.google.com`) es antigua; usar `aistudio.google.com`.

## Para completar
Reproducir el caso de soporte con el tipo de prompt que exista hoy, guardar el prompt y la respuesta en esta carpeta y marcar la actividad como completada con esa evidencia.
