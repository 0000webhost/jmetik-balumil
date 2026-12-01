import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/cookies")({
  head: () =>
    pageHead(
      "Política de cookies",
      "Cómo usa cookies el sitio de Jmetik Balamil y cómo administrar tus preferencias.",
    ),
  component: CookiesPage,
});

function CookiesPage() {
  return (
    <main className="legal-page">
      <Link to="/">← Jmetik Balamil</Link>
      <p className="eyebrow">INFORMACIÓN LEGAL</p>
      <h1>Política de cookies</h1>
      <p>
        <strong>Borrador para revisión antes de publicar.</strong>
      </p>
      <h2>Cookies necesarias</h2>
      <p>
        Permiten funciones esenciales como mantener el carrito y recordar las preferencias de idioma
        y consentimiento.
      </p>
      <h2>Cookies de análisis y marketing</h2>
      <p>
        Solo deberán activarse después de que la persona visitante otorgue su consentimiento. En
        esta versión inicial no se instalan herramientas de analítica o publicidad.
      </p>
      <h2>Administrar preferencias</h2>
      <p>
        Las preferencias pueden modificarse desde el enlace “Cookies / Configurar” ubicado en el pie
        de página. La persona visitante también puede borrar las cookies desde su navegador.
      </p>
      <p>Última actualización: noviembre de 2026.</p>
    </main>
  );
}
