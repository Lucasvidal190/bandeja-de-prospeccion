# Bandeja de prospección

Las respuestas de una campaña de mails, ordenadas por quién necesita atención primero.

*Shared inbox for outbound email: rules catch bounces and opt-outs, an LLM classifies human replies, and a simulator plans daily sending.*

**[Probar la demo](https://lucasvidal190.github.io/bandeja-de-prospeccion/)**

![Bandeja con las conversaciones por responder](docs/bandeja.png)

Este repositorio es una muestra, escrita de cero y con datos inventados, de la herramienta que uso para mi propia empresa.

## La versión real

Key Closing Mail reúne las respuestas de varias casillas de Gmail, las clasifica y sigue a cada empresa hasta la reunión. Su código es privado. En estas capturas, los nombres, los correos y los mensajes de los contactos están ocultos.

**El día de un vistazo:** a quién responder, qué seguimientos vencen y cuántos mails salieron.

![Panel del día: 268 de 760 mails enviados a las 9:15](docs/real/panel.png)

**Interesados por responder y envíos de cada casilla.** Cada una tiene su tope diario.

![Personas por responder, seguimientos y envíos de las nueve casillas](docs/real/envios-por-casilla.png)

**Resultados de la secuencia de tres mails**

![11.185 empresas contactadas, 3,7 % de respuesta y 99 interesadas](docs/real/resultados.png)

**Seguimiento: qué toca hacer con cada interesado.** La herramienta sabe si abrió la demo y sugiere el próximo paso.

![88 contactos calientes con su próximo paso](docs/real/seguimiento.png)

<details>
<summary>Más capturas: mails por día, leads, embudo, bandeja y rubros</summary>

**Mails por día:** entre 747 y 901 en los días de envío completos.

<img src="docs/real/mails-por-dia.png" width="440" alt="Mails enviados en los últimos 14 días y leads por etapa">

**Leads:** 14.611 contactos con su etapa, mail y respuesta.

![Lista de leads con filtros](docs/real/leads.png)

**Embudo, de la primera respuesta a la propuesta**

![Tablero con las empresas por etapa](docs/real/embudo.png)

**Bandeja con las respuestas de todas las casillas**

![Bandeja unificada](docs/real/bandeja.png)

**Resultados por rubro**

![Envíos, rebotes y respuestas por rubro](docs/real/rubros.png)

</details>

*Datos del 22 de diciembre de 2026. El 7,5 % de rebote es alto: por eso la herramienta lo muestra por rubro, para encontrar las listas que hay que limpiar.*

## Qué hace la muestra

- **Ordena por interés.** Arriba quedan las personas interesadas que más tiempo llevan esperando.
- **Respeta las bajas.** Quien pide no recibir más mails sale de la secuencia y la pantalla no permite volver a escribirle.
- **Mide sin engañarse.** Las tasas se calculan sobre los mails que llegaron, y avisa cuando un rubro tiene muy pocos envíos para sacar conclusiones.
- **Planifica el envío.** Muestra para cuántos días alcanzan los contactos según el tope diario.

| Embudo | Ritmo de envío |
|---|---|
| ![Embudo por rubro](docs/embudo.png) | ![Mails por día](docs/ritmo.png) |

## Una decisión de diseño

Los rebotes, las respuestas automáticas y las bajas se reconocen con reglas: es gratis, inmediato y siempre da lo mismo. El modelo solo clasifica lo que escribió una persona.

Antes se quita el texto citado. Si no, un «no les escriba más» de nuestro propio mail podría contarse como un pedido de baja.

## Usarlo

Necesitas Node 22.18 o superior.

```bash
npm install
npm run dev
npm test
```

La demo ya trae las etiquetas puestas. Para clasificar con Claude y comparar con ellas, copia `.env.example` a `.env`, agrega tu clave y corre:

```bash
npm run clasificar
```

El 22 de diciembre de 2026, con Claude Haiku 5.5, coincidieron 10 de 10. Son ejemplos claros: una medición seria necesita muchos más y casos ambiguos.

## Límites

- No envía ni recibe mails.
- Los cambios se pierden al recargar la página.

En la muestra, las empresas, las personas y las cifras son inventadas, y los dominios `.example` no pueden pertenecer a nadie. Lo desarrollé con Claude Code.
