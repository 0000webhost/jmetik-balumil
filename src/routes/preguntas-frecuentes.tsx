import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/preguntas-frecuentes")({
  head: () =>
    pageHead(
      "Preguntas frecuentes",
      "Respuestas sobre las piezas, los envíos, los pagos y el contacto con Jmetik Balamil.",
    ),
  component: FAQPage,
});

function FAQPage() {
  return (
    <main className="legal-page">
      <Link to="/">← Jmetik Balamil</Link>
      <p className="eyebrow">ATENCIÓN</p>
      <h1>Preguntas frecuentes</h1>
      <h2>¿Dónde se elaboran las piezas?</h2>
      <p>
        Jmetik Balamil es una cooperativa de mujeres tejedoras de San Andrés Larráinzar, Chiapas,
        México.
      </p>
      <h2>¿Realizan envíos fuera de México?</h2>
      <p>
        La tienda se prepara para atender pedidos nacionales e internacionales. La disponibilidad y
        tarifa internacional deberán confirmarse según el destino.
      </p>
      <h2>¿Puedo solicitar una pieza especial?</h2>
      <p>
        Sí. Utiliza el formulario de contacto para explicar qué buscas y recibir información sobre
        disponibilidad y cotización.
      </p>
      <h2>¿En qué moneda se realiza el pago?</h2>
      <p>
        El precio base y el cobro se expresan en pesos mexicanos (MXN). Las conversiones visibles
        son orientativas.
      </p>
      <h2>¿Cómo puedo contactarles?</h2>
      <p>
        Escríbenos desde el formulario de contacto del sitio o a través de los canales oficiales que
        la cooperativa publique.
      </p>
    </main>
  );
}
