// Actividad 04: el prompt del codelab (respuesta de soporte por correo) llamado desde Node.js.
// Usa fetch (Node 18+), sin dependencias. La clave viene de GEMINI_API_KEY.
//
// Uso:  node --env-file=.env correo-soporte.mjs ["pregunta del cliente"]

const clave = process.env.GEMINI_API_KEY;
if (!clave) {
  console.error("Falta GEMINI_API_KEY (ver notas/guia-clave-api.md).");
  process.exit(1);
}

const MODELO = process.env.GEMINI_MODEL ?? "gemini-flash-latest"; // alias visto en la lista de modelos
const pregunta = process.argv[2] ?? "No puedo usar mis correos electrónicos y contraseñas en Chrome.";

const cuerpo = {
  system_instruction: {
    parts: [{ text: "Eres un agente de soporte técnico. Responde en español, con tono amable y en menos de 120 palabras." }],
  },
  contents: [
    { role: "user", parts: [{ text: `Redacta una respuesta por correo al soporte técnico para esta pregunta:\n\n"${pregunta}"` }] },
  ],
};

const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODELO}:generateContent`;
const respuesta = await fetch(url, {
  method: "POST",
  headers: { "Content-Type": "application/json", "x-goog-api-key": clave },
  body: JSON.stringify(cuerpo),
});
const datos = await respuesta.json().catch(() => ({}));

if (!respuesta.ok) {
  console.error(`Error HTTP ${respuesta.status}: ${datos?.error?.message ?? "sin detalle"}`);
  process.exit(1);
}

const texto = datos.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") ?? "(sin texto)";
console.log(`Modelo: ${MODELO}\n`);
console.log(texto);
