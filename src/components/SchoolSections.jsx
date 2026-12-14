import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Camera,
  Compass,
  GraduationCap,
  History,
  MapPin,
  Play,
  Clock3,
} from "lucide-react";
import { useState } from "react";

export const pages = [
  { id: "inicio", label: "Inicio", title: "Inicio", icon: Compass },
  {
    id: "historia",
    label: "Historia y cultura",
    title: "Historia y esencia cultural",
    icon: History,
    text: "La obra ferroviaria, la memoria de su gente y las tradiciones de Alausí.",
  },
  {
    id: "experiencia",
    label: "Atractivos",
    title: "Atractivos y experiencia turística",
    icon: Camera,
    text: "Sigue el recorrido, descubre los miradores y explora las fotografías del destino.",
  },
  {
    id: "guia",
    label: "Guía del visitante",
    title: "Guía del visitante y ubicación",
    icon: MapPin,
    text: "Horarios, tarifas, mapa y consejos para preparar una visita responsable.",
  },
  {
    id: "referencias",
    label: "Referencias",
    title: "Referencias bibliográficas",
    icon: BookOpen,
    text: "Consulta las fuentes de información y los créditos de las fotografías.",
  },
];

export function PageHeading({ page }) {
  const item = pages.find((p) => p.id === page);
  return (
    <section className="page-heading wrap" id={page} tabIndex={-1}>
      <p className="eyebrow">
        <span />
        {String(pages.indexOf(item) + 1).padStart(2, "0")} / NARIZ DEL DIABLO
      </p>
      <h2>{item.title}</h2>
      <p>{item.text}</p>
    </section>
  );
}

export function Introduction() {
  return (
    <section
      className="section wrap introduction"
      aria-labelledby="intro-title"
    >
      <div className="intro-copy">
        <div>
          <p className="eyebrow">
            <span />
            UN TESORO DEL ECUADOR
          </p>
          <h2 id="intro-title">
            Rieles que conectan
            <br />
            <em>paisajes y memoria.</em>
          </h2>
        </div>
        <div>
          <p>
            La <strong>Nariz del Diablo</strong> reúne una obra de ingeniería
            singular, el paisaje de los Andes y la memoria del ferrocarril que
            conectó la Costa con la Sierra. Su zigzag permite comprender cómo se
            abrió paso la vía entre las montañas.
          </p>
          <p>
            La visita también acerca a la cultura de{" "}
            <strong>Alausí, Tolte, Nizag y Sibambe</strong>: artesanías, sabores
            y encuentros con sus habitantes. Conocer este patrimonio y apoyar a
            sus comunidades ayuda a valorar la diversidad cultural del Ecuador.
          </p>
          <div className="intro-citations">
            <a className="citation" href="#ref-guia-destino">
              Ministerio de Turismo (s. f.)
            </a>
            <a className="citation" href="#ref-boletos">
              GADM de Alausí, vía Ticket Éxito (s. f.-b)
            </a>
          </div>
        </div>
      </div>
      <nav
        className="quick-navigation"
        aria-label="Explora las secciones del proyecto"
      >
        {pages.slice(1).map(({ id, icon: Icon, title, text }, i) => (
          <a href={"#" + id} key={id}>
            <div>
              <Icon size={23} />
              <span>0{i + 2}</span>
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
            <span className="quick-nav-action">
              Explorar <ArrowUpRight size={17} />
            </span>
          </a>
        ))}
      </nav>
    </section>
  );
}

