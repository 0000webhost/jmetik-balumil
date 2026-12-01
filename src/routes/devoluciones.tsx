import { createFileRoute } from "@tanstack/react-router";

import { ShippingContent } from "@/components/site/ShippingContent";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/devoluciones")({
  head: () =>
    pageHead(
      "Cambios y devoluciones",
      "Condiciones de cambios y devoluciones de las piezas artesanales de Jmetik Balamil.",
    ),
  component: ReturnsPage,
});

function ReturnsPage() {
  return <ShippingContent />;
}
