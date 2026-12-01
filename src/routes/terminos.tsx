import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terminos")({
  head: () =>
    pageHead(
      "Términos y condiciones",
      "Términos y condiciones de compra de las piezas artesanales de Jmetik Balamil.",
    ),
  component: TermsPage,
});

function TermsPage() {
  return (
    <main className="legal-page">
      <Link to="/">← Jmetik Balamil</Link>
      <p className="eyebrow">INFORMACIÓN LEGAL</p>
      <h1>Términos y condiciones</h1>
      <p>
        <strong>Borrador: completar y revisar con asesoría legal antes de habilitar ventas.</strong>
      </p>
      <h2>Productos artesanales</h2>
      <p>
        Las fotografías, dimensiones, materiales, disponibilidad y descripciones deben corresponder
        a cada pieza real. Las variaciones propias del trabajo manual deberán informarse claramente
        y no utilizarse para justificar diferencias no comunicadas.
      </p>
      <h2>Precios y pagos</h2>
      <p>
        Los precios se muestran en pesos mexicanos (MXN). Las conversiones a otras monedas son
        informativas; el cobro se procesa en MXN mediante Mercado Pago. Los impuestos y cargos
        aplicables deben mostrarse antes de confirmar la compra.
      </p>
      <h2>Pedidos y disponibilidad</h2>
      <p>
        Un pedido queda sujeto a confirmación de pago, inventario y datos de entrega. No se debe
        considerar confirmada una compra únicamente por una captura de pantalla o mensaje del
        navegador.
      </p>
      <h2>Contacto</h2>
      <p>
        Agregar razón social o titular, domicilio comercial y correo oficial: [DATOS PENDIENTES].
      </p>
    </main>
  );
}
