import { useMemo, useState } from "react";
import { enVista, esperaRespuesta, hace, ordenar, VISTAS, type Vista } from "../nucleo/bandeja.ts";
import { separarCitado } from "../nucleo/citado.ts";
import { HILOS, SEGMENTOS } from "../nucleo/datos.ts";
import { porciento, sumar, tasas } from "../nucleo/embudo.ts";
import { diaSinContactos, simular } from "../nucleo/ritmo.ts";
import { NOMBRE_CLASE, type Hilo, type Mail } from "../nucleo/tipos.ts";

const PANTALLAS = ["Bandeja", "Embudo", "Ritmo de envío"] as const;

export function App() {
  const [pantalla, setPantalla] = useState<(typeof PANTALLAS)[number]>("Bandeja");
  const [hilos, setHilos] = useState(HILOS);
  const pendientes = hilos.filter(esperaRespuesta).length;
  return (
    <>
      <header className="barra">
        <strong>Bandeja de prospección</strong>
        <nav aria-label="Pantallas">
          {PANTALLAS.map((p) => (
            <button key={p} type="button" aria-current={p === pantalla ? "page" : undefined} onClick={() => setPantalla(p)}>
              {p}
              {p === "Bandeja" && pendientes > 0 && <span className="cuenta">{pendientes}</span>}
            </button>
          ))}
        </nav>
        <span className="aviso">Empresas y datos inventados</span>
      </header>
      <main>
        {pantalla === "Bandeja" && <Bandeja hilos={hilos} setHilos={setHilos} />}
        {pantalla === "Embudo" && <Embudo />}
        {pantalla === "Ritmo de envío" && <Ritmo />}
      </main>
    </>
  );
}

function Dato({ nombre, valor, nota }: { nombre: string; valor: string | number; nota: string }) {
  return (
    <div className="dato">
      <span>{nombre}</span>
      <b>{valor}</b>
      <small>{nota}</small>
    </div>
  );
}

function Bandeja({ hilos, setHilos }: { hilos: Hilo[]; setHilos: (h: Hilo[]) => void }) {
  const [vista, setVista] = useState<Vista>("responder");
  const [busqueda, setBusqueda] = useState("");
  const [elegido, setElegido] = useState<string | null>("h3");
  const lista = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return ordenar(hilos.filter((h) => enVista(h, vista) && (!q || [h.empresa, h.contacto, h.asunto, h.rubro].some((x) => x.toLowerCase().includes(q)))), vista);
  }, [hilos, vista, busqueda]);
  const hilo = hilos.find((h) => h.id === elegido) ?? null;
  const esperan = hilos.filter(esperaRespuesta);
  const conInteres = esperan.filter((h) => enVista(h, "interesados"));

  function responder(texto: string) {
    if (!hilo) return;
    setHilos(hilos.map((h) => (h.id === hilo.id ? { ...h, mails: [...h.mails, { de: "nosotros", horasAtras: 0, texto }] } : h)));
  }

  return (
    <>
      <div className="datos">
        <Dato nombre="Para responder" valor={esperan.length} nota="La persona escribió y falta tu respuesta" />
        <Dato nombre="Con interés, esperando" valor={conInteres.length} nota={conInteres.length ? `Quien más espera: ${hace(Math.max(...conInteres.map((h) => h.mails.at(-1)!.horasAtras)))}` : "Nadie esperando"} />
        <Dato nombre="Pidieron la baja" valor={hilos.filter((h) => h.clase === "baja").length} nota="No reciben más mails" />
        <Dato nombre="Rebotes" valor={hilos.filter((h) => h.clase === "rebote").length} nota="Direcciones que no existen" />
      </div>
      <div className="dos">
        <section>
          <input className="buscar" type="search" placeholder="Buscar empresa, contacto o asunto" aria-label="Buscar" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
          <div className="filtros">
            {VISTAS.map((v) => (
              <button key={v.id} type="button" aria-pressed={v.id === vista} onClick={() => setVista(v.id)}>
                {v.nombre} <span>{hilos.filter((h) => enVista(h, v.id)).length}</span>
              </button>
            ))}
          </div>
          <div className="caja lista">
            {lista.length === 0 && <p className="vacio">{busqueda ? "Nada coincide con la búsqueda." : "No hay nada pendiente."}</p>}
            {lista.map((h) => (
              <button key={h.id} type="button" className="fila" aria-current={h.id === elegido} onClick={() => setElegido(h.id)}>
                <span className="arriba"><b>{h.empresa}</b><time>{hace(h.mails.at(-1)!.horasAtras)}</time></span>
                <span className={`clase ${h.clase}`}>{NOMBRE_CLASE[h.clase]}</span>
                <span className="motivo">{h.motivo}</span>
              </button>
            ))}
          </div>
        </section>
        <section className="caja">{hilo ? <Conversacion key={hilo.id} hilo={hilo} onResponder={responder} /> : <p className="vacio">Elige una conversación.</p>}</section>
      </div>
    </>
  );
}

