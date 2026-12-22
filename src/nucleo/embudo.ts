export type Segmento = { rubro: string; enviados: number; rebotes: number; respuestas: number; interesados: number; reuniones: number };

/** Con menos mails que esto, un porcentaje alto suele ser casualidad. */
export const MUESTRA_MINIMA = 40;

export function sumar(segmentos: Segmento[], rubro = "Total"): Segmento {
  const s = (k: Exclude<keyof Segmento, "rubro">) => segmentos.reduce((n, x) => n + x[k], 0);
  return { rubro, enviados: s("enviados"), rebotes: s("rebotes"), respuestas: s("respuestas"), interesados: s("interesados"), reuniones: s("reuniones") };
}

/** Las tasas se calculan sobre lo que llegó: un rebote nunca pudo contestar. */
export function tasas(s: Segmento) {
  const llegaron = s.enviados - s.rebotes;
  const parte = (n: number, d: number) => (d > 0 ? n / d : 0);
  return { llegaron, rebote: parte(s.rebotes, s.enviados), respuesta: parte(s.respuestas, llegaron), interes: parte(s.interesados, llegaron), reunion: parte(s.reuniones, llegaron), muestraChica: llegaron < MUESTRA_MINIMA };
}

export const porciento = (n: number) => `${(n * 100).toLocaleString("es-AR", { maximumFractionDigits: 1 })} %`;
