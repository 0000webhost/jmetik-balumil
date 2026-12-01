import { useEffect, useState } from "react";

type Prefs = { necessary: true; analytics: boolean; marketing: boolean };

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [settings, setSettings] = useState(false);
  const [prefs, setPrefs] = useState<Prefs>({
    necessary: true,
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    const saved = localStorage.getItem("jb-cookie-preferences");
    if (saved) {
      try {
        setPrefs(JSON.parse(saved));
      } catch {
        setVisible(true);
      }
    } else setVisible(true);
    const reopen = () => {
      setVisible(true);
      setSettings(true);
    };
    window.addEventListener("jb-open-cookie-settings", reopen);
    return () => window.removeEventListener("jb-open-cookie-settings", reopen);
  }, []);

  function save(value: Prefs) {
    setPrefs(value);
    localStorage.setItem("jb-cookie-preferences", JSON.stringify(value));
    document.cookie = `jb_cookie_consent=${encodeURIComponent(JSON.stringify(value))}; Max-Age=15552000; Path=/; SameSite=Lax`;
    setVisible(false);
    setSettings(false);
  }

  return (
    <>
      {visible && (
        <aside className="cookie-consent">
          <div>
            <strong>Tu privacidad importa</strong>
            <p>
              Utilizamos cookies necesarias para el funcionamiento del sitio. Puedes aceptar o
              rechazar las cookies opcionales.
            </p>
          </div>
          <div className="cookie-buttons">
            <button onClick={() => save({ necessary: true, analytics: false, marketing: false })}>
              Rechazar opcionales
            </button>
            <button onClick={() => save({ necessary: true, analytics: true, marketing: true })}>
              Aceptar todas
            </button>
            <button onClick={() => setSettings(true)}>Configurar</button>
          </div>
        </aside>
      )}
      {settings && (
        <div className="cookie-overlay">
          <section className="cookie-preferences">
            <button className="cookie-close" onClick={() => setSettings(false)}>
              ×
            </button>
            <p className="kicker">JMETIK BALAMIL</p>
            <h2>Preferencias de cookies</h2>
            <p>
              Las cookies necesarias mantienen la tienda funcionando. Las opcionales nos ayudan a
              comprender el uso del sitio.
            </p>
            <label>
              Necesarias <input type="checkbox" checked disabled />
            </label>
            <label>
              Analítica{" "}
              <input
                type="checkbox"
                checked={prefs.analytics}
                onChange={(e) => setPrefs((p) => ({ ...p, analytics: e.target.checked }))}
              />
            </label>
            <label>
              Marketing{" "}
              <input
                type="checkbox"
                checked={prefs.marketing}
                onChange={(e) => setPrefs((p) => ({ ...p, marketing: e.target.checked }))}
              />
            </label>
            <button className="cookie-save" onClick={() => save(prefs)}>
              Guardar preferencias
            </button>
          </section>
        </div>
      )}
    </>
  );
}
