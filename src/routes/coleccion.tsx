import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";

import Storefront from "@/components/site/Storefront";
import { pageHead } from "@/lib/seo";
import { IMG } from "@/lib/site-images";
import { getProducts } from "@/lib/store.functions";

const productsQuery = queryOptions({ queryKey: ["products"], queryFn: () => getProducts() });

export const Route = createFileRoute("/coleccion")({
  head: () =>
    pageHead(
      "Colección",
      "Explora las piezas textiles hechas a mano por las mujeres tejedoras de San Andrés Larráinzar, Chiapas.",
    ),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery),
  component: Coleccion,
  errorComponent: ColeccionError,
  notFoundComponent: () => (
    <main className="legal-page">
      <h1>Página no encontrada</h1>
      <Link to="/">Volver al inicio ↗</Link>
    </main>
  ),
});

function ColeccionError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <main className="legal-page">
      <h1>No fue posible cargar el catálogo.</h1>
      <button
        type="button"
        onClick={() => {
          router.invalidate();
          reset();
        }}
      >
        Intentar de nuevo
      </button>
    </main>
  );
}

function Coleccion() {
  const { data: products } = useSuspenseQuery(productsQuery);
  return (
    <main className="inner-page">
      <section className="inner-hero collection-hero">
        <p className="kicker">JMETIK BALAMIL · PIEZAS CON IDENTIDAD</p>
        <h1>
          Hecho con tiempo.
          <br />
          <i>Hecho para perdurar.</i>
        </h1>
        <p className="inner-lead">
          Cada pieza cuenta una parte de nuestra historia. Explora las creaciones de las mujeres
          tejedoras de San Andrés Larráinzar.
        </p>
      </section>
      <section className="catalog-area">
        <div className="catalog-heading">
          <p className="section-index">LA COLECCIÓN</p>
          {products.length ? (
            <p>
              {products.length} <span>piezas disponibles</span>
            </p>
          ) : (
            <p>Catálogo en preparación</p>
          )}
        </div>
        {products.length ? (
          <Storefront products={products} />
        ) : (
          <div className="catalog-soon">
            <figure className="catalog-soon-photo">
              <img
                src={IMG.tejedorasPiezaBordada}
                width={1206}
                height={1550}
                loading="lazy"
                alt="Compañera de Jmetik Balamil mostrando una pieza bordada"
              />
            </figure>
            <div className="catalog-soon-copy">
              <span>CATÁLOGO EN PREPARACIÓN</span>
              <h2>
                Pronto podrás conocer
                <br />
                nuestras <i>piezas.</i>
              </h2>
              <p>
                Estamos organizando las fotografías, descripciones y precios para presentar cada
                creación con la información correcta.
              </p>
              <a
                href="https://wa.me/529671632309"
                target="_blank"
                rel="noreferrer"
                className="underlined-link"
              >
                CONSULTAR POR WHATSAPP <b>↗</b>
              </a>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
