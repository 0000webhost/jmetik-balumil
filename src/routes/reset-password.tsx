import { useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";

import { supabase } from "@/integrations/supabase/client";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/reset-password")({
  head: () =>
    pageHead("Nueva contraseña", "Elige una contraseña nueva para tu acceso de administración.", {
      noindex: true,
    }),
  component: ResetPassword,
});

function ResetPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (error) {
      setError(
        "No se pudo guardar la contraseña. Abre de nuevo el enlace del correo e inténtalo otra vez.",
      );
      return;
    }
    navigate({ to: "/admin/login" });
  }

  return (
    <main className="admin-shell">
      <Link className="admin-back" to="/">
        ← Volver a la tienda
      </Link>
      <section className="admin-card">
        <p className="eyebrow">JMETIK BALAMIL · ADMINISTRACIÓN</p>
        <h1>Elige una contraseña nueva.</h1>
        <form onSubmit={submit} className="admin-form">
          <label>
            Contraseña nueva
            <input
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <button className="button button-wine full" disabled={loading}>
            {loading ? "Guardando…" : "Guardar contraseña"}
          </button>
          {error && (
            <p className="admin-error" role="alert">
              {error}
            </p>
          )}
        </form>
      </section>
    </main>
  );
}
