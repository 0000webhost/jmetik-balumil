import { useRef, useState, type FormEvent } from "react";
import { queryOptions, useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import {
  createFileRoute,
  Link,
  useNavigate,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";

import { supabase } from "@/integrations/supabase/client";
import {
  createProduct,
  listAdminProducts,
  updateProduct,
  type AdminProduct,
} from "@/lib/admin.functions";
import { pageHead } from "@/lib/seo";

const adminProductsQuery = queryOptions({
  queryKey: ["admin-products"],
  queryFn: () => listAdminProducts(),
});

export const Route = createFileRoute("/_authenticated/admin/productos")({
  head: () =>
    pageHead("Administración", "Panel para administrar el catálogo de Jmetik Balamil.", {
      noindex: true,
    }),
  loader: ({ context }) => context.queryClient.ensureQueryData(adminProductsQuery),
  component: AdminProducts,
  errorComponent: AdminError,
  notFoundComponent: () => (
    <main className="admin-dashboard">
      <p>Página no encontrada.</p>
    </main>
  ),
});

function AdminError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <main className="admin-dashboard">
      <div className="admin-content">
        <h1>No se pudo cargar el catálogo.</h1>
        <button
          type="button"
          className="admin-refresh"
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          Intentar de nuevo
        </button>
      </div>
    </main>
  );
}