function Conversacion({ hilo, onResponder }: { hilo: Hilo; onResponder: (t: string) => void }) {
  const [texto, setTexto] = useState("");
  const cerrada = hilo.clase === "baja" || hilo.clase === "rebote";
  return (
    <div className="hilo">
      <div className="titulo">
        <div>
          <h1>{hilo.asunto}</h1>
          <p>{hilo.contacto} · {hilo.empresa} · {hilo.rubro}</p>
        </div>
        <span className={`clase ${hilo.clase}`}>{NOMBRE_CLASE[hilo.clase]}</span>
      </div>
      {hilo.mails.map((m, i) => <UnMail key={i} mail={m} hilo={hilo} />)}
      {cerrada ? (
        <p className="nota">{hilo.clase === "baja" ? "Pidió la baja: la secuencia se frenó y no se le puede volver a escribir." : "La dirección no existe: la secuencia se frenó."}</p>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); if (texto.trim()) { onResponder(texto.trim()); setTexto(""); } }}>
          <textarea value={texto} onChange={(e) => setTexto(e.target.value)} rows={4} aria-label="Respuesta" placeholder="Escribe la respuesta" />
          <div className="pie"><span>Sale desde {hilo.casilla}. En esta muestra no se envía nada.</span><button type="submit" className="principal" disabled={!texto.trim()}>Responder</button></div>
        </form>
      )}
    </div>
  );
}

function UnMail({ mail, hilo }: { mail: Mail; hilo: Hilo }) {
  const { nuevo, citado } = separarCitado(mail.texto);
  return (
    <article className={mail.de}>
      <header><b>{mail.de === "nosotros" ? hilo.casilla : hilo.email}</b><time>hace {hace(mail.horasAtras)}</time></header>
      <p>{nuevo}</p>
      {citado && <details><summary>Ver texto citado</summary><p>{citado}</p></details>}
    </article>
  );
}

function Embudo() {
  const filas = [...SEGMENTOS].sort((a, b) => tasas(b).interes - tasas(a).interes);
  const total = sumar(SEGMENTOS);
  const t = tasas(total);
  const pasos = [["Llegaron", t.llegaron], ["Respondieron", total.respuestas], ["Con interés", total.interesados], ["Reuniones", total.reuniones]] as const;
  return (
    <>
      <h1>De mail enviado a reunión</h1>
      <p className="intro">Las tasas se calculan sobre los mails que llegaron, sin contar rebotes.</p>
      <div className="datos">
        {pasos.map(([nombre, n], i) => <Dato key={nombre} nombre={nombre} valor={n.toLocaleString("es-AR")} nota={i === 0 ? `${porciento(t.rebote)} de rebote` : `${porciento(n / t.llegaron)} de los que llegaron`} />)}
      </div>
      <div className="caja tabla">
        <table>
          <thead><tr><th>Rubro</th><th>Llegaron</th><th>Respuesta</th><th>Interés</th><th>Reuniones</th></tr></thead>
          <tbody>
            {filas.map((s) => {
              const x = tasas(s);
              return <tr key={s.rubro}><td>{s.rubro}{x.muestraChica && <small>Muestra chica: todavía no alcanza para decidir</small>}</td><td>{x.llegaron}</td><td>{porciento(x.respuesta)}</td><td>{porciento(x.interes)}</td><td>{s.reuniones}</td></tr>;
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Ritmo() {
  const [pendientes, setPendientes] = useState(600);
  const [tope, setTope] = useState(90);
  const dias = simular({ pendientes, topeDiario: tope, diasEntreMails: 3, salen: 0.12 }, 28);
  const fin = diaSinContactos(dias, tope, pendientes);
  const max = Math.max(tope, 1);
  return (
    <>
      <h1>¿Para cuántos días alcanzan los contactos?</h1>
      <p className="intro">Cada contacto recibe hasta tres mails, separados por tres días. Los seguimientos salen antes que los contactos nuevos y los domingos no se envía.</p>
      <div className="controles">
        <label>Contactos nuevos <output>{pendientes}</output><input type="range" min={0} max={1500} step={50} value={pendientes} onChange={(e) => setPendientes(Number(e.target.value))} /></label>
        <label>Tope por día <output>{tope}</output><input type="range" min={30} max={200} step={10} value={tope} onChange={(e) => setTope(Number(e.target.value))} /></label>
        <p><b>{fin === null ? "Alcanzan para más de 28 días" : `Alcanzan hasta el día ${fin + 1}`}</b></p>
      </div>
      <div className="caja grafico">
        <div className="leyenda"><span className="m1">Primer mail</span><span className="m2">Segundo</span><span className="m3">Tercero</span></div>
        <div className="barras" role="img" aria-label={`Mails por día durante 28 días, con un tope de ${tope}`}>
          {dias.map((d) => (
            <div key={d.dia} className="columna" title={`Día ${d.dia + 1}: ${d.domingo ? "domingo, sin envíos" : `${d.primeros} primeros, ${d.segundos} segundos, ${d.terceros} terceros`}`}>
              <div className="pila">
                {d.primeros > 0 && <i className="m1" style={{ height: `${(d.primeros / max) * 100}%` }} />}
                {d.segundos > 0 && <i className="m2" style={{ height: `${(d.segundos / max) * 100}%` }} />}
                {d.terceros > 0 && <i className="m3" style={{ height: `${(d.terceros / max) * 100}%` }} />}
              </div>
              <span>{d.dia + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
