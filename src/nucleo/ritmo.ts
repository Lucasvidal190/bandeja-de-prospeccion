// Cuántos mails salen cada día. Los seguimientos vencidos van antes que los
// contactos nuevos: así nadie queda con la secuencia a medias.

export type Plan = { pendientes: number; topeDiario: number; diasEntreMails: number; /** Parte que contesta, rebota o pide la baja después de cada mail. */ salen: number };
export type Dia = { dia: number; domingo: boolean; primeros: number; segundos: number; terceros: number; total: number };

/** `diaInicial`: 0 domingo … 6 sábado. Los domingos no sale nada y lo vencido pasa al lunes. */
export function simular(plan: Plan, dias: number, diaInicial = 1): Dia[] {
  const { topeDiario, diasEntreMails, salen } = plan;
  if (![plan.pendientes, topeDiario, dias].every((n) => Number.isInteger(n) && n >= 0)) throw new RangeError("Las cantidades son enteros de cero en adelante.");
  if (!Number.isInteger(diasEntreMails) || diasEntreMails < 1) throw new RangeError("Entre mails pasa al menos un día.");
  if (!(salen >= 0 && salen <= 1)) throw new RangeError("La parte que sale va de 0 a 1.");
  let pendientes = plan.pendientes;
  let cola2 = 0;
  let cola3 = 0;
  const vence2 = new Map<number, number>();
  const vence3 = new Map<number, number>();
  const resultado: Dia[] = [];

  for (let dia = 0; dia < dias; dia++) {
    cola2 += vence2.get(dia) ?? 0;
    cola3 += vence3.get(dia) ?? 0;
    const domingo = (diaInicial + dia) % 7 === 0;
    let cupo = domingo ? 0 : topeDiario;
    const terceros = Math.min(cola3, cupo);
    cupo -= terceros;
    const segundos = Math.min(cola2, cupo);
    cupo -= segundos;
    const primeros = Math.min(pendientes, cupo);
    cola3 -= terceros;
    cola2 -= segundos;
    pendientes -= primeros;
    vence2.set(dia + diasEntreMails, Math.round(primeros * (1 - salen)));
    vence3.set(dia + diasEntreMails, Math.round(segundos * (1 - salen)));
    resultado.push({ dia, domingo, primeros, segundos, terceros, total: primeros + segundos + terceros });
  }
  return resultado;
}

/** Primer día de envío en que sobra lugar porque se terminaron los contactos nuevos. */
export function diaSinContactos(dias: Dia[], tope: number, pendientes: number): number | null {
  let quedan = pendientes;
  for (const d of dias) {
    quedan -= d.primeros;
    if (!d.domingo && quedan === 0 && d.total < tope) return d.dia;
  }
  return null;
}
