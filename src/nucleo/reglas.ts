import { separarCitado } from "./citado.ts";
import type { Clase } from "./tipos.ts";

// Lo que se reconoce sin IA: es gratis, inmediato y siempre da lo mismo. Las
// respuestas de una persona quedan para el modelo (src/ia/clasificar.ts).

const plano = (t: string) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

const REBOTE_DE = /^(mailer-daemon|postmaster)@/i;
const REBOTE = /delivery status notification|undeliverable|no se pudo entregar|address not found|direccion no encontrada/;
const AUTOMATICA = /fuera de la oficina|out of office|respuesta automatica|automatic reply|estoy de vacaciones|hemos recibido tu (consulta|mensaje)/;
const BAJA = /\b(no me (escriban|envien|manden|contacten) mas|dejen de (escribir|enviar|mandar)|den(me)? de baja|dar(me)? de baja|quitenme de|saquenme de|unsubscribe)\b/;

export function clasificarPorReglas(mail: { de: string; asunto: string; texto: string }): Extract<Clase, "rebote" | "automatica" | "baja"> | null {
  // La cita se saca antes: nuestro propio mail puede decir «si prefieres que te demos de baja».
  const nuevo = plano(separarCitado(mail.texto).nuevo);
  const asunto = plano(mail.asunto);
  if (REBOTE_DE.test(mail.de) || REBOTE.test(asunto)) return "rebote";
  if (BAJA.test(nuevo)) return "baja";
  if (AUTOMATICA.test(asunto) || AUTOMATICA.test(nuevo)) return "automatica";
  return null;
}
