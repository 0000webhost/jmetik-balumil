import type { StoreProduct } from "@/lib/store.types";

import { money, useCart } from "./CartContext";

export default function Storefront({ products }: { products: StoreProduct[] }) {
  const { add } = useCart();
  return (
    <div className="catalog-grid">
      {products.map((p) => (
        <article className="catalog-card" key={p.id}>
          <div className="catalog-photo">
            {p.image_urls[0] ? (
              <img src={p.image_urls[0]} loading="lazy" alt={p.name || "Textil artesanal"} />
            ) : (
              <div className="no-photo">JMETIK BALAMIL</div>
            )}
          </div>
          <div className="catalog-product-info">
            <p className="product-category">{p.category || "HECHO A MANO"}</p>
            <h2>{p.name || "Pieza artesanal"}</h2>
            <p>{p.description || "Una pieza elaborada por las manos de nuestras compañeras."}</p>
            <div className="catalog-buy">
              <strong>{money(Number(p.price_mxn))}</strong>
              <small>
                {p.stock} <span>disponibles</span>
              </small>
            </div>
            <button type="button" className="button button-wine full" onClick={() => add(p)}>
              AGREGAR A MI BOLSA
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
