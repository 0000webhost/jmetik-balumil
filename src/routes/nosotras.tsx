import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { IMG } from "@/lib/site-images";

export const Route = createFileRoute("/nosotras")({
  head: () =>
    pageHead(
      "Nosotras",
      "Jmetik Balamil es una cooperativa de mujeres tejedoras de San Andrés Larráinzar, Chiapas: su historia, su oficio y su trayectoria.",
    ),
  component: Nosotras,
});

function Nosotras() {
  return (
    <main className="inner-page">
      <section className="inner-hero story-hero">
        <p className="kicker">JMETIK BALAMIL · SAN ANDRÉS LARRÁINZAR</p>
        <h1>
          Mujeres, oficio
          <br />y <i>memoria viva.</i>
        </h1>
        <p className="inner-lead">
          Una historia colectiva que se teje con las manos, los conocimientos y la fuerza de las
          mujeres de nuestra comunidad.
        </p>
      </section>
      <section className="split-editorial">
        <div className="editorial-image story-image">
          <img
            loading="lazy"
            src={IMG.tresCompanerasJardin}
            width={1206}
            height={1593}
            alt="Tres compañeras de Jmetik Balamil en un jardín"
          />
        </div>
        <div>
          <h2>
            Somos las manos
            <br />
            que mantienen viva <i>la tradición.</i>
          </h2>
          <p>
            Jmetik Balamil es una cooperativa de mujeres tejedoras de San Andrés Larráinzar,
            Chiapas. A través del trabajo textil compartimos conocimientos, creatividad y una
            identidad que forma parte de nuestra vida comunitaria.
          </p>
          <p>
            Nuestro proyecto busca abrir espacios para que el trabajo de las tejedoras sea conocido,
            valorado y reconocido de manera justa.
          </p>
        </div>
      </section>
      <section className="craft-columns about-craft">
        <div className="craft-large-image">
          <img
            loading="lazy"
            src={IMG.detalleBolsaTextil}
            width={1206}
            height={1593}
            alt="Detalle de una pieza textil bordada en tonos rosas y negros"
          />
        </div>
        <div className="craft-copy">
          <p className="section-index">EL OFICIO</p>
          <h2>
            Tiempo, paciencia
            <br />y <i>conocimiento.</i>
          </h2>
          <p>
            El trabajo textil reúne práctica, dedicación y saberes que continúan vivos entre
            generaciones. En cada prenda y accesorio se reconoce el cuidado de las manos que lo
            elaboran.
          </p>
          <p>
            Las fotografías muestran a las compañeras y algunas de las piezas que forman parte de su
            trabajo cotidiano.
          </p>
        </div>
      </section>
      <section className="mission-band">
        <article>
          <p className="kicker">NUESTRO PROPÓSITO</p>
          <h2>
            Lo que queremos
            <br />
            <i>preservar.</i>
          </h2>
          <p>
            Crear y distribuir textiles hechos a mano que transmitan la historia, cultura y belleza
            de Chiapas y la República Mexicana. Nuestra finalidad es dar valor al trabajo de
            nuestras artesanas y artesanos, asegurar un desarrollo económico justo para sus familias
            y ofrecer piezas auténticas hechas con el corazón.
          </p>
        </article>
        <article>
          <p className="kicker">HACIA DÓNDE VAMOS</p>
          <h2>
            Lo que queremos
            <br />
            <i>construir.</i>
          </h2>
          <p>
            Convertirnos en una marca querida y reconocida dentro y fuera del país por la calidad de
            nuestros textiles chiapanecos, haciendo presencia en más lugares y mercados e inspirando
            a las nuevas generaciones a mantener vivas nuestras tradiciones artesanales.
          </p>
        </article>
      </section>
      <section className="about-gallery">
        <figure>
          <img
            loading="lazy"
            src={IMG.tejidoBolsaRoja}
            width={1206}
            height={1593}
            alt="Compañera con blusa roja y bolsa textil"
          />
        </figure>
        <figure>
          <img
            loading="lazy"
            src={IMG.tejedorasTextil}
            width={1206}
            height={1593}
            alt="Dos compañeras con huipiles tradicionales"
          />
        </figure>
        <figure>
          <img
            loading="lazy"
            src={IMG.tejedorasPiezaBordada}
            width={1206}
            height={1593}
            alt="Compañera mostrando una pieza bordada"
          />
        </figure>
      </section>
      <section className="trajectory" id="trayectoria">
        <p className="kicker">JMETIK BALAMIL · PRESENCIA Y RECONOCIMIENTOS</p>
        <h2>
          Nuestro trabajo
          <br />
          <i>trasciende los límites.</i>
        </h2>
        <p>
          El trabajo de las tejedoras ha llegado a espacios culturales, ferias y encuentros en
          distintos lugares.
        </p>
        <div
          className="trajectory-logos"
          aria-label="Instituciones, espacios y encuentros donde ha estado presente el trabajo de Jmetik Balamil"
        >
          <figure>
            <img
              loading="lazy"
              src={IMG.logoHotelXcaret}
              width={742}
              height={665}
              alt="Hotel Xcaret México"
            />
          </figure>
          <figure>
            <img
              loading="lazy"
              src={IMG.logoJardinBorda}
              width={225}
              height={225}
              alt="Jardín Borda, centro cultural"
            />
          </figure>
          <figure>
            <img
              loading="lazy"
              src={IMG.logoFeriaTlaquepaque}
              width={464}
              height={431}
              alt="Feria San Pedro Tlaquepaque 2025"
            />
          </figure>
          <figure>
            <img
              loading="lazy"
              src={IMG.logoFonart}
              width={331}
              height={256}
              alt="FONART, Fondo Nacional para el Fomento de las Artesanías"
            />
          </figure>
          <figure>
            <img
              loading="lazy"
              src={IMG.logoFeriaCaballo}
              width={554}
              height={554}
              alt="Feria Internacional del Caballo Texcoco 2026"
            />
          </figure>
          <figure>
            <img
              loading="lazy"
              src={IMG.logoEnalltUnam}
              width={447}
              height={447}
              alt="Escuela Nacional de Lenguas, Lingüística y Traducción UNAM"
            />
          </figure>
          <figure>
            <img
              loading="lazy"
              src={IMG.logoSomosMerida}
              width={544}
              height={199}
              alt="Somos Mérida"
            />
          </figure>
        </div>
      </section>
      <section className="values-line">
        <p className="section-index">LO QUE NOS UNE</p>
        <p>
          Identidad cultural <b>·</b> Respeto <b>·</b> Calidad <b>·</b> Unión y colaboración{" "}
          <b>·</b> Comercio justo <b>·</b> Honestidad y transparencia <b>·</b> Creatividad e
          innovación <b>·</b> Responsabilidad y compromiso
        </p>
      </section>
    </main>
  );
}
