export type RequestedLine = { id: string; quantity: number };
export type CatalogEntry = { id: string; title: string; price_mxn: number; stock: number };
export type CheckoutItem = {
  id: string;
  title: string;
  quantity: number;
  currency_id: "MXN";
  unit_price: number;
};

/** A checkout problem the buyer can act on; its message is shown to them. */
export class CheckoutError extends Error {}

/**
 * Turns the bag into payable lines using catalog prices only (never prices sent by the browser).
 * `catalog` holds just the published pieces; a piece missing from it is unavailable.
 */
export function buildCheckoutItems(
  requested: RequestedLine[],
  catalog: CatalogEntry[],
): CheckoutItem[] {
  return requested.map((line) => {
    const product = catalog.find((entry) => entry.id === line.id);
    const quantity = Math.max(1, Math.min(20, Math.floor(Number(line.quantity) || 1)));

    if (!product || Number(product.stock) < quantity) {
      throw new CheckoutError(
        "Una pieza ya no está disponible en la cantidad solicitada. Actualiza tu carrito.",
      );
    }

    const unitPrice = Number(product.price_mxn);
    if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
      throw new CheckoutError("Una pieza tiene un precio inválido. Contacta a la tienda.");
    }

    return {
      id: product.id,
      title: product.title || "Pieza artesanal",
      quantity,
      currency_id: "MXN",
      unit_price: unitPrice,
    };
  });
}

export function checkoutTotal(items: CheckoutItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity * item.unit_price, 0);
}