function AdminProducts() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: products, refetch } = useSuspenseQuery(adminProductsQuery);
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState("");
  const [uploading, setUploading] = useState(false);
  const [editing, setEditing] = useState("");

  // Both the admin list and the public collection show these rows.
  const refresh = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: ["admin-products"] }),
      queryClient.invalidateQueries({ queryKey: ["products"] }),
    ]);
  const create = useMutation({ mutationFn: useServerFn(createProduct), onSuccess: refresh });
  const update = useMutation({ mutationFn: useServerFn(updateProduct), onSuccess: refresh });
  const busy = uploading || create.isPending || update.isPending;

  function field(name: string) {
    return formRef.current?.elements.namedItem(name) as
      HTMLInputElement | HTMLTextAreaElement | null;
  }

  function cancelEdit() {
    formRef.current?.reset();
    setEditing("");
    setStatus("Edición cancelada.");
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("Guardando producto…");
    const form = e.currentTarget;
    const fd = new FormData(form);
    try {
      let imageUrl = "";
      const file = fd.get("image_file");
      if (file instanceof File && file.size) {
        setUploading(true);
        const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
        const path = `products/${crypto.randomUUID()}.${ext || "jpg"}`;
        const { error: uploadError } = await supabase.storage
          .from("product-images")
          .upload(path, file, { upsert: false, contentType: file.type });
        if (uploadError) throw new Error("No se pudo subir la fotografía.");
        imageUrl = `/api/public/product-image/${path}`;
      }
      const common = {
        name: String(fd.get("name") ?? ""),
        description: String(fd.get("description") ?? ""),
        category: String(fd.get("category") ?? ""),
        price_mxn: Number(fd.get("price_mxn")),
        stock: Number(fd.get("stock")),
        active: fd.get("active") === "on",
      };
      const result = editing
        ? await update.mutateAsync({
            data: { id: editing, ...common, ...(imageUrl ? { image_url: imageUrl } : {}) },
          })
        : await create.mutateAsync({
            data: { ...common, slug: String(fd.get("slug") ?? ""), image_url: imageUrl },
          });
      if (!result.ok) throw new Error(result.error || "No se pudo guardar.");
      form.reset();
      setStatus(
        editing ? "Producto actualizado correctamente." : "Producto guardado correctamente.",
      );
      setEditing("");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Error al guardar.");
    } finally {
      setUploading(false);
    }
  }

  function edit(p: AdminProduct) {
    setEditing(p.id);
    const set = (name: string, value: string) => {
      const el = field(name);
      if (el) el.value = value;
    };
    set("name", p.name);
    set("slug", p.slug);
    set("category", p.category || "");
    set("price_mxn", String(p.price_mxn));
    set("stock", String(p.stock));
    set("description", p.description);
    const active = field("active");
    if (active instanceof HTMLInputElement) active.checked = p.active;
    setStatus("Editando producto. Cambia los campos y guarda.");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function toggle(p: AdminProduct) {
    const result = await update.mutateAsync({ data: { id: p.id, active: !p.active } });
    if (!result.ok) setStatus(result.error || "No se pudo actualizar.");
  }

  async function logout() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/admin/login", replace: true });
  }

  return (
    <main className="admin-dashboard">
      <header className="admin-top">
        <Link to="/" className="admin-brand">
          JMETIK BALAMIL <span>ADMIN</span>
        </Link>
        <button onClick={logout} className="admin-logout">
          Cerrar sesión
        </button>
      </header>
      <div className="admin-content">
        <p className="eyebrow">PANEL DE CONTROL</p>
        <h1>Productos de la tienda</h1>
        <p className="admin-intro">
          Agrega piezas al catálogo, define sus precios e inventario y decide cuándo publicarlas.
        </p>
        <section className="admin-panel">
          <h2>{editing ? "Editar producto" : "Agregar un producto"}</h2>
          <form className="admin-product-form" ref={formRef} onSubmit={submit}>
            <label>
              Nombre del producto
              <input name="name" required placeholder="Ej. Camino de mesa tejido" />
            </label>
            <label>
              URL / identificador
              <input
                name="slug"
                required
                placeholder="camino-de-mesa"
                pattern="[a-z0-9\-]+"
                readOnly={Boolean(editing)}
              />
            </label>
            <label>
              Categoría
              <input name="category" required placeholder="Textiles, accesorios…" />
            </label>
            <label>
              Precio (MXN)
              <input name="price_mxn" required type="number" min="0" step="0.01" />
            </label>
            <label>
              Inventario disponible
              <input name="stock" required type="number" min="0" step="1" defaultValue="1" />
            </label>
            <label className="admin-wide">
              Descripción
              <textarea
                name="description"
                required
                rows={4}
                placeholder="Materiales, medidas, técnica y detalles de la pieza…"
              />
            </label>
            <label className="admin-wide">
              Fotografía del producto
              <input name="image_file" type="file" accept="image/jpeg,image/png,image/webp" />
              <small>JPG, PNG o WebP, de hasta 10 MB.</small>
            </label>
            <label className="admin-check">
              <input type="checkbox" name="active" /> Publicar inmediatamente en la tienda
            </label>
            <button className="button button-wine admin-wide" disabled={busy}>
              {busy ? "Guardando…" : editing ? "Guardar cambios" : "Guardar producto"}
            </button>
            {editing && (
              <button type="button" className="admin-wide admin-refresh" onClick={cancelEdit}>
                Cancelar edición
              </button>
            )}
          </form>
          {status && (
            <p className="admin-status" role="status">
              {status}
            </p>
          )}
        </section>
        <section className="admin-panel">
          <div className="admin-list-head">
            <h2>Catálogo cargado</h2>
            <button onClick={() => refetch()} className="admin-refresh">
              Actualizar
            </button>
          </div>
          {products.length === 0 ? (
            <p>Aún no hay productos guardados.</p>
          ) : (
            <div className="admin-product-list">
              {products.map((p) => (
                <article key={p.id} className="admin-product-row">
                  {p.image_urls[0] && <img src={p.image_urls[0]} alt="" />}
                  <div>
                    <strong>{p.name || "Producto sin nombre"}</strong>
                    <small>
                      {p.category} · ${Number(p.price_mxn).toLocaleString("es-MX")} MXN ·
                      Inventario: {p.stock}
                    </small>
                  </div>
                  <div className="admin-row-actions">
                    <button onClick={() => edit(p)} className="admin-refresh">
                      Editar
                    </button>
                    <button
                      onClick={() => toggle(p)}
                      className={p.active ? "admin-published" : "admin-draft"}
                    >
                      {p.active ? "Publicado" : "Borrador"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
