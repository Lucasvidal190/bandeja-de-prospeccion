import type { Clase, Hilo } from "./tipos.ts";

export const VISTAS = [
  { id: "responder", nombre: "Para responder" },
  { id: "interesados", nombre: "Interesados" },
  { id: "todas", nombre: "Todas las respuestas" },
  { id: "tecnicas", nombre: "Rebotes y automáticas" },
] as const;
export type Vista = (typeof VISTAS)[number]["id"];

const ORDEN: Partial<Record<Clase, number>> = { interesado: 0, consulta: 1, derivado: 2, mas_adelante: 3 };
const tecnica = (c: Clase) => c === "rebote" || c === "automatica";
const ultimo = (h: Hilo) => h.mails.at(-1)!;

/** La persona escribió última y su respuesta merece otra. */
export const esperaRespuesta = (h: Hilo) => h.clase in ORDEN && ultimo(h).de === "contacto";

export function enVista(h: Hilo, vista: Vista): boolean {
  if (vista === "responder") return esperaRespuesta(h);
  if (vista === "interesados") return h.clase === "interesado" || h.clase === "consulta";
  return vista === "tecnicas" ? tecnica(h.clase) : !tecnica(h.clase);
}

/** En «Para responder» manda el interés y después quién espera hace más tiempo. En el resto, lo más nuevo. */
export function ordenar(hilos: Hilo[], vista: Vista): Hilo[] {
  return [...hilos].sort((a, b) =>
    vista === "responder"
      ? (ORDEN[a.clase] ?? 9) - (ORDEN[b.clase] ?? 9) || ultimo(b).horasAtras - ultimo(a).horasAtras
      : ultimo(a).horasAtras - ultimo(b).horasAtras,
  );
}

export function hace(horas: number): string {
  if (horas < 1) return `${Math.max(1, Math.round(horas * 60))} min`;
  if (horas < 24) return `${Math.round(horas)} h`;
  return `${Math.floor(horas / 24)} d`;
}
