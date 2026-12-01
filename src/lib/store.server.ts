import { createClient } from "@supabase/supabase-js";
import { getRequest } from "@tanstack/react-start/server";

import type { Database, Json } from "@/integrations/supabase/types";

import type { StoreProduct } from "./store.types";

/** Reads the Spanish text of a `{ es: "..." }` column. */
export function esText(value: Json | null): string {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    const es = value["es"];
    return typeof es === "string" ? es : "";
  }
  return "";
}

/** Publishable-key client for public reads; row-level security decides what is visible. */
export function publicSupabase() {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Backend not configured");
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      // Opaque sb_ keys are not JWTs: send only apikey, not the default Authorization bearer.
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

export async function fetchPublicProducts(): Promise<StoreProduct[]> {
  const { data, error } = await publicSupabase()
    .from("products")
    .select("id,slug,name,description,category,price_mxn,image_urls,stock")
    .eq("active", true)
    .gt("stock", 0)
    .order("created_at", { ascending: false });
  if (error || !data) {
    if (error) console.error("products read:", error.message);
    return [];
  }
  return data.map((row) => ({
    id: row.id,
    slug: row.slug,
    name: esText(row.name),
    description: esText(row.description),
    category: row.category,
    price_mxn: Number(row.price_mxn),
    image_urls: row.image_urls,
    stock: row.stock,
  }));
}

/**
 * Notifies the store's inbox through Resend. Does nothing until RESEND_API_KEY,
 * CONTACT_TO_EMAIL and EMAIL_FROM are all set, as in the source project.
 */
export async function sendStoreNotification(mail: {
  subject: string;
  text: string;
  replyTo?: string;
}) {
  const key = process.env["RESEND_API_KEY"];
  const to = process.env["CONTACT_TO_EMAIL"];
  const from = process.env["EMAIL_FROM"];
  if (!key || !to || !from) return;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to,
      subject: mail.subject,
      text: mail.text,
      ...(mail.replyTo ? { reply_to: mail.replyTo } : {}),
    }),
  });
  if (!response.ok) throw new Error(`Resend responded ${response.status}`);
}

/** Creates a Mercado Pago Checkout Pro preference and returns its id and payment link. */
export async function createMercadoPagoPreference(accessToken: string, body: unknown) {
  const response = await fetch("https://api.mercadopago.com/checkout/preferences", {
    method: "POST",
    headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error(`Mercado Pago responded ${response.status}: ${await response.text()}`);
  }
  const result = (await response.json()) as { id?: string; init_point?: string };
  return { id: result.id ?? null, init_point: result.init_point ?? null };
}

/** Origin of the site the current request came from, e.g. https://example.com. */
export function requestOrigin(): string {
  const request = getRequest();
  return request.headers.get("origin") ?? new URL(request.url).origin;
}
