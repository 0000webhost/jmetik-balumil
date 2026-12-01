import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacidad")({
  head: () =>
    pageHead(
      "Aviso de privacidad",
      "Aviso de privacidad de Jmetik Balamil: qué datos recopilamos y para qué los usamos.",
    ),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main className="legal-page">
      <Link to="/">← Jmetik Balamil</Link>
      <p className="eyebrow">INFORMACIÓN LEGAL</p>
      <h1>Aviso de privacidad</h1>
      <p>
        <strong>Borrador para revisión legal antes de publicar.</strong> Este texto debe completarse
        con la razón social o nombre de la persona responsable, domicilio, correo de privacidad y
        datos de contacto oficiales de la cooperativa.
      </p>
      <h2>Datos que podemos recopilar</h2>
      <p>
        Podemos solicitar nombre, correo electrónico, teléfono, dirección de entrega, información de
        pedido y preferencias de comunicación cuando una persona realiza una compra, envía un
        formulario o se suscribe al boletín.
      </p>
      <h2>Finalidades</h2>
      <p>
        Usaremos los datos para responder consultas, procesar pedidos, coordinar entregas, atender
        garantías o devoluciones y, cuando exista consentimiento, enviar novedades.
      </p>
      <h2>Proveedores</h2>
      <p>
        El procesamiento de pagos se realiza mediante Mercado Pago. Los servicios de alojamiento,
        base de datos y correo transaccional podrán procesar información bajo sus propias
        condiciones y medidas de seguridad.
      </p>
      <h2>Derechos y contacto</h2>
      <p>
        La persona titular podrá solicitar acceso, rectificación, cancelación u oposición conforme a
        la legislación aplicable. Antes de publicar, indicar el canal oficial para ejercer estos
        derechos: [CORREO DE PRIVACIDAD].
      </p>
      <p>Última actualización: noviembre de 2026.</p>
    </main>
  );
}
