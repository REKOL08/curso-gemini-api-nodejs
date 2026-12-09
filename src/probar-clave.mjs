// Comprueba que tu clave de la API de Gemini funciona, sin instalar dependencias.
// Lista los modelos disponibles para tu clave. Nunca imprime la clave.
//
// Uso:  cd src && cp .env.example .env   (pega tu clave en .env)
//       npm run probar-clave
//
// Nota: el endpoint y el formato salen de la documentación de la API de Gemini;
// verifica en la doc vigente si algo cambió (https://ai.google.dev/gemini-api/docs).

const clave = process.env.GEMINI_API_KEY;

if (!clave) {
  console.error("Falta GEMINI_API_KEY. Copia .env.example a .env y pega tu clave (sin comillas).");
  process.exit(1);
}

const url = "https://generativelanguage.googleapis.com/v1beta/models";

try {
  const respuesta = await fetch(url, { headers: { "x-goog-api-key": clave } });
  const cuerpo = await respuesta.json().catch(() => ({}));

  if (!respuesta.ok) {
    console.error(`La clave no funcionó (HTTP ${respuesta.status}).`);
    console.error(cuerpo?.error?.message ?? "Sin detalle del servidor.");
    process.exit(1);
  }

  const modelos = (cuerpo.models ?? []).map((m) => m.name);
  console.log(`Clave válida. Modelos disponibles: ${modelos.length}`);
  console.log(modelos.slice(0, 15).join("\n"));
} catch (error) {
  console.error("No se pudo contactar la API:", error.message);
  process.exit(1);
}
