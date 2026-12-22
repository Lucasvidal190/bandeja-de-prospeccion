# Bandeja de prospección

Las respuestas de una campaña de mails, ordenadas por quién necesita atención primero.

*Shared inbox for outbound email: rules catch bounces and opt-outs, an LLM classifies human replies, and a simulator plans daily sending.*

**[Probar la demo](https://lucasvidal190.github.io/bandeja-de-prospeccion/)**

![Bandeja con las conversaciones por responder](docs/bandeja.png)

Es una muestra, escrita de cero y con datos inventados, de la herramienta que uso para mi propia empresa. La versión real se conecta con Gmail.

## Qué hace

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

Las empresas, las personas y las cifras son inventadas, y los dominios `.example` no pueden pertenecer a nadie. Lo desarrollé con Claude Code.
