import type { Segmento } from "./embudo.ts";
import type { Hilo } from "./tipos.ts";

// Empresas, personas y cifras inventadas. Los dominios «.example» están
// reservados: no pueden pertenecer a nadie.

const primero = (saludo: string, empresa: string, tema: string, horasAtras: number) => ({
  de: "nosotros" as const,
  horasAtras,
  texto: `${saludo}:\n\nSoy Julia, de Estudio Nueve Faros. Ayudamos a empresas como ${empresa} a ${tema}.\n\n¿Les sirve que les muestre un ejemplo con su caso?\n\nSi prefieren que no les escriba más, me avisan y los doy de baja.\n\nJulia`,
});

export const HILOS: Hilo[] = [
  {
    id: "h1", empresa: "Hotel Bruma Austral", rubro: "Hoteles", contacto: "Elisa Ferrán", email: "reservas@brumaaustral.example", casilla: "julia@nuevefaros.example",
    asunto: "Re: Consultas de reservas fuera de hora", clase: "interesado", motivo: "Pide un ejemplo y propone hablar el jueves",
    mails: [primero("Hola, equipo", "Hotel Bruma Austral", "contestar las consultas que llegan de noche", 52), { de: "contacto", horasAtras: 5, texto: "Hola Julia, nos interesa. ¿Nos mandas un ejemplo? El jueves por la mañana podemos hablar.\n\nElisa\n\nEl lun, Julia <julia@nuevefaros.example> escribió:\n> Soy Julia, de Estudio Nueve Faros.\n> Si prefieren que no les escriba más, me avisan." }],
  },
  {
    id: "h2", empresa: "Ferretería Doble Tuerca", rubro: "Ferreterías", contacto: "Ramón Ibarrola", email: "ventas@dobletuerca.example", casilla: "tomas@nuevefaros.example",
    asunto: "Re: Presupuestos por WhatsApp", clase: "consulta", motivo: "Pregunta el precio para dos sucursales",
    mails: [primero("Hola, Ramón", "Ferretería Doble Tuerca", "pasar presupuestos más rápido", 74), { de: "contacto", horasAtras: 27, texto: "Buenas. ¿Qué precio tiene para dos sucursales? ¿Se conecta con una lista en Excel?" }],
  },
  {
    id: "h3", empresa: "Inmobiliaria Patio Norte", rubro: "Inmobiliarias", contacto: "Carla Montemar", email: "hola@pationorte.example", casilla: "julia@nuevefaros.example",
    asunto: "Re: Visitas a propiedades", clase: "interesado", motivo: "Quiere una reunión y deja sus horarios",
    mails: [primero("Hola, Carla", "Inmobiliaria Patio Norte", "coordinar visitas sin llamadas", 96), { de: "contacto", horasAtras: 22, texto: "Hola, sí, nos vendría muy bien. ¿Tienes lugar mañana después de las 15?" }],
  },
  {
    id: "h4", empresa: "Viajes Tres Husos", rubro: "Turismo", contacto: "Recepción", email: "info@treshusos.example", casilla: "tomas@nuevefaros.example",
    asunto: "Re: Consultas por paquetes", clase: "derivado", motivo: "Pasa el contacto de quien decide",
    mails: [primero("Hola, equipo", "Viajes Tres Husos", "ordenar las consultas de paquetes", 60), { de: "contacto", horasAtras: 31, texto: "Hola, eso lo ve Inés, de gerencia: ines@treshusos.example. Escríbele directamente." }],
  },
  {
    id: "h5", empresa: "Cabañas Monte Tilo", rubro: "Hoteles", contacto: "Hugo Lamarque", email: "hugo@montetilo.example", casilla: "julia@nuevefaros.example",
    asunto: "Re: Consultas de reservas fuera de hora", clase: "mas_adelante", motivo: "Pide retomar cuando termine la temporada",
    mails: [primero("Hola, Hugo", "Cabañas Monte Tilo", "contestar las consultas que llegan de noche", 120), { de: "contacto", horasAtras: 49, texto: "Gracias por escribir. Ahora estamos en plena temporada, hablemos en marzo." }],
  },
  {
    id: "h6", empresa: "Aberturas Luz Franca", rubro: "Ferreterías", contacto: "Noelia Prat", email: "noelia@luzfranca.example", casilla: "tomas@nuevefaros.example",
    asunto: "Re: Presupuestos por WhatsApp", clase: "interesado", motivo: "Aceptó la reunión del martes",
    mails: [primero("Hola, Noelia", "Aberturas Luz Franca", "pasar presupuestos más rápido", 140), { de: "contacto", horasAtras: 70, texto: "Me interesa. ¿Podemos verlo el martes?" }, { de: "nosotros", horasAtras: 68, texto: "Hola, Noelia:\n\nPerfecto, el martes a las 10 te muestro un ejemplo con tus productos.\n\nTomás" }],
  },
  {
    id: "h7", empresa: "Propiedades Farol Sur", rubro: "Inmobiliarias", contacto: "Mateo Quiroz", email: "mateo@farolsur.example", casilla: "julia@nuevefaros.example",
    asunto: "Re: Visitas a propiedades", clase: "no_interesado", motivo: "Ya usa otra herramienta",
    mails: [primero("Hola, Mateo", "Propiedades Farol Sur", "coordinar visitas sin llamadas", 80), { de: "contacto", horasAtras: 44, texto: "Hola, gracias, pero ya trabajamos con otra herramienta." }],
  },
  {
    id: "h8", empresa: "Posada Río Lento", rubro: "Hoteles", contacto: "Administración", email: "admin@riolento.example", casilla: "tomas@nuevefaros.example",
    asunto: "Re: Consultas de reservas fuera de hora", clase: "baja", motivo: "No quiere recibir más mails",
    mails: [primero("Hola, equipo", "Posada Río Lento", "contestar las consultas que llegan de noche", 90), { de: "contacto", horasAtras: 36, texto: "Por favor, no me escriban más." }],
  },
  {
    id: "h9", empresa: "Turismo Cardón Azul", rubro: "Turismo", contacto: "Valeria Osorno", email: "valeria@cardonazul.example", casilla: "julia@nuevefaros.example",
    asunto: "Respuesta automática: Consultas por paquetes", clase: "automatica", motivo: "Está de vacaciones hasta el lunes",
    mails: [primero("Hola, Valeria", "Turismo Cardón Azul", "ordenar las consultas de paquetes", 30), { de: "contacto", horasAtras: 30, texto: "Estoy de vacaciones hasta el lunes. Si es urgente, escribe a oficina@cardonazul.example." }],
  },
  {
    id: "h10", empresa: "Corralón Media Loma", rubro: "Ferreterías", contacto: "Sistema de correo", email: "mailer-daemon@medialoma.example", casilla: "tomas@nuevefaros.example",
    asunto: "Delivery Status Notification (Failure)", clase: "rebote", motivo: "La dirección no existe",
    mails: [primero("Hola, equipo", "Corralón Media Loma", "pasar presupuestos más rápido", 28), { de: "contacto", horasAtras: 28, texto: "Address not found. Your message wasn't delivered to compras@medialoma.example." }],
  },
];

export const SEGMENTOS: Segmento[] = [
  { rubro: "Hoteles", enviados: 420, rebotes: 11, respuestas: 23, interesados: 9, reuniones: 4 },
  { rubro: "Inmobiliarias", enviados: 510, rebotes: 19, respuestas: 21, interesados: 7, reuniones: 2 },
  { rubro: "Ferreterías", enviados: 280, rebotes: 14, respuestas: 12, interesados: 5, reuniones: 2 },
  { rubro: "Turismo", enviados: 36, rebotes: 2, respuestas: 4, interesados: 2, reuniones: 1 },
];
