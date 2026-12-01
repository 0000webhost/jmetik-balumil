import { createFileRoute, Link } from "@tanstack/react-router";
import { IMG } from "@/lib/site-images";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jmetik Balamil | Tejedoras de Larráinzar" },
      {
        name: "description",
        content:
          "Conoce el trabajo y la historia de Jmetik Balamil, mujeres tejedoras de San Andrés Larráinzar, Chiapas.",
      },
      { property: "og:title", content: "Jmetik Balamil | Tejedoras de Larráinzar" },
      {
        property: "og:description",
        content:
          "Conoce el trabajo y la historia de Jmetik Balamil, mujeres tejedoras de San Andrés Larráinzar, Chiapas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <main className="home-page">
      <section className="home-masthead masthead-new">
        <div className="masthead-copy">
          <p className="kicker">TEJEDORAS DE SAN ANDRÉS LARRÁINZAR · CHIAPAS</p>
          <h1>
            Tejemos desde
            <br />
            <i>nuestra raíz.</i>
          </h1>
          <p className="masthead-intro">
            Somos Jmetik Balamil, una cooperativa de mujeres tejedoras que mantiene vivos los
            conocimientos textiles de nuestra comunidad. Cada pieza reúne identidad, dedicación y
            una historia compartida.
          </p>
          <Link className="underlined-link" to="/nosotras">
            CONOCE NUESTRA HISTORIA <b>↗</b>
          </Link>
        </div>
        <div className="masthead-art masthead-portrait">
          <img
            className="masthead-photo"
            src={IMG.portadaHuipil}
            width={1206}
            height={1593}
            fetchPriority="high"
            alt="Compañera de Jmetik Balamil portando un huipil negro bordado con motivos de colores"
          />
        </div>
      </section>
      <section className="home-intro">
        <div className="intro-content intro-home-grid">
          <h2>
            Una historia
            <br />
            que sigue <i>viva.</i>
          </h2>
          <div className="intro-copy">
            <p>
              Desde San Andrés Larráinzar, Chiapas, compartimos el trabajo de las mujeres que crean
              y preservan una tradición textil. Nuestro oficio reúne creatividad, conocimiento y
              comunidad.
            </p>
            <Link className="underlined-link" to="/nosotras">
              SOMOS JMETIK BALAMIL <b>↗</b>
            </Link>
          </div>
          <figure className="intro-photo">
            <img
              loading="lazy"
              className="intro-group-photo"
              src={IMG.tresCompanerasJardin}
              width={1206}
              height={1593}
              alt="Tres integrantes de Jmetik Balamil con prendas tradicionales"
            />
          </figure>
        </div>
      </section>
      <section className="home-huipil-feature">
        <div className="huipil-feature-image">
          <img
            loading="lazy"
            src={IMG.tejedorasTextil}
            width={1206}
            height={1593}
            alt="Dos compañeras de Jmetik Balamil con huipiles bordados"
          />
        </div>
        <div className="huipil-feature-copy">
          <p className="kicker">IDENTIDAD QUE SE LLEVA PUESTA</p>
          <h2>
            El color también
            <br />
            cuenta <i>historias.</i>
          </h2>
          <p>
            Los textiles expresan creatividad, memoria y pertenencia. Cada diseño forma parte de un
            saber que las compañeras mantienen presente a través de su trabajo.
          </p>
          <Link to="/nosotras" className="underlined-link">
            CONOCE A LAS TEJEDORAS <b>↗</b>
          </Link>
        </div>
      </section>
      <section className="home-xcaret">
        <p className="section-index">TRAYECTORIA Y RECONOCIMIENTOS</p>
        <div>
          <h2>
            Nuestro trabajo
            <br />
            <i>trasciende los límites.</i>
          </h2>
          <p>
            El trabajo de Jmetik Balamil ha llegado a distintos espacios y encuentros. Conoce la
            trayectoria de las tejedoras y los reconocimientos que han recibido.
          </p>
          <Link className="underlined-link" to="/nosotras" hash="trayectoria">
            CONOCER NUESTRA TRAYECTORIA <b>↗</b>
          </Link>
        </div>
      </section>
      <section className="home-collection">
        <div>
          <p className="kicker">HECHO A MANO, CON HISTORIA</p>
          <h2>
            Una colección
            <br />
            por <i>descubrir.</i>
          </h2>
          <p>
            Estamos preparando el catálogo de piezas de Jmetik Balamil. Muy pronto compartiremos sus
            fotografías, descripciones y precios.
          </p>
          <Link className="underlined-link" to="/coleccion">
            IR A COLECCIÓN <b>↗</b>
          </Link>
        </div>
        <div className="collection-visual">
          <img
            loading="lazy"
            src={IMG.companerasPiezasBordadas}
            width={1206}
            height={1593}
            alt="Compañeras mostrando piezas textiles bordadas"
          />
        </div>
      </section>
    </main>
  );
}
