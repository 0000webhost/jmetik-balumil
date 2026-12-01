import { createFileRoute } from "@tanstack/react-router";

import { ShippingContent } from "@/components/site/ShippingContent";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/envios")({
  head: () =>
    pageHead(
      "Envíos",
      "Envíos nacionales e internacionales de Jmetik Balamil: cobertura, costos y tiempos.",
    ),
  component: ShippingPage,
});

function ShippingPage() {
  return <ShippingContent />;
}