export function CulturalContent() {
  return (
    <>
      <section
        className="cultural-timeline section"
        aria-labelledby="timeline-title"
      >
        <div className="wrap">
          <p className="eyebrow">
            <span />
            MEMORIA SOBRE RIELES
          </p>
          <h2 id="timeline-title">
            Una historia que
            <br />
            <em>sigue su camino.</em>
          </h2>
          <ol className="history-timeline">
            <li>
              <time>1901</time>
              <h3>El desafío de la roca</h3>
              <p>
                La guía turística de Alausí sitúa la construcción del tramo de
                la Nariz del Diablo a comienzos del siglo XX.
              </p>
              <a className="citation" href="#ref-guia-destino">
                Ministerio de Turismo (s. f.)
              </a>
            </li>
            <li>
              <time dateTime="2004-06-25">2004</time>
              <h3>Una ciudad patrimonial</h3>
              <p>
                Alausí fue declarada Patrimonio Cultural del Ecuador el 25 de
                junio. Sus calles, casas y estación forman parte de su
                identidad.
              </p>
              <a className="citation" href="#ref-inpc">
                Instituto Nacional de Patrimonio Cultural (s. f.)
              </a>
            </li>
            <li>
              <time dateTime="2026-06-06">2026</time>
              <h3>La ruta vuelve a circular</h3>
              <p>
                El 6 de junio se reinició la operación Alausí–Sibambe tras
                reparar los daños ocasionados por el aluvión de febrero.
              </p>
              <a className="citation" href="#ref-reapertura">
                Ministerio de Infraestructura y Transporte (2026)
              </a>
            </li>
          </ol>
        </div>
      </section>
      <section className="section wrap" aria-labelledby="culture-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span />
              LA ESENCIA ESTÁ EN SU GENTE
            </p>
            <h2 id="culture-title">
              Tradiciones que
              <br />
              <em>dan vida al viaje.</em>
            </h2>
          </div>
          <p>
            Sabores, saberes y relatos que merecen
            <br />
            conocerse con respeto.
          </p>
        </div>
        <div className="culture-grid">
          <article>
            <span className="culture-number">01 / SABORES</span>
            <h3>La mesa alauseña</h3>
            <p>
              La gastronomía de Alausí incluye{" "}
              <strong>hornado, llapingachos y cuy con papas</strong>. El maíz,
              la papa y el queso forman parte de sus preparaciones
              tradicionales.
            </p>
            <a className="citation" href="#ref-guia-destino">
              Ministerio de Turismo (s. f.)
            </a>
          </article>
          <article>
            <span className="culture-number">02 / SABERES</span>
            <h3>Artesanía y encuentro</h3>
            <p>
              En Nizag destacan las{" "}
              <strong>shigras tejidas con fibra de cabuya</strong>. En Sibambe,
              el itinerario contempla danzas y puestos de artesanías de las
              comunidades locales.
            </p>
            <a className="citation" href="#ref-guia-destino">
              Ministerio de Turismo (s. f.)
            </a>
            <a className="citation" href="#ref-boletos">
              GADM de Alausí, vía Ticket Éxito (s. f.-b)
            </a>
          </article>
          <article>
            <span className="culture-number">03 / TRADICIÓN ORAL</span>
            <h3>Las voladoras de Alausí</h3>
            <p>
              Una leyenda local cuenta que las voladoras podían desplazarse a
              otras ciudades con una escoba mágica. Es un{" "}
              <strong>relato de tradición oral</strong> recogido por el INPC,
              parte del imaginario de Alausí.
            </p>
            <a className="citation" href="#ref-inpc">
              Instituto Nacional de Patrimonio Cultural (s. f.)
            </a>
          </article>
        </div>
        <aside className="heritage-note">
          <History size={26} />
          <div>
            <h3>Recordar a quienes construyeron el camino</h3>
            <p>
              El historiador Eleodoro Portocarrero destaca la participación de
              trabajadores jamaiquinos contratados para el ferrocarril.
              Reconocer su aporte permite contar esta obra desde la experiencia
              de sus constructores.
            </p>
            <a className="citation" href="#ref-jamaiquinos">
              Redacción, El Universo (2018)
            </a>
          </div>
        </aside>
      </section>
    </>
  );
}

