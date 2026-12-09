// Guarda tu clave de la API de Gemini en src/.env sin mostrarla en pantalla.
// Uso:  npm run configurar     (pega la clave cuando lo pida y pulsa Enter)
//
// - La clave se escribe solo en .env, que git ignora.
// - Nunca se imprime ni se envía a ningún sitio.

import { existsSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const carpeta = dirname(fileURLToPath(import.meta.url));
const archivoEnv = join(carpeta, ".env");

function leerOculto(pregunta) {
  return new Promise((resolve, reject) => {
    const entrada = process.stdin;
    process.stdout.write(pregunta);

    // Sin terminal interactiva (p. ej. entrada por tubería): leer una línea normal.
    if (!entrada.isTTY) {
      let datos = "";
      entrada.setEncoding("utf8");
      entrada.on("data", (d) => (datos += d));
      entrada.on("end", () => resolve(datos.split(/\r?\n/)[0] ?? ""));
      return;
    }

    let texto = "";
    entrada.setRawMode(true);
    entrada.resume();
    entrada.setEncoding("utf8");

    const alDatos = (trozo) => {
      for (const c of trozo) {
        if (c === "\r" || c === "\n") {
          entrada.setRawMode(false);
          entrada.pause();
          entrada.off("data", alDatos);
          process.stdout.write("\n");
          return resolve(texto);
        }
        if (c === "\u0003") { // Ctrl+C
          entrada.setRawMode(false);
          process.stdout.write("\nCancelado.\n");
          return reject(new Error("cancelado"));
        }
        if (c === "\u007f" || c === "\b") texto = texto.slice(0, -1);
        else texto += c;
      }
    };
    entrada.on("data", alDatos);
  });
}

try {
  const clave = (await leerOculto("Pega tu clave de API de Gemini y pulsa Enter (no se verá): ")).trim();

  if (!clave) {
    console.error("No escribiste nada. Vuelve a ejecutar: npm run configurar");
    process.exit(1);
  }
  if (/\s|["']/.test(clave) || clave.length < 20) {
    console.error("Eso no parece una clave (sin espacios ni comillas y de más de 20 caracteres). Inténtalo de nuevo.");
    process.exit(1);
  }

  const linea = `GEMINI_API_KEY=${clave}`;
  let contenido = "";
  if (existsSync(archivoEnv)) {
    const otras = readFileSync(archivoEnv, "utf8")
      .split(/\r?\n/)
      .filter((l) => l.trim() !== "" && !l.startsWith("GEMINI_API_KEY="));
    contenido = [...otras, linea].join("\n") + "\n";
  } else {
    contenido = linea + "\n";
  }

  writeFileSync(archivoEnv, contenido, { mode: 0o600 });
  try { chmodSync(archivoEnv, 0o600); } catch { /* en Windows no aplica */ }

  console.log("Listo: la clave quedó guardada en src/.env (git la ignora).");
  console.log("Ahora ejecuta: npm run probar-clave");
} catch (e) {
  if (e.message !== "cancelado") console.error("Error:", e.message);
  process.exit(1);
}
