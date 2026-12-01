import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/compra/error")({
  head: () =>
    pageHead("No se completó el pago", "El pago de tu pedido en Jmetik Balamil no se completó.", {
      noindex: true,
    }),
  component: PurchaseError,
});

function PurchaseError() {
  return (
    <main className="legal-page">
      <p className="eyebrow">JMETIK BALAMIL · PEDIDO</p>
      <h1>No se completó el pago.</h1>
      <p>Puedes volver a la tienda o contactar al equipo para recibir ayuda con tu pedido.</p>
      <Link className="under-link" to="/">
        Volver a la tienda ↗
      </Link>
    </main>
  );
}
