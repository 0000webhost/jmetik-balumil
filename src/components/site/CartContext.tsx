import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import type { StoreProduct } from "@/lib/store.types";

export type CartLine = { product: StoreProduct; quantity: number };

type CartState = {
  lines: CartLine[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (product: StoreProduct) => void;
  change: (id: string, quantity: number) => void;
  remove: (id: string) => void;
};

const CartContext = createContext<CartState | null>(null);

/** The shopping bag, shared by the header button, the collection and the bag drawer. */
export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);

  // The saved bag is read after mount so the server and first client render agree.
  useEffect(() => {
    try {
      const raw = localStorage.getItem("jb-cart");
      if (raw) setLines(JSON.parse(raw));
    } catch {
      /* ignore a damaged saved bag */
    }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) localStorage.setItem("jb-cart", JSON.stringify(lines));
  }, [lines, loaded]);

  const value = useMemo<CartState>(
    () => ({
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      total: lines.reduce((sum, line) => sum + line.product.price_mxn * line.quantity, 0),
      open,
      setOpen,
      add: (product) => {
        setLines((old) =>
          old.some((x) => x.product.id === product.id)
            ? old.map((x) =>
                x.product.id === product.id
                  ? { ...x, quantity: Math.min(x.quantity + 1, product.stock) }
                  : x,
              )
            : [...old, { product, quantity: 1 }],
        );
        setOpen(true);
      },
      change: (id, quantity) =>
        setLines((old) =>
          old.map((x) =>
            x.product.id === id
              ? { ...x, quantity: Math.max(1, Math.min(x.product.stock, quantity)) }
              : x,
          ),
        ),
      remove: (id) => setLines((old) => old.filter((x) => x.product.id !== id)),
    }),
    [lines, open],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart must be used inside CartProvider");
  return cart;
}

export const money = (n: number) =>
  new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" }).format(n);
