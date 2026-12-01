import { useEffect, useRef, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";

import { supabase } from "@/integrations/supabase/client";
import { claimAdminAccess } from "@/lib/admin.functions";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/admin/login")({
  head: () =>
    pageHead("Administración", "Acceso para administrar el catálogo de Jmetik Balamil.", {
      noindex: true,
    }),
  component: AdminLogin,
});

type Mode = "signin" | "first" | "forgot";

function AdminLogin() {
  const navigate = useNavigate();
  const claim = useServerFn(claimAdminAccess);
  const claimRef = useRef(claim);
  claimRef.current = claim;
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  // Signed-in visitors (for example, right after confirming their email) go straight in
  // when their account is an administrator.
  useEffect(() => {
    let live = true;
    supabase.auth.getSession().then(async ({ data }) => {
      if (!data.session || !live) return;
      const { isAdmin } = await claimRef.current();
      if (!live) return;
      if (isAdmin) navigate({ to: "/admin/productos", replace: true });
      else {
        await supabase.auth.signOut();
        setError("Esta cuenta no tiene permisos de administración.");
      }
    });
    return () => {
      live = false;
    };
  }, [navigate]);

  function switchMode(next: Mode) {
    setMode(next);
    setError("");
    setNotice("");
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setNotice("");
    try {
      if (mode === "signin") {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error || !data.user) {
          throw new Error(
            error?.code === "email_not_confirmed"
              ? "Confirma tu correo con el enlace que te enviamos antes de iniciar sesión."
              : "Correo o contraseña incorrectos.",
          );
        }
        const { isAdmin } = await claim();
        if (!isAdmin) {
          await supabase.auth.signOut();
          throw new Error("Esta cuenta no tiene permisos de administración.");
        }
        navigate({ to: "/admin/productos" });
      } else if (mode === "first") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/admin/login` },
        });
        if (error) throw new Error("No se pudo crear el acceso. Revisa el correo y la contraseña.");
        setNotice(
          "Te enviamos un correo para confirmar tu dirección. Ábrelo y, después de confirmar, inicia sesión aquí.",
        );
        setMode("signin");
        setPassword("");
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw new Error("No se pudo enviar el correo. Inténtalo de nuevo.");
        setNotice(
          "Si el correo está registrado, recibirás un enlace para elegir una contraseña nueva.",
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al iniciar sesión.");
    } finally {
      setLoading(false);
    }
  }

  const title =
    mode === "signin"
      ? "Bienvenida de nuevo."
      : mode === "first"
        ? "Activa tu acceso."
        : "Recupera tu contraseña.";
  const lead =
    mode === "signin"
      ? "Inicia sesión con la cuenta autorizada para gestionar el catálogo de la tienda."
      : mode === "first"
        ? "Si es tu primera vez en este sitio, confirma tu correo y elige una contraseña nueva."
        : "Escribe tu correo y te enviaremos un enlace para elegir una contraseña nueva.";
  const action =
    mode === "signin" ? "Iniciar sesión" : mode === "first" ? "Activar acceso" : "Enviar enlace";

  return (
    <main className="admin-shell">
      <Link className="admin-back" to="/">
        ← Volver a la tienda
      </Link>
      <section className="admin-card">
        <p className="eyebrow">JMETIK BALAMIL · ADMINISTRACIÓN</p>
        <h1>{title}</h1>
        <p>{lead}</p>
        <form onSubmit={submit} className="admin-form">
          <label>
            Correo electrónico
            <input
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          {mode !== "forgot" && (
            <label>
              {mode === "first" ? "Contraseña nueva" : "Contraseña"}
              <input
                type="password"
                autoComplete={mode === "first" ? "new-password" : "current-password"}
                required
                minLength={mode === "first" ? 8 : undefined}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
          )}
          <button className="button button-wine full" disabled={loading}>
            {loading ? "Validando…" : action}
          </button>
          {error && (
            <p className="admin-error" role="alert">
              {error}
            </p>
          )}
          {notice && (
            <p className="admin-status" role="status">
              {notice}
            </p>
          )}
        </form>
        <div className="admin-links">
          {mode !== "signin" && (
            <button type="button" className="admin-link" onClick={() => switchMode("signin")}>
              Ya tengo contraseña
            </button>
          )}
          {mode !== "first" && (
            <button type="button" className="admin-link" onClick={() => switchMode("first")}>
              Es mi primera vez aquí
            </button>
          )}
          {mode !== "forgot" && (
            <button type="button" className="admin-link" onClick={() => switchMode("forgot")}>
              Olvidé mi contraseña
            </button>
          )}
        </div>
        <small>El acceso solo se habilita a las cuentas autorizadas como administradoras.</small>
      </section>
    </main>
  );
}
