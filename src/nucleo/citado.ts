// Separa lo nuevo de un mail del texto citado («El lun, 3 dic… escribió:»,
// «On … wrote:», «De: … Enviado:» de Outlook, líneas con «>»).
// Lo usan la pantalla y la clasificación.

const INICIO_ATTR = /^\s*(El|On|Em|Le)\s/i;
const FIN_ATTR = /(escribió|wrote|escreveu|a écrit)\s*:\s*$/i;
const SEPARADOR = /^\s*-{2,}\s*(Original Message|Mensaje original|Mensagem original|Forwarded message|Mensaje reenviado)\s*-{2,}\s*$/i;
const RAYA = /^\s*_{10,}\s*$/;

/** ¿Empieza en `i` un encabezado de cita? Devuelve cuántas líneas ocupa (0 si no). */
function encabezado(lineas: string[], i: number): number {
  const l = lineas[i] ?? "";
  if (SEPARADOR.test(l) || RAYA.test(l)) return 1;
  // «El … escribió:» en una línea, o partido en dos (Gmail corta las largas).
  if (INICIO_ATTR.test(l) && FIN_ATTR.test(l)) return 1;
  if (INICIO_ATTR.test(l) && FIN_ATTR.test(lineas[i + 1] ?? "") && (lineas[i + 1] ?? "").length < 120) return 2;
  // «De:» de Outlook solo si lo siguen otras cabeceras (Enviado/Para/Fecha…).
  if (/^\s*\*?(De|From)\s*:\*?\s*\S/i.test(l)) {
    const siguiente = lineas.slice(i + 1, i + 4).join("\n");
    if (/^\s*\*?(Enviado|Sent|Fecha|Date|Para|To)\s*:/im.test(siguiente)) return 1;
  }
  return 0;
}

export function separarCitado(texto: string): { nuevo: string; citado: string } {
  const lineas = texto.replace(/\r/g, "").split("\n");
  let corte = -1;
  for (let i = 0; i < lineas.length; i++) {
    if (encabezado(lineas, i)) {
      corte = i;
      break;
    }
    // Bloque de líneas «>» seguidas (al menos dos) = cita sin encabezado.
    if (/^\s*>/.test(lineas[i] ?? "") && /^\s*>/.test(lineas[i + 1] ?? "")) {
      corte = i;
      // Si justo arriba quedó un «… escribió:» (con su «El …» antes), va con la cita.
      let j = i - 1;
      while (j >= 0 && !lineas[j]?.trim()) j--;
      if (j >= 0 && FIN_ATTR.test(lineas[j] ?? "")) {
        corte = j > 0 && INICIO_ATTR.test(lineas[j - 1] ?? "") && !INICIO_ATTR.test(lineas[j] ?? "") ? j - 1 : j;
      }
      break;
    }
  }
  // Sin corte, o todo el mail es cita (un reenvío): se muestra entero.
  if (corte <= 0) return { nuevo: texto.trim(), citado: "" };
  return { nuevo: lineas.slice(0, corte).join("\n").trim(), citado: lineas.slice(corte).join("\n").trim() };
}
