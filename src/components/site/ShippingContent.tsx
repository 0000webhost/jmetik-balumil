import { Link } from "@tanstack/react-router";

/** Shared by /envios and /devoluciones, which show the same page in the source project. */
export function ShippingContent() {
  return (
    <main className="legal-page">
      <Link to="/">← Jmetik Balamil</Link>
      <p className="eyebrow">COMPRAS Y ENTREGAS</p>
      <h1>Envíos y devoluciones</h1>
      <p>
        Realizamos envíos nacionales e internacionales. Antes de confirmar una compra, nuestro
        equipo validará la cobertura, el costo de envío, los tiempos estimados y cualquier requisito
        aduanal aplicable al país de destino.
      </p>
      <h2>México</h2>
      <p>
        La disponibilidad, tarifa y tiempo de entrega se confirman según el código postal y la
        paquetería disponible. El costo de envío se informa por separado antes de cerrar la
        operación.
      </p>
      <h2>Envíos internacionales</h2>
      <p>
        Las tarifas, restricciones aduaneras, impuestos de importación y tiempos dependen del país
        de destino. La compra internacional debe confirmarse después de validar el costo total de
        envío y las condiciones del destino.
      </p>
      <h2>Cambios y devoluciones</h2>
      <p>
        Por tratarse de piezas artesanales, las condiciones de cambio o devolución deben revisarse
        con el equipo antes de realizar el envío. Si recibes una pieza dañada o distinta a la
        solicitada, contáctanos y comparte fotografías para revisar tu caso.
      </p>
      <h2>Atención</h2>
      <p>
        <a href="mailto:CONTACTO.LARRAINZAR@GMAIL.COM">CONTACTO.LARRAINZAR@GMAIL.COM</a> ·{" "}
        <a href="https://wa.me/529671632309" target="_blank" rel="noreferrer">
          WhatsApp
        </a>
      </p>
    </main>
  );
}