export function PhotoCarousel({ photos, onExpand }) {
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  const move = (delta) =>
    setIndex((i) => (i + delta + photos.length) % photos.length);
  return (
    <div
      className="photo-carousel"
      role="region"
      aria-roledescription="carrusel"
      aria-label="Fotografías de la Nariz del Diablo"
    >
      <div className="carousel-main">
        <button
          className="carousel-expand"
          onClick={(e) => onExpand(index, e.currentTarget)}
          aria-label={"Ampliar: " + photo.title}
        >
          <img src={photo.src} alt={photo.title} loading="lazy" />
          <span>
            Ver fotografía completa <ArrowUpRight size={18} />
          </span>
        </button>
        <div className="carousel-caption" aria-live="polite" aria-atomic="true">
          <span className="eyebrow">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(photos.length).padStart(2, "0")}
          </span>
          <h3>{photo.title}</h3>
          <p>{photo.caption}</p>
          <p className="fine">
            {photo.author} · {photo.license}
          </p>
        </div>
      </div>
      <div className="carousel-controls">
        <button
          className="carousel-arrow"
          onClick={() => move(-1)}
          aria-label="Fotografía anterior"
        >
          <ArrowLeft size={19} />
        </button>
        <div className="carousel-dots">
          {photos.map((p, i) => (
            <button
              key={p.src}
              aria-label={"Ver fotografía " + (i + 1) + ": " + p.title}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              <span />
            </button>
          ))}
        </div>
        <button
          className="carousel-arrow"
          onClick={() => move(1)}
          aria-label="Fotografía siguiente"
        >
          <ArrowRight size={19} />
        </button>
      </div>
    </div>
  );
}

const references = [
  {
    id: "mirador",
    author: "Dirección de Gestión de Turismo del GADM Riobamba",
    date: "s. f.-a",
    title: "Mirador de la Nariz del Diablo",
    site: "Riobamba ¡Lo mejor!",
    url: "https://riobamba.com.ec/es-ec/chimborazo/alausi/miradores/mirador-nariz-diablo-azuna2ds9",
  },
  {
    id: "riobamba",
    author: "Dirección de Gestión de Turismo del GADM Riobamba",
    date: "s. f.-b",
    title: "Tren de la Nariz del Diablo",
    site: "Riobamba ¡Lo mejor!",
    url: "https://riobamba.com.ec/es-ec/chimborazo/alausi/paseos-tren/tren-nariz-diablo-ac09b4cf1",
  },
  {
    id: "pdot",
    author: "Gobierno Autónomo Descentralizado Municipal del Cantón Alausí",
    date: "s. f.-a",
    title: "Plan de Desarrollo y Ordenamiento Territorial del cantón Alausí",
    type: "Plan territorial",
    url: "https://www.alausi.gob.ec/index.php/gad-municipal/regulaciones-y-procedimientos/ordenanzas-municipales/8970-ordenanza-pdot-alaus%C3%AD/file.html",
  },
  {
    id: "boletos",
    author: "Gobierno Autónomo Descentralizado Municipal del Cantón Alausí",
    date: "s. f.-b",
    title: "Tren Nariz del Diablo",
    site: "Ticket Éxito",
    retrieve: true,
    url: "https://ticketexito.com/events/trenalausi",
  },
  {
    id: "mapa",
    author: "Google",
    date: "s. f.",
    title: "Estación del Tren de Alausí, Ecuador",
    type: "Mapa",
    site: "Google Maps",
    retrieve: true,
    url: "https://maps.app.goo.gl/o1dssFtcJtdb6P2r8",
  },
  {
    id: "inpc",
    author: "Instituto Nacional de Patrimonio Cultural",
    date: "s. f.",
    title: "Alausi",
    url: "https://www.patrimoniocultural.gob.ec/alausi/",
  },
  {
    id: "reapertura",
    author: "Ministerio de Infraestructura y Transporte",
    date: "2026, 6 de junio",
    title:
      "La ruta ferroviaria Nariz del Diablo retoma operaciones y reimpulsa el turismo en Chimborazo",
    url: "https://www.mit.gob.ec/la-ruta-ferroviaria-nariz-del-diablo-retoma-operaciones-y-reimpulsa-el-turismo-en-chimborazo/",
  },
  {
    id: "guia-destino",
    author: "Ministerio de Turismo",
    date: "s. f.",
    title: "Alausí: Guía de destino",
    type: "Guía turística",
    site: "Viaja Ecuador",
    url: "https://www.viajaecuador.com.ec/wp-content/uploads/2021/04/Guia-PM-ALAUSI.pdf",
  },
  {
    id: "jamaiquinos",
    author: "Redacción",
    date: "2018, 29 de enero",
    title: "Eleodoro Portocarrero, el historiador de jamaiquinos",
    site: "El Universo",
    news: true,
    url: "https://www.eluniverso.com/noticias/2018/01/29/nota/6590440/eleodoro-portocarrero-historiador-jamaiquinos/",
  },
  {
    id: "transporte",
    author: "Si Alausi",
    date: "s. f.",
    title: "Location and accessibility",
    retrieve: true,
    url: "https://www.sialausi.com/location-and-accessibility/",
  },
  {
    id: "municipio",
    author: "Sislema, J.",
    date: "2025, 3 de junio",
    title: "Nariz del Diablo Alausi",
    site: "Gobierno Municipal de Alausí",
    url: "https://www.alausi.gob.ec/index.php/ferrocarril.html",
  },
  {
    id: "video",
    author: "SUCU",
    date: "2026, 8 de febrero",
    title:
      "Subí al “TREN MÁS DIFÍCIL del MUNDO”: Alausí-Sibambe. El ZIGZAG en la “Nariz del diablo”",
    type: "Video",
    site: "YouTube",
    url: "https://www.youtube.com/watch?v=wwplpqDfvP4",
  },
  {
    id: "opiniones",
    author: "Wanderlog",
    date: "s. f.",
    title: "Nariz del Diablo",
    type: "Reseñas de visitantes",
    retrieve: true,
    url: "https://wanderlog.com/es/place/details/466787/nariz-del-diablo",
  },
];

