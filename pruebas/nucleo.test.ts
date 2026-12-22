import assert from "node:assert/strict";
import { test } from "node:test";
import { enVista, esperaRespuesta, ordenar } from "../src/nucleo/bandeja.ts";
import { separarCitado } from "../src/nucleo/citado.ts";
import { HILOS, SEGMENTOS } from "../src/nucleo/datos.ts";
import { sumar, tasas } from "../src/nucleo/embudo.ts";
import { clasificarPorReglas } from "../src/nucleo/reglas.ts";
import { diaSinContactos, simular } from "../src/nucleo/ritmo.ts";

test("las reglas aciertan lo técnico y dejan a las personas para la IA", () => {
  for (const h of HILOS) {
    const texto = h.mails.find((m) => m.de === "contacto")!.texto;
    const esperado = ["rebote", "automatica", "baja"].includes(h.clase) ? h.clase : null;
    assert.equal(clasificarPorReglas({ de: h.email, asunto: h.asunto, texto }), esperado, h.empresa);
  }
});

test("nuestro propio texto citado no cuenta como pedido de baja", () => {
  const texto = "Me interesa, hablemos.\n\nEl lun, Julia escribió:\n> no me escriban más\n> gracias";
  assert.equal(separarCitado(texto).nuevo, "Me interesa, hablemos.");
  assert.equal(clasificarPorReglas({ de: "a@b.example", asunto: "Re: hola", texto }), null);
});

test("primero responde a los interesados que más esperan", () => {
  const lista = ordenar(HILOS.filter((h) => enVista(h, "responder")), "responder").map((h) => h.id);
  assert.deepEqual(lista, ["h3", "h1", "h2", "h4", "h5"]);
  assert.equal(esperaRespuesta(HILOS.find((h) => h.id === "h6")!), false); // ya se le contestó
  assert.equal(esperaRespuesta(HILOS.find((h) => h.id === "h8")!), false); // pidió la baja
});

test("las tasas usan lo que llegó y avisan si la muestra es chica", () => {
  const t = tasas({ rubro: "x", enviados: 110, rebotes: 10, respuestas: 5, interesados: 2, reuniones: 1 });
  assert.equal(t.respuesta, 0.05);
  assert.equal(tasas(SEGMENTOS.find((s) => s.rubro === "Turismo")!).muestraChica, true);
  assert.equal(tasas(sumar([])).respuesta, 0);
});

test("el ritmo respeta el tope, el domingo y los tres mails por contacto", () => {
  const dias = simular({ pendientes: 100, topeDiario: 30, diasEntreMails: 3, salen: 0 }, 40);
  assert.ok(dias.every((d) => d.total <= 30));
  assert.ok(dias.filter((d) => d.domingo).every((d) => d.total === 0));
  const suma = (k: "primeros" | "segundos" | "terceros") => dias.reduce((n, d) => n + d[k], 0);
  assert.deepEqual([suma("primeros"), suma("segundos"), suma("terceros")], [100, 100, 100]);
  assert.equal(dias[3]!.segundos, 30); // los seguimientos ocupan el cupo antes que los nuevos
});

test("avisa qué día se terminan los contactos nuevos", () => {
  const plan = { pendientes: 40, topeDiario: 30, diasEntreMails: 3, salen: 0 };
  assert.equal(diaSinContactos(simular(plan, 10), 30, 40), 1);
  assert.equal(diaSinContactos(simular({ ...plan, pendientes: 5000 }, 10), 30, 5000), null);
  assert.throws(() => simular({ ...plan, salen: 2 }, 5), RangeError);
});
