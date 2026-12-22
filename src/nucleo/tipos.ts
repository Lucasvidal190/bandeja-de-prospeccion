export const CLASES = ["interesado", "consulta", "mas_adelante", "derivado", "no_interesado", "baja", "automatica", "rebote"] as const;
export type Clase = (typeof CLASES)[number];

export const NOMBRE_CLASE: Record<Clase, string> = {
  interesado: "Interesado",
  consulta: "Tiene dudas",
  mas_adelante: "Más adelante",
  derivado: "Derivó",
  no_interesado: "No le interesa",
  baja: "Pidió la baja",
  automatica: "Automática",
  rebote: "Rebote",
};

export type Mail = { de: "nosotros" | "contacto"; horasAtras: number; texto: string };

export type Hilo = {
  id: string;
  empresa: string;
  rubro: string;
  contacto: string;
  email: string;
  casilla: string;
  asunto: string;
  clase: Clase;
  motivo: string;
  mails: Mail[];
};
