import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/compra/confirmada")({
  head: () =>
    pageHead("Gracias por tu compra", "Tu compra en Jmetik Balamil fue recibida.", {
      noindex: true,
    }),
  component: PurchaseSuccess,
});

function PurchaseSuccess() {
  return (
    <main className="legal-page">
      <p className="eyebrow">JMETIK BALAMIL · PEDIDO</p>
      <h1>Gracias por tu compra.</h1>
      <p>
        Mercado Pago te mostrará el estado de tu operación. La confirmación definitiva del pedido se
        realizará una vez que el servidor verifique el pago.
      </p>
      <Link className="under-link" to="/">
        Volver al inicio ↗
      </Link>
    </main>
  );
}
