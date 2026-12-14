import { useEffect, useRef, useState } from "react";
import "./school.css";
import {
  Bibliography,
  CulturalContent,
  Introduction,
  PageHeading,
  PhotoCarousel,
  SchoolCredits,
  pages,
} from "./components/SchoolSections";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  TrainFront,
  MapPin,
  Clock3,
  Ticket,
  Menu,
  X,
  Sun,
  Moon,
  Mountain,
  Camera,
  Footprints,
  Coffee,
  Check,
  Mail,
  Phone,
  Compass,
} from "lucide-react";
const tickets = "https://ticketexito.com/events/trenalausi";
const municipal = "https://www.alausi.gob.ec/index.php/ferrocarril.html";
const guide =
  "https://www.viajaecuador.com.ec/wp-content/uploads/2021/04/Guia-PM-ALAUSI.pdf";
const reviews =
  "https://wanderlog.com/es/place/details/466787/nariz-del-diablo";
const photos = [
  {
    src: "/images/zigzag.webp",
    title: "Una vía entre montañas",
    caption: "Tren en el zigzag de la Nariz del Diablo · 2016",
    author: "Cultrevolutionertraveler",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Zig-zag_nariz_del_diablo.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    src: "/images/estacion.webp",
    title: "El viaje empieza en Alausí",
    caption: "Estación ferroviaria de Alausí · 2014",
    author: "Bernard Gagnon",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Train_station_of_Alaus%C3%AD_01.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  {
    src: "/images/valle.webp",
    title: "El paisaje del Chanchán",
    caption: "Cañón del río Chanchán y vía férrea · 2012",
    author: "Bbb-Commons",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:EC_Nariz_del_Diablo_Rio_Chanch%C3%A1n_2012.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
];
function getPageFromHash() {
  const id = window.location.hash.slice(1);
  if (id === "historia-detalle") return "historia";
  if (id.startsWith("ref-") || id === "creditos-imagenes") return "referencias";
  if (["recorrido", "explora", "galeria"].includes(id)) return "experiencia";
  if (["visita", "ubicacion", "recomendaciones", "contacto"].includes(id))
    return "guia";
  return pages.some((page) => page.id === id) ? id : "inicio";
}
function Out({ href, children, className = "" }) {
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <ArrowUpRight size={16} />
    </a>
  );
}
function Label({ children }) {
  return (
    <p className="eyebrow">
      <span />
      {children}
    </p>
  );
}
function Brand() {
  return (
    <a href="#inicio" className="brand">
      <TrainFront />
      <span>
        NARIZ DEL DIABLO<small>FERROCARRIL · ECUADOR</small>
      </span>
    </a>
  );
}
export default function App() {
  const [activePage, setActivePage] = useState(getPageFromHash);
  const [menu, setMenu] = useState(false),
    [dark, setDark] = useState(
      () => localStorage.getItem("rail-theme") === "dark",
    ),
    [foreign, setForeign] = useState(false),
    [origin, setOrigin] = useState("Riobamba"),
    [selected, setSelected] = useState(null);
  const dialog = useRef(null),
    trigger = useRef(null);
  useEffect(() => {
    const navigate = () => {
      if (window.location.hash !== "#contenido")
        setActivePage(getPageFromHash());
      setMenu(false);
    };
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  useEffect(() => {
    document.title = `${pages.find((page) => page.id === activePage).title} | Nariz del Diablo`;
    const frame = requestAnimationFrame(() => {
      document
        .querySelector(`.site-page[data-page="${activePage}"] h1`)
        ?.focus({ preventScroll: true });
      const target = document.getElementById(window.location.hash.slice(1));
      if (target && !target.closest("[hidden]"))
        target.scrollIntoView({ behavior: "instant" });
      else window.scrollTo({ top: 0, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [activePage]);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("rail-theme", dark ? "dark" : "light");
  }, [dark]);
  useEffect(() => {
    if (selected !== null) {
      dialog.current.showModal();
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);
  function close() {
    dialog.current.close();
    setSelected(null);
    trigger.current?.focus();
  }
  const directions = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin + ", Ecuador")}&destination=${encodeURIComponent("Estación del Tren de Alausí, Ecuador")}&travelmode=driving`;
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <header className="header">
        <Brand />
        <nav
          className={menu ? "navigation open" : "navigation"}
          aria-label="Navegación principal"
        >
          {pages.map(({ label, id }) => (
            <a
              href={"#" + id}
              key={id}
              aria-current={activePage === id ? "page" : undefined}
              onClick={() => setMenu(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-button"
            onClick={() => setDark(!dark)}
            aria-label={dark ? "Activar modo claro" : "Activar modo oscuro"}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a href="#visita" className="header-cta">
            Vive el viaje <ArrowUpRight size={17} />
          </a>
          <button
            className="icon-button mobile-toggle"
            aria-label={menu ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="contenido">
        <div
          className="site-page"
          data-page="inicio"
          hidden={activePage !== "inicio"}
        >
          <section className="hero" id="inicio">
            <img
              className="hero-image"
              src={photos[0].src}
              alt="Tren recorriendo el zigzag sobre la ladera de la Nariz del Diablo"
              fetchPriority="high"
            />
            <div className="hero-shade" />
            <div className="hero-content wrap">
              <div className="hero-location">
                <span /> ALAUSÍ, CHIMBORAZO · ECUADOR
              </div>
              <p className="hero-destination">FERROCARRIL NARIZ DEL DIABLO</p>
              <h1 tabIndex={-1}>
                UN VIAJE
                <br />
                QUE DESAFÍA
                <br />
                <span>LOS ANDES.</span>
              </h1>
              <p>
                Descubre la Nariz del Diablo. Un ferrocarril entre montañas,
                historias y la hospitalidad de su gente.
              </p>
              <div className="hero-buttons">
                <a className="button orange" href="#recorrido">
                  Explora el recorrido <ArrowUpRight size={19} />
                </a>
                <a className="hero-secondary" href="#historia">
                  Conoce su historia <ArrowRight size={17} />
                </a>
              </div>
            </div>
            <div className="hero-stamp">
              <TrainFront size={25} />
              <span>
                EL TREN MÁS
                <br />
                DIFÍCIL DEL MUNDO
              </span>
              <small>UNA HISTORIA SOBRE RIELES</small>
            </div>
            <div className="hero-bottom wrap">
              <span>01 / UNA HAZAÑA DE INGENIERÍA</span>
              <a href="#historia">
                SIGUE EL VIAJE <ArrowDown size={15} />
              </a>
              <span>FOTOGRAFÍA DE ARCHIVO · 2016</span>
            </div>
          </section>
          <section className="quick-facts" aria-label="Datos del recorrido">
            <div className="wrap facts-grid">
              {[
                [TrainFront, "LA RUTA", "Alausí — Sibambe — Alausí"],
                [Clock3, "TU TIEMPO", "Aprox. 2 h 30 min"],
                [Mountain, "EL ESCENARIO", "Los Andes ecuatorianos"],
                [Ticket, "PLANIFICA", "Desde USD 18*"],
              ].map(([Icon, label, value]) => (
                <div className="fact" key={label}>
                  <Icon />
                  <div>
                    <small>{label}</small>
                    <strong>{value}</strong>
                  </div>
                </div>
              ))}
            </div>
          </section>
          <Introduction />
        </div>
        <div
          className="site-page"
          data-page="historia"
          hidden={activePage !== "historia"}
        >
          <PageHeading page="historia" />
          <section id="historia-detalle" className="section wrap story">
            <div className="story-visual">
              <img
                src={photos[1].src}
                alt="Edificio patrimonial de la estación de Alausí"
                loading="lazy"
              />
              <div className="image-note">
                <span>
                  UN PUNTO DE PARTIDA.
                  <br />
                  CIENTOS DE HISTORIAS.
                </span>
                <ArrowUpRight />
              </div>
              <span className="side-caption">
                ALAUSÍ · PATRIMONIO FERROVIARIO
              </span>
            </div>
            <div className="story-copy">
              <Label>EL ESPÍRITU DEL FERROCARRIL</Label>
              <h2>
                La montaña puso
                <br />
                el desafío.
                <br />
                <em>El ingenio, el camino.</em>
              </h2>
              <p>
                En la parroquia Pistishí, cerca de Alausí, una pared de roca se
                convirtió en uno de los grandes desafíos del ferrocarril
                transandino. La respuesta fue extraordinaria: una vía en zigzag
                que permite al tren avanzar y retroceder para cambiar de altura.
              </p>
              <p>
                Construido a comienzos del siglo XX, este tramo forma parte del
                proyecto ferroviario impulsado por Eloy Alfaro para conectar la
                Costa y la Sierra. Su historia también pertenece a los
                trabajadores ecuatorianos y jamaiquinos que enfrentaron
                condiciones muy duras durante la construcción.
              </p>
              <div className="story-note">
                <TrainFront />
                <p>
                  Hoy, el viaje une el patrimonio ferroviario con el paisaje
                  andino y la cultura de las comunidades de Tolte, Nizag y
                  Sibambe.
                </p>
              </div>
              <Out href={guide} className="text-link">
                Conoce el patrimonio de Alausí
              </Out>
              <p className="citation">
                <a href="#ref-guia-destino">Ministerio de Turismo (s. f.)</a> ·{" "}
                <a href="#ref-jamaiquinos">Redacción (2018)</a>
              </p>
            </div>
          </section>
          <CulturalContent />
        </div>
        <div
          className="site-page"
          data-page="experiencia"
          hidden={activePage !== "experiencia"}
        >
          <PageHeading page="experiencia" />
          <section className="route-section" id="recorrido">
            <div className="wrap">
              <div className="section-heading">
                <div>
                  <Label>EL RECORRIDO</Label>
                  <h2>
                    Cada parada,
                    <br />
                    <em>una nueva perspectiva.</em>
                  </h2>
                </div>
                <p>
                  Un viaje de ida y vuelta desde Alausí.
                  <br />
                  Reserva unas 2 horas y media para disfrutarlo.
                </p>
              </div>
              <div className="route-line">
                {[
                  [
                    "01",
                    "Alausí",
                    "El comienzo",
                    "Llega 30 minutos antes de la salida. El viaje parte de su histórica estación.",
                  ],
                  [
                    "02",
                    "Nariz del Diablo",
                    "El gran zigzag",
                    "Contempla el trazado ferroviario y el paisaje en la parada del mirador.",
                  ],
                  [
                    "03",
                    "Sibambe",
                    "El encuentro",
                    "Danzas, cafetería y artesanías de las comunidades locales.",
                  ],
                  [
                    "04",
                    "Alausí",
                    "El regreso",
                    "Vuelve a la estación y continúa explorando las calles del pueblo.",
                  ],
                ].map(([n, title, sub, desc]) => (
                  <article className="route-stop" key={n}>
                    <span className="stop-number">{n}</span>
                    <small>{sub}</small>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </article>
                ))}
              </div>
              <div className="route-footer">
                <span>
                  <Compass size={18} /> Recorrido en locomotora electrodiesel
                </span>
                <Out href={tickets}>Ver itinerario y disponibilidad</Out>
              </div>
            </div>
          </section>
          <section className="section wrap" id="explora">
            <div className="section-heading">
              <div>
                <Label>MÁS ALLÁ DE LA VENTANA</Label>
                <h2>
                  Un destino para
                  <br />
                  <em>mirar con calma.</em>
                </h2>
              </div>
              <p>
                El tren es el comienzo. Descubre las estaciones,
                <br />
                los miradores y la vida que rodea la vía.
              </p>
            </div>
            <div className="attractions">
              {[
                [
                  "01 / PAISAJE E INGENIERÍA",
                  "La Nariz del Diablo",
                  "La montaña y su trazado en zigzag son el corazón de la experiencia. Observa cómo el ferrocarril se adapta al relieve.",
                ],
                [
                  "02 / HISTORIA Y CULTURA",
                  "Alausí, puerta del viaje",
                  "Recorre el centro histórico, el Parque 13 de Noviembre y el mirador de San Pedro. Reserva tiempo para sus calles y arquitectura republicana.",
                ],
                [
                  "03 / NATURALEZA Y COMUNIDAD",
                  "Valle y miradores",
                  "El cañón del Chanchán acompaña la vía. Para contemplar el entorno desde el mirador comunitario de Tolte–Pistishí, consulta acceso, guía y tarifas con la comunidad.",
                ],
              ].map(([label, title, text], i) => (
                <article className="destination-card" key={title}>
                  <img
                    src={photos[i].src}
                    alt={photos[i].title}
                    loading="lazy"
                  />
                  <div>
                    <small>{label}</small>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="activity-grid">
              {[
                [
                  Camera,
                  "Captura el paisaje",
                  "Fotografía la vía, las montañas y las estaciones desde los espacios permitidos.",
                ],
                [
                  Coffee,
                  "Saborea la región",
                  "Conoce la cafetería y los puestos de artesanías durante la parada en Sibambe.",
                ],
                [
                  Footprints,
                  "Camina y descubre",
                  "Explora Alausí a pie o consulta caminatas guiadas en los senderos comunitarios.",
                ],
                [
                  Mountain,
                  "Comparte su cultura",
                  "Disfruta las presentaciones de danza y apoya los emprendimientos locales.",
                ],
              ].map(([Icon, title, text]) => (
                <article key={title}>
                  <Icon />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <div className="sources-inline">
              Para explorar:{" "}
              <Out href="https://www.patrimoniocultural.gob.ec/alausi/">
                Patrimonio de Alausí
              </Out>
              <Out href="https://riobamba.com.ec/es-ec/chimborazo/alausi/miradores/mirador-nariz-diablo-azuna2ds9">
                Turismo comunitario en Tolte
              </Out>
            </div>
          </section>
          <section className="gallery-section" id="galeria">
            <div className="wrap">
              <div className="section-heading">
                <div>
                  <Label>POSTALES DEL CAMINO</Label>
                  <h2>
                    La belleza está
                    <br />
                    <em>en el trayecto.</em>
                  </h2>
                </div>
                <p>
                  Fotografías de archivo del destino.
                  <br />
                  Selecciona una imagen para verla completa.
                </p>
              </div>
              <PhotoCarousel
                photos={photos}
                onExpand={(index, element) => {
                  trigger.current = element;
                  setSelected(index);
                }}
              />
              <a className="citation" href="#creditos-imagenes">
                Consultar autores y licencias de las fotografías
              </a>
            </div>
          </section>
        </div>
        <div
          className="site-page"
          data-page="guia"
          hidden={activePage !== "guia"}
        >
          <PageHeading page="guia" />
          <section className="section wrap" id="visita">
            <div className="section-heading">
              <div>
                <Label>PREPARA TU PRÓXIMA ESCAPADA</Label>
                <h2>
                  Tu viaje empieza
                  <br />
                  <em>con un buen plan.</em>
                </h2>
              </div>
              <p>
                Información operativa revisada el 14 de diciembre de 2026.
                <br />
                Confirma fecha, cupo y total antes de comprar.
              </p>
            </div>
            <div className="planning">
              <article className="schedule panel">
                <Clock3 />
                <h3>Elige tu salida</h3>
                <p>Jueves a domingo y feriados</p>
                <div className="times">
                  <span>08:00</span>
                  <span>11:00</span>
                  <span>14:00</span>
                </div>
                <div className="schedule-row">
                  <span>Duración aproximada</span>
                  <strong>2 h 30 min</strong>
                </div>
                <div className="schedule-row">
                  <span>Presentación en estación</span>
                  <strong>30 min antes</strong>
                </div>
                <p className="fine">
                  La programación puede cambiar por condiciones de la vía o del
                  clima. Comprueba la operación para el día de tu visita.
                </p>
                <Out className="text-link" href={tickets}>
                  Consultar salidas
                </Out>
              </article>
              <article className="prices panel">
                <div className="price-heading">
                  <div>
                    <Ticket />
                    <h3>Un boleto a los Andes</h3>
                  </div>
                  <span className="tag">IDA Y VUELTA</span>
                </div>
                <div
                  className="segmented"
                  role="group"
                  aria-label="Tipo de visitante"
                >
                  <button
                    aria-pressed={!foreign}
                    onClick={() => setForeign(false)}
                  >
                    Ecuatorianos
                  </button>
                  <button
                    aria-pressed={foreign}
                    onClick={() => setForeign(true)}
                  >
                    Extranjeros
                  </button>
                </div>
                <div className="price-row">
                  <div>
                    <strong>Adultos</strong>
                    <small>De 12 a 64 años</small>
                  </div>
                  <span>
                    USD <b>{foreign ? "30" : "18"}</b>
                  </span>
                </div>
                <div className="price-row">
                  <div>
                    <strong>Tarifa reducida</strong>
                    <small>
                      Niños de 5 a 11 años, adultos de 65 años o más
                      <br />y personas con discapacidad
                    </small>
                  </div>
                  <span>
                    USD <b>{foreign ? "15" : "9"}</b>
                  </span>
                </div>
                <p className="fine">
                  *Precios referenciales por persona. No incluyen IVA ni cargo
                  por servicio. Consulta con el operador las condiciones para
                  menores de 5 años.
                </p>
                <Out href={tickets} className="button orange">
                  Consultar boletos
                </Out>
              </article>
            </div>
            <div className="booking-note">
              <Check size={19} />
              <p>
                La compra se realiza en Ticket Éxito, plataforma enlazada por el{" "}
                <a href={municipal} target="_blank" rel="noreferrer">
                  GAD Municipal de Alausí
                </a>
                . Ten preparados los datos de cada pasajero.
              </p>
            </div>
          </section>
          <section className="arrival-section" id="ubicacion">
            <div className="wrap arrival-grid">
              <div>
                <Label>ENCUENTRA TU CAMINO</Label>
                <h2>
                  Nos vemos
                  <br />
                  <em>en Alausí.</em>
                </h2>
                <p>
                  El punto de partida es la{" "}
                  <strong>Estación del Tren de Alausí</strong>, en el centro de
                  la ciudad, provincia de Chimborazo.
                </p>
                <label htmlFor="origin">¿Desde dónde viajas?</label>
                <select
                  id="origin"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                >
                  {["Riobamba", "Quito", "Guayaquil", "Cuenca"].map((city) => (
                    <option key={city}>{city}</option>
                  ))}
                </select>
                <p className="arrival-detail">
                  {origin === "Riobamba"
                    ? "Desde Riobamba, el acceso es por carretera hacia el sur, con aproximadamente 90–97 km de recorrido. Como referencia, el viaje en bus ronda las 2 horas."
                    : "Viaja por carretera desde " +
                      origin +
                      " hasta Alausí. Consulta la ruta actual y las condiciones viales antes de salir."}
                </p>
                <Out href={directions} className="button dark-button">
                  Cómo llegar desde {origin}
                </Out>
                <p className="fine">
                  En bus, confirma con la cooperativa si el servicio ingresa al
                  centro de Alausí y dónde descender. Las frecuencias, tarifas y
                  tiempos varían.{" "}
                  <a
                    href="https://www.sialausi.com/location-and-accessibility/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Referencia de transporte
                  </a>
                  .
                </p>
              </div>
              <div className="map-card">
                <iframe
                  title="Mapa de la Estación del Tren de Alausí"
                  src="https://maps.google.com/maps?q=Estacion%20del%20Tren%20de%20Alausi%20Ecuador&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div>
                  <MapPin />
                  <span>
                    <strong>Estación del Tren de Alausí</strong>
                    <small>Alausí · Chimborazo · Ecuador</small>
                  </span>
                  <Out href="https://maps.app.goo.gl/o1dssFtcJtdb6P2r8">
                    Abrir mapa
                  </Out>
                </div>
              </div>
            </div>
          </section>
          <section
            className="section wrap recommendations"
            id="recomendaciones"
          >
            <div>
              <Label>VIAJA CON TRANQUILIDAD</Label>
              <h2>
                Lo esencial
                <br />
                <em>va contigo.</em>
              </h2>
              <p>
                El clima cambia con la altitud. Lleva capas ligeras y consulta
                el pronóstico antes del viaje.
              </p>
              <p className="fine">
                El plan territorial municipal describe una temporada
                generalmente más lluviosa de octubre a mayo. Es una referencia
                estacional, no un pronóstico para tu visita.
              </p>
              <Out
                href="https://www.alausi.gob.ec/index.php/gad-municipal/regulaciones-y-procedimientos/ordenanzas-municipales/8970-ordenanza-pdot-alaus%C3%AD/file.html"
                className="text-link"
              >
                Consultar información del clima
              </Out>
            </div>
            <div className="tips">
              {[
                [
                  "01",
                  "Prepara tu mochila",
                  "Documento de identidad, boleto, agua, protector solar, gorra, chaqueta impermeable y calzado cómodo con buen agarre.",
                ],
                [
                  "02",
                  "Disfruta con seguridad",
                  "Sigue las indicaciones del personal, respeta las zonas habilitadas y mantente lejos de bordes y vías en operación.",
                ],
                [
                  "03",
                  "Cuida el lugar y a su gente",
                  "Lleva contigo tus residuos, pide permiso antes de fotografiar personas y compra a los emprendimientos de las comunidades.",
                ],
                [
                  "04",
                  "Consulta tus necesidades",
                  "Confirma con el operador la accesibilidad, asistencia para embarcar, condiciones para niños pequeños y política de mascotas.",
                ],
              ].map(([n, title, text]) => (
                <article key={n}>
                  <span>{n}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section className="voices-section">
            <div className="wrap">
              <div className="section-heading">
                <div>
                  <Label>EXPERIENCIAS DEL VIAJE</Label>
                  <h2>
                    El recuerdo
                    <br />
                    <em>se queda contigo.</em>
                  </h2>
                </div>
                <Out href={reviews} className="text-link">
                  Leer opiniones de visitantes
                </Out>
              </div>
              <div className="voices">
                <article>
                  <span className="quote-mark">“</span>
                  <p>
                    Destaca el carisma de su guía y lo enriquecedor de conocer
                    la historia durante el recorrido.
                  </p>
                  <strong>Yesenia P.</strong>
                  <small>29 septiembre 2025 · Google, vía Wanderlog</small>
                </article>
                <article>
                  <span className="quote-mark">“</span>
                  <p>
                    Valora los paisajes y la organización. Recomienda salir con
                    tiempo, porque la neblina puede demorar el camino a Alausí.
                  </p>
                  <strong>Gianni F.</strong>
                  <small>11 febrero 2026 · Google, vía Wanderlog</small>
                </article>
              </div>
              <p className="fine">
                Resúmenes de opiniones públicas, no citas textuales. Las
                experiencias corresponden a la fecha de cada visita.
              </p>
            </div>
          </section>
          <section className="section wrap faq-section">
            <div>
              <Label>ANTES DE SUBIR AL TREN</Label>
              <h2>
                Resolvemos
                <br />
                <em>tus dudas.</em>
              </h2>
            </div>
            <div className="faqs">
              {[
                [
                  "¿Desde dónde sale el tren?",
                  "El recorrido turístico anunciado es Alausí–Sibambe–Alausí. Debes presentarte en la estación de Alausí 30 minutos antes de la salida.",
                ],
                [
                  "¿El tren está en funcionamiento?",
                  "La ruta retomó operaciones el 6 de junio de 2026 tras reparar daños por un aluvión. La boletería consultada anuncia recorridos para el último trimestre de 2026. Confirma la operación y disponibilidad de tu fecha antes de viajar.",
                ],
                [
                  "¿La comida está incluida en el boleto?",
                  "El itinerario publicado contempla tiempo libre para cafetería y artesanías. No anuncia alimentación incluida; consulta condiciones y considera un presupuesto adicional para consumos.",
                ],
                [
                  "¿Puedo conocer el paisaje sin tomar el tren?",
                  "El mirador comunitario de Tolte–Pistishí ofrece una alternativa para observar el entorno. Tiene acceso y servicios independientes: consulta horarios, tarifas y condiciones con la comunidad.",
                ],
                [
                  "¿Dónde consigo información oficial?",
                  "Consulta la página del ferrocarril del Municipio de Alausí y la boletería enlazada desde ella. Los contactos municipales se encuentran al final de esta página.",
                ],
              ].map(([q, a]) => (
                <details key={q}>
                  <summary>
                    {q}
                    <span>+</span>
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </section>
          <section id="contacto" className="contact-section">
            <div className="wrap contact-grid">
              <div>
                <Label>EL PRÓXIMO CAPÍTULO LO VIVES TÚ</Label>
                <h2>
                  Los Andes
                  <br />
                  <em>te esperan.</em>
                </h2>
                <p>
                  Consulta los canales del Municipio de Alausí para preparar tu
                  visita al ferrocarril.
                </p>
                <Out className="button orange" href={municipal}>
                  Visitar el sitio municipal
                </Out>
              </div>
              <div className="contact-details">
                <p className="eyebrow">GAD MUNICIPAL DE ALAUSÍ</p>
                <a href="tel:+59332931081">
                  <Phone />
                  <span>
                    <small>CONTACTO MUNICIPAL</small>+593 3 2931 081
                  </span>
                  <ArrowUpRight />
                </a>
                <a href="mailto:secretaria@alausi.gob.ec">
                  <Mail />
                  <span>
                    <small>CORREO INSTITUCIONAL</small>secretaria@alausi.gob.ec
                  </span>
                  <ArrowUpRight />
                </a>
                <div>
                  <MapPin />
                  <span>
                    <small>OFICINAS MUNICIPALES</small>Av. 5 de Junio y
                    Ricaurte, Alausí
                    <br />
                    <small>Lunes a viernes · 08:00–17:00</small>
                  </span>
                </div>
                <p className="fine">
                  Este horario corresponde a las oficinas municipales. Las
                  salidas del tren se indican en “Planifica tu visita”.
                </p>
              </div>
            </div>
          </section>
        </div>
        <div
          className="site-page"
          data-page="referencias"
          hidden={activePage !== "referencias"}
        >
          <Bibliography photos={photos} />
        </div>
      </main>
      <footer className="footer wrap">
        <div className="footer-top">
          <Brand />
          <a href="#inicio" className="text-link">
            Volver al inicio <ArrowUpRight size={16} />
          </a>
        </div>
        <p>
          Proyecto educativo sobre el patrimonio ferroviario del Ecuador. La
          operación y la venta de boletos corresponden a sus responsables
          oficiales.
        </p>
        <a className="text-link footer-references" href="#referencias">
          Referencias bibliográficas y créditos <ArrowUpRight size={16} />
        </a>
        <SchoolCredits />
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Nariz del Diablo · Proyecto final 3ro
            BGU B
          </span>
          <span>HECHO PARA DESCUBRIR ECUADOR</span>
        </div>
      </footer>
      <dialog
        className="photo-dialog"
        ref={dialog}
        onCancel={close}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
        aria-label="Fotografía ampliada"
      >
        {selected !== null && (
          <>
            <button
              className="dialog-close icon-button"
              onClick={close}
              aria-label="Cerrar fotografía"
              autoFocus
            >
              <X />
            </button>
            <img src={photos[selected].src} alt={photos[selected].title} />
            <div>
              <h3>{photos[selected].title}</h3>
              <p>{photos[selected].caption}</p>
              <a href={photos[selected].url} target="_blank" rel="noreferrer">
                {photos[selected].author} · {photos[selected].license}
              </a>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
