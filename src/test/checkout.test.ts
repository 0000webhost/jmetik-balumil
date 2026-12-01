import { describe, expect, it } from "vitest";

import { buildCheckoutItems, checkoutTotal, CheckoutError } from "@/lib/checkout";

const catalog = [
  { id: "a", title: "Huipil", price_mxn: 1250, stock: 3 },
  { id: "b", title: "Bolsa", price_mxn: 680, stock: 30 },
  { id: "free", title: "Sin precio", price_mxn: 0, stock: 5 },
];

describe("checkout lines", () => {
  it("charges the catalog price times quantity", () => {
    const items = buildCheckoutItems(
      [
        { id: "a", quantity: 2 },
        { id: "b", quantity: 1 },
      ],
      catalog,
    );
    expect(items.map((i) => i.unit_price)).toEqual([1250, 680]);
    expect(checkoutTotal(items)).toBe(3180);
  });

  it("refuses a piece that is not published or not in the catalog", () => {
    expect(() => buildCheckoutItems([{ id: "missing", quantity: 1 }], catalog)).toThrow(
      CheckoutError,
    );
  });

  it("refuses more units than there are in stock", () => {
    expect(() => buildCheckoutItems([{ id: "a", quantity: 4 }], catalog)).toThrow(CheckoutError);
  });

  it("limits a line to 20 units and to at least 1", () => {
    const items = buildCheckoutItems(
      [
        { id: "b", quantity: 99 },
        { id: "a", quantity: 0 },
      ],
      catalog,
    );
    expect(items.map((i) => i.quantity)).toEqual([20, 1]);
  });

  it("refuses a piece without a valid price", () => {
    expect(() => buildCheckoutItems([{ id: "free", quantity: 1 }], catalog)).toThrow(CheckoutError);
  });
});
