import Anthropic from "@anthropic-ai/sdk";
import { HILOS } from "../nucleo/datos.ts";
import { clasificar } from "./clasificar.ts";

// Clasifica los mails de ejemplo y compara cada resultado con la etiqueta puesta a mano.
const clave = process.env.ANTHROPIC_API_KEY?.trim();
if (!clave) {
  console.error("Falta ANTHROPIC_API_KEY. Copia .env.example a .env y complétala.");
  process.exit(1);
}
const claude = new Anthropic({ apiKey: clave, timeout: 45_000 });
const modelo = process.env.MODELO || "claude-haiku-5-5";

const resultados = await Promise.all(
  HILOS.map(async (h) => {
    const mail = h.mails.find((m) => m.de === "contacto")!;
    return { h, r: await clasificar(claude, modelo, { de: h.email, asunto: h.asunto, texto: mail.texto }) };
  }),
);
const bien = resultados.filter(({ h, r }) => r?.clase === h.clase).length;
for (const { h, r } of resultados) console.log(`${r?.clase === h.clase ? "✓" : "✗"} ${h.empresa}: ${r?.clase ?? "sin clase"} (${r?.por ?? "ia"}) ${r?.motivo ?? ""}`);
console.log(`\n${bien} de ${HILOS.length} coinciden con la etiqueta a mano (${modelo}).`);
if (bien < HILOS.length) process.exitCode = 1;