export function Bibliography({ photos }) {
  const imageRefs = [
    {
      photo: photos[2],
      author: "Bbb-Commons",
      date: "2012, octubre",
      title: "EC Nariz del Diablo Rio Chanchán 2012",
    },
    {
      photo: photos[0],
      author: "Cultrevolutionertraveler",
      date: "2016, 24 de abril",
      title: "Zig-zag nariz del diablo",
    },
    {
      photo: photos[1],
      author: "Gagnon, B.",
      date: "2014, 30 de noviembre",
      title: "Train station of Alausí 01",
    },
    {
      photo: {
        src: "/images/tren-2018.webp",
        url: "https://commons.wikimedia.org/wiki/File:Alaus%C3%AD_-_Tren_Nariz_del_Diablo.jpg",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      },
      author: "Lorenzoni Macchi, E. A.",
      date: "2018, 17 de enero",
      title: "Alausí - Tren Nariz del Diablo",
    },
  ];
  return (
    <section
      className="section wrap bibliography"
      id="referencias"
      aria-labelledby="references-title"
    >
      <p className="eyebrow">
        <span />
        05 / FUENTES Y CRÉDITOS
      </p>
      <h2 id="references-title">Referencias bibliográficas</h2>
      <p className="reference-intro">
        Fuentes del proyecto organizadas conforme a APA 7.ª edición. Las fechas
        corresponden a las publicaciones; “s. f.” indica que no se identifica
        una fecha de publicación.
      </p>
      <div className="reference-note">
        <BookOpen size={22} />
        <p>
          Para horarios y tarifas se prioriza la boletería enlazada por el
          Municipio y el anuncio ministerial de reapertura. La página inicial de
          Riobamba se conserva como referencia del destino; algunos de sus datos
          operativos difieren de esas fuentes.
        </p>
      </div>
      <h3>Fuentes de información</h3>
      <ol className="apa-list">
        {references.map((r) => (
          <li id={"ref-" + r.id} key={r.id}>
            <span>
              {r.author}. ({r.date}).{" "}
            </span>
            {r.news ? (
              <span>
                {r.title}. <em>{r.site}</em>.{" "}
              </span>
            ) : (
              <span>
                <em>{r.title}</em>
                {r.type ? " [" + r.type + "]" : ""}.{" "}
                {r.site ? r.site + ". " : ""}
              </span>
            )}
            {r.retrieve ? "Recuperado el 14 de diciembre de 2026, de " : ""}
            <a href={r.url} target="_blank" rel="noopener noreferrer">
              {r.url}
            </a>
          </li>
        ))}
      </ol>
      <h3 id="creditos-imagenes">Créditos de las imágenes</h3>
      <p className="reference-intro">
        Fotografías de archivo, anteriores a la operación actual. Las versiones
        de la web se comprimieron a WebP y se recortan según el espacio de
        presentación, manteniendo sus licencias originales.
      </p>
      <ol className="apa-list image-references">
        {imageRefs.map(({ photo, author, date, title }) => (
          <li key={photo.src}>
            <p>
              {author}. ({date}). <em>{title}</em> [Fotografía]. Wikimedia
              Commons.{" "}
              <a href={photo.url} target="_blank" rel="noopener noreferrer">
                {photo.url}
              </a>
            </p>
            <a
              className="license-link"
              href={photo.licenseUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Licencia {photo.license} <ArrowUpRight size={14} />
            </a>
          </li>
        ))}
      </ol>
      <aside className="reference-note video-reference-note">
        <Play size={22} />
        <p>
          El video incrustado pertenece al canal <strong>SUCU</strong> y se
          reproduce desde YouTube. Su autoría, fecha y enlace figuran en la
          referencia anterior. Las fotografías conservan los créditos y
          licencias indicados.
        </p>
      </aside>
    </section>
  );
}

export function TravelVideo({ poster }) {
  const [playing, setPlaying] = useState(false);
  return (
    <section
      className="section wrap travel-video"
      id="video"
      aria-labelledby="video-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <span />
            UNA EXPERIENCIA A BORDO
          </p>
          <h2 id="video-title">
            Vive el recorrido
            <br />
            <em>sobre rieles.</em>
          </h2>
        </div>
        <p>
          Una mirada de viajero a la ruta Alausí–Sibambe
          <br />y al zigzag de la Nariz del Diablo.
        </p>
      </div>
      <div className="video-card">
        <div className="video-frame">
          {playing ? (
            <iframe
              src="https://www.youtube-nocookie.com/embed/wwplpqDfvP4?autoplay=1&rel=0&playsinline=1"
              title="Recorrido en tren Alausí–Sibambe: Nariz del Diablo, por SUCU"
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button
              className="video-poster"
              onClick={() => setPlaying(true)}
              aria-label="Reproducir el recorrido de la Nariz del Diablo por SUCU"
            >
              <img
                src={poster}
                alt="Tren de la Nariz del Diablo entre montañas, fotografía de archivo de 2018 usada como portada del video"
                loading="lazy"
              />
              <span className="video-poster-shade" />
              <span className="video-play">
                <span className="video-play-icon">
                  <Play size={28} fill="currentColor" />
                </span>
                <span>
                  VER EL RECORRIDO<small>SUCU · 24 min 23 s</small>
                </span>
              </span>
            </button>
          )}
        </div>
        <div className="video-caption">
          <div>
            <p className="eyebrow">VIDEO DE VIAJE · CANAL SUCU</p>
            <h3>Alausí–Sibambe y el gran zigzag</h3>
            <p>
              Publicado el 8 de febrero de 2026 ·{" "}
              <span>
                <Clock3 size={13} /> 24 min 23 s
              </span>
            </p>
            <p className="fine video-photo-credit">
              Portada: fotografía de archivo (2018), Emanuel Agustin Lorenzoni
              Macchi. <a href="#creditos-imagenes">Créditos y licencia</a>.
            </p>
          </div>
          <a
            className="text-link"
            href="https://www.youtube.com/watch?v=wwplpqDfvP4"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver en YouTube <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
      <div className="video-after">
        <a className="citation" href="#ref-video">
          Consultar la referencia y autoría del video
        </a>
        <a className="text-link" href="#guia">
          Prepara tu visita <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}

export function SchoolCredits() {
  return (
    <section className="school-credits" aria-labelledby="school-title">
      <div className="school-heading">
        <GraduationCap size={31} />
        <div>
          <p className="eyebrow">
            PROYECTO FINAL · PATRIMONIO Y TURISMO DEL ECUADOR
          </p>
          <h2 id="school-title">Unidad Educativa Esperanza Eterna</h2>
          <p className="school-meta">
            <span>
              Curso: <strong>3ro BGU</strong>
            </span>
            <span>
              Paralelo: <strong>A</strong>
            </span>
            <span>
              Año lectivo: <strong>2026–2027</strong>
            </span>
          </p>
        </div>
      </div>
      <div className="school-authors">
        <p>Autores del proyecto final</p>
        <ul>
          {[
            "Hannah Carrillo",
            "Romina Loaiza",
            "Anita Luzuriaga",
            "Karis Alvarado",
            "Alexis Espín",
          ].map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
