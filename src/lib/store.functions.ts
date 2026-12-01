import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { buildCheckoutItems, checkoutTotal, CheckoutError } from "./checkout";
import {
  createMercadoPagoPreference,
  esText,
  fetchPublicProducts,
  publicSupabase,
  requestOrigin,
  sendStoreNotification,
} from "./store.server";

const EMAIL = /^\S+@\S+\.\S+$/;
const text = (max: number) => z.string().max(max).catch("");

type Result<T = object> = ({ ok: true } & T) | { ok: false; error: string };

export const getProducts = createServerFn({ method: "GET" }).handler(async () =>
  fetchPublicProducts(),
);

export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z.object({ name: text(300), email: text(320), message: text(20000) }).parse(d),
  )
  .handler(async ({ data }): Promise<Result> => {
    const name = data.name.trim();
    const email = data.email.trim().toLowerCase();
    const message = data.message.trim();
    if (!name || !EMAIL.test(email) || message.length < 5 || message.length > 5000) {
      return { ok: false, error: "Datos inválidos." };
    }
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin
        .from("contact_messages")
        .insert({ name, email, message, status: "new" });
      if (error) throw error;
      await sendStoreNotification({
        replyTo: email,
        subject: `Nuevo mensaje web de ${name}`,
        text: `Nombre: ${name}\nCorreo: ${email}\n\n${message}`,
      });
      return { ok: true };
    } catch (e) {
      console.error("contact", e);
      return { ok: false, error: "No fue posible procesar el mensaje." };
    }
  });

// The source project exposed this without a form on the site; kept for when one is added.
export const subscribeNewsletter = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ email: text(320), language: text(10) }).parse(d))
  .handler(async ({ data }): Promise<Result> => {
    const email = data.email.trim().toLowerCase();
    if (!EMAIL.test(email)) return { ok: false, error: "Correo inválido." };
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin.from("newsletter_subscribers").upsert(
        {
          email,
          language: data.language || "es",
          consent_at: new Date().toISOString(),
          active: true,
        },
        { onConflict: "email" },
      );
      if (error) throw error;
      await sendStoreNotification({
        subject: "Nueva suscripción a Jmetik Balamil",
        text: `Nueva suscripción: ${email}`,
      });
      return { ok: true };
    } catch (e) {
      console.error("newsletter", e);
      return { ok: false, error: "No fue posible registrar la suscripción." };
    }
  });

const customerSchema = z.object({
  name: text(300),
  email: text(320),
  phone: text(60),
  address: text(500),
  city: text(200),
  postal_code: text(40),
  country: text(120),
});

export const createCheckout = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z
      .object({
        items: z
          .array(z.object({ id: z.string().max(100), quantity: z.number() }))
          .max(100)
          .catch([]),
        customer: customerSchema,
        origin: text(300),
      })
      .parse(d),
  )
  .handler(async ({ data }): Promise<Result<{ init_point: string }>> => {
    try {
      const token = process.env["MERCADOPAGO_ACCESS_TOKEN"];
      if (!token) {
        return {
          ok: false,
          error: "El pago todavía no está configurado. Agrega las credenciales de Mercado Pago.",
        };
      }
      // Return and notification links point at the site the buyer is on.
      const siteUrl = requestOrigin();

      const customerName = data.customer.name.trim();
      const customerEmail = data.customer.email.trim().toLowerCase();
      const customerPhone = data.customer.phone.trim();
      const address = data.customer.address.trim();
      const country = data.customer.country.trim();
      const city = data.customer.city.trim();
      const postalCode = data.customer.postal_code.trim();

      if (!customerName || !EMAIL.test(customerEmail) || !customerPhone || !address || !country) {
        return { ok: false, error: "Completa tus datos de contacto y envío." };
      }
      if (data.items.length === 0 || data.items.length > 30) {
        return { ok: false, error: "Carrito inválido." };
      }

      // Only published pieces are readable here, so anything else counts as unavailable.
      const { data: catalog, error: catalogError } = await publicSupabase()
        .from("products")
        .select("id,name,price_mxn,stock")
        .in(
          "id",
          data.items.map((line) => line.id),
        );
      if (catalogError) throw catalogError;

      const items = buildCheckoutItems(
        data.items,
        (catalog ?? []).map((row) => ({
          id: row.id,
          title: esText(row.name),
          price_mxn: Number(row.price_mxn),
          stock: row.stock,
        })),
      );
      const totalMxn = checkoutTotal(items);

      const preference = await createMercadoPagoPreference(token, {
        items: items.map(({ id: _id, ...item }) => item),
        payer: { name: customerName, email: customerEmail, phone: { number: customerPhone } },
        metadata: {
          customer_name: customerName,
          customer_email: customerEmail,
          customer_phone: customerPhone,
          shipping_address: address,
          shipping_city: city,
          shipping_postal_code: postalCode,
          shipping_country: country,
        },
        back_urls: {
          success: `${siteUrl}/compra/confirmada`,
          failure: `${siteUrl}/compra/error`,
          pending: `${siteUrl}/compra/pendiente`,
        },
        auto_return: "approved",
        notification_url: `${siteUrl}/api/public/webhook/mercadopago`,
        statement_descriptor: "JMETIK BALAMIL",
      });

      if (preference.id) {
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { error: orderError } = await supabaseAdmin.from("orders").insert({
          provider: "mercadopago",
          provider_preference_id: preference.id,
          status: "pending",
          customer_name: customerName,
          customer_email: customerEmail,
          customer_phone: customerPhone,
          shipping_address: { address, city, postal_code: postalCode, country },
          shipping_country: country,
          currency: "MXN",
          items,
          total_mxn: totalMxn,
        });
        if (orderError) console.error("No se pudo guardar la orden:", orderError.message);
      }

      if (!preference.init_point) {
        return { ok: false, error: "Mercado Pago no devolvió el enlace de pago." };
      }
      return { ok: true, init_point: preference.init_point };
    } catch (error) {
      console.error("checkout:", error);
      return {
        ok: false,
        error: error instanceof CheckoutError ? error.message : "No fue posible iniciar el pago.",
      };
    }
  });
