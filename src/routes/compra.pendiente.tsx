import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/compra/pendiente")({
  head: () =>
    pageHead("Tu pago está pendiente", "El pago de tu pedido en Jmetik Balamil está pendiente.", {
      noindex: true,
    }),
  component: PurchasePending,
});

function PurchasePending() {
  return (
    <main className="legal-page">
      <p className="eyebrow">JMETIK BALAMIL · PEDIDO</p>
      <h1>Tu pago está pendiente.</h1>
      <p>
        El pedido no se considerará confirmado hasta verificar el estado del pago con Mercado Pago.
      </p>
      <Link className="under-link" to="/">
        Volver al inicio ↗
      </Link>
    </main>
  );
}
