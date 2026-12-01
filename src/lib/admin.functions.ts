import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

import { callerIsAdmin, claimAdminRole } from "./admin.server";
import { esText } from "./store.server";

export type AdminProduct = {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: string | null;
  price_mxn: number;
  stock: number;
  image_urls: string[];
  active: boolean;
};

type Result = { ok: true } | { ok: false; error: string };

export const claimAdminAccess = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => ({ isAdmin: await claimAdminRole(context.userId) }));

export const listAdminProducts = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<AdminProduct[]> => {
    if (!(await callerIsAdmin(context.supabase, context.userId))) throw new Error("No autorizado");
    const { data, error } = await context.supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw new Error("No se pudo cargar el catálogo.");
    return data.map((row) => ({
      id: row.id,
      slug: row.slug,
      name: esText(row.name),
      description: esText(row.description),
      category: row.category,
      price_mxn: Number(row.price_mxn),
      stock: row.stock,
      image_urls: row.image_urls,
      active: row.active,
    }));
  });

const str = (max: number) => z.string().max(max).catch("");

export const createProduct = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) =>
    z
      .object({
        name: str(300),
        description: str(5000),
        category: str(200),
        slug: str(200),
        price_mxn: z.number().catch(Number.NaN),
        stock: z.number().catch(Number.NaN),
        image_url: str(1000),
        active: z.boolean().catch(false),
      })
      .parse(d),
  )
  .handler(async ({ data, context }): Promise<Result> => {
    if (!(await callerIsAdmin(context.supabase, context.userId))) {
      return { ok: false, error: "No autorizado" };
    }
    const name = data.name.trim();
    const description = data.description.trim();
    const category = data.category.trim();
    const slug = data.slug.trim().toLowerCase();
    const imageUrl = data.image_url.trim();
    if (
      !name ||
      !description ||
      !category ||
      !slug ||
      !Number.isFinite(data.price_mxn) ||
      data.price_mxn < 0 ||
      !Number.isInteger(data.stock) ||
      data.stock < 0 ||
      !imageUrl
    ) {
      return {
        ok: false,
        error: "Completa nombre, descripción, categoría, slug, precio, inventario e imagen.",
      };
    }
    const { error } = await context.supabase.from("products").insert({
      slug,
      name: { es: name },
      description: { es: description },
      category,
      price_mxn: data.price_mxn,
      stock: data.stock,
      image_urls: [imageUrl],
      active: data.active,
    });
    if (error) {
      console.error("create product:", error.message);
      return {
        ok: false,
        error:
          error.code === "23505"
            ? "Ya existe un producto con ese identificador."
            : "No se pudo guardar.",
      };
    }
    return { ok: true };
  });

export const updateProduct = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) =>
    z
      .object({
        id: z.string().uuid(),
        active: z.boolean().optional(),
        name: z.string().max(300).optional(),
        description: z.string().max(5000).optional(),
        category: z.string().max(200).optional(),
        price_mxn: z.number().optional(),
        stock: z.number().optional(),
        image_url: z.string().max(1000).optional(),
      })
      .parse(d),
  )
  .handler(async ({ data, context }): Promise<Result> => {
    if (!(await callerIsAdmin(context.supabase, context.userId))) {
      return { ok: false, error: "No autorizado" };
    }
    const { error } = await context.supabase
      .from("products")
      .update({
        updated_at: new Date().toISOString(),
        ...(data.active !== undefined ? { active: data.active } : {}),
        ...(data.name !== undefined ? { name: { es: data.name.trim() } } : {}),
        ...(data.description !== undefined ? { description: { es: data.description.trim() } } : {}),
        ...(data.category !== undefined ? { category: data.category.trim() } : {}),
        ...(data.price_mxn !== undefined && data.price_mxn >= 0
          ? { price_mxn: data.price_mxn }
          : {}),
        ...(data.stock !== undefined && Number.isInteger(data.stock) && data.stock >= 0
          ? { stock: data.stock }
          : {}),
        ...(data.image_url?.trim() ? { image_urls: [data.image_url.trim()] } : {}),
      })
      .eq("id", data.id);
    if (error) {
      console.error("update product:", error.message);
      return { ok: false, error: "No se pudo actualizar." };
    }
    return { ok: true };
  });
