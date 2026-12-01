import { useEffect, useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";

import { createCheckout } from "@/lib/store.functions";

import { money, useCart } from "./CartContext";

export default function CartPanel() {
  const { lines, count, total, open, setOpen, change, remove } = useCart();
  const [redirecting, setRedirecting] = useState(false);
  const [message, setMessage] = useState("");
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postal_code: "",
    country: "México",
  });
  const pay = useMutation({ mutationFn: useServerFn(createCheckout) });
  const busy = pay.isPending || redirecting;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  async function checkout(e: FormEvent) {
    e.preventDefault();
    setMessage("Conectando con Mercado Pago…");
    try {
      const result = await pay.mutateAsync({
        data: {
          items: lines.map((x) => ({ id: x.product.id, quantity: x.quantity })),
          customer,
          origin: window.location.origin,
        },
      });
      if (!result.ok) throw new Error(result.error || "No fue posible iniciar el pago.");
      setRedirecting(true);
      window.location.href = result.init_point;
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Ocurrió un error.");
    }
  }

  if (!open) return null;

  const input = (
    label: string,
    key: keyof typeof customer,
    props: { type?: string; required?: boolean; autoComplete?: string } = {},
  ) => (
    <label>
      {label}
      <input
        {...props}
        value={customer[key]}
        onChange={(e) => setCustomer({ ...customer, [key]: e.target.value })}
      />
    </label>
  );

  return (
    <div
      className="cart-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <aside className="cart-panel" role="dialog" aria-modal="true" aria-label="Bolsa de compra">
        <div className="cart-head">
          <div>
            <p className="eyebrow">JMETIK BALAMIL</p>
            <h2>Tu bolsa</h2>
          </div>
          <button type="button" onClick={() => setOpen(false)} aria-label="Cerrar">
            ×
          </button>
        </div>
        {lines.length === 0 ? (
          <div className="cart-empty">
            <p>Tu bolsa está vacía.</p>
            <span>Descubre las piezas de nuestra colección.</span>
            <Link to="/coleccion" className="underlined-link" onClick={() => setOpen(false)}>
              VER LA COLECCIÓN <b>↗</b>
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-lines">
              {lines.map((x) => (
                <div className="cart-line" key={x.product.id}>
                  <div className="cart-thumb">
                    {x.product.image_urls[0] && <img src={x.product.image_urls[0]} alt="" />}
                  </div>
                  <div className="cart-line-main">
                    <strong>{x.product.name || "Pieza artesanal"}</strong>
                    <span>{money(Number(x.product.price_mxn))}</span>
                    <div className="qty-control">
                      <button
                        type="button"
                        aria-label="Quitar una unidad"
                        onClick={() => change(x.product.id, x.quantity - 1)}
                      >
                        −
                      </button>
                      <span>{x.quantity}</span>
                      <button
                        type="button"
                        aria-label="Agregar una unidad"
                        onClick={() => change(x.product.id, x.quantity + 1)}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        className="remove-line"
                        onClick={() => remove(x.product.id)}
                      >
                        Quitar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-total">
              <span>
                Subtotal <small>({count})</small>
              </span>
              <strong>{money(total)}</strong>
            </div>
            <p className="shipping-note">
              El costo y la disponibilidad del envío se confirmarán según tu destino.
            </p>
            <form className="checkout-form" onSubmit={checkout}>
              <h3>Datos para tu compra</h3>
              {input("Nombre completo", "name", { required: true, autoComplete: "name" })}
              {input("Correo electrónico", "email", {
                required: true,
                type: "email",
                autoComplete: "email",
              })}
              {input("Teléfono", "phone", { required: true, type: "tel", autoComplete: "tel" })}
              {input("Dirección", "address", { required: true, autoComplete: "street-address" })}
              <div className="checkout-two">
                {input("Ciudad", "city", { autoComplete: "address-level2" })}
                {input("Código postal", "postal_code", { autoComplete: "postal-code" })}
              </div>
              {input("País", "country", { required: true, autoComplete: "country-name" })}
              <button className="button button-wine full" disabled={busy}>
                {busy ? "CONECTANDO…" : "CONTINUAR A MERCADO PAGO ↗"}
              </button>
              {message && (
                <p className="cart-message" role="status">
                  {message}
                </p>
              )}
            </form>
          </>
        )}
      </aside>
    </div>
  );
}
