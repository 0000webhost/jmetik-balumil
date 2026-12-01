import { Link } from "@tanstack/react-router";

import { IMG } from "@/lib/site-images";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <img
            src={IMG.jmetikIcon}
            width={210}
            height={290}
            loading="lazy"
            alt="Logotipo de Jmetik Balamil"
          />
          <p>Tejedoras de San Andrés Larráinzar, Chiapas, México.</p>
          <a className="footer-email" href="mailto:contacto.larrainzar@gmail.com">
            CONTACTO.LARRAINZAR@GMAIL.COM
          </a>
          <p className="footer-motto">Una historia colectiva que se sigue tejiendo.</p>
        </div>
        <div className="footer-col">
          <h3>Explora</h3>
          <Link to="/">Inicio</Link>
          <Link to="/nosotras">Nosotras</Link>
          <Link to="/coleccion">Colección</Link>
          <button type="button" onClick={() => window.dispatchEvent(new Event("jb-open-contact"))}>
            Contacto ↗
          </button>
        </div>
        <div className="footer-col">
          <h3>Información</h3>
          <Link to="/preguntas-frecuentes">Preguntas frecuentes</Link>
          <Link to="/envios">Envíos</Link>
          <Link to="/devoluciones">Cambios y devoluciones</Link>
          <Link to="/privacidad">Privacidad</Link>
          <Link to="/terminos">Términos</Link>
          <Link to="/cookies">Política de cookies</Link>
          <button
            className="footer-cookie-settings"
            type="button"
            onClick={() => window.dispatchEvent(new Event("jb-open-cookie-settings"))}
          >
            Configurar cookies
          </button>
        </div>
        <div className="footer-col">
          <h3>Conversemos</h3>
          <a
            href="https://www.instagram.com/tejedorasdelarrainzar"
            target="_blank"
            rel="noreferrer"
          >
            Instagram ↗
          </a>
          <a
            href="https://www.facebook.com/share/14q1jA1qcCt/?mibextid=wwXIfr"
            target="_blank"
            rel="noreferrer"
          >
            Facebook ↗
          </a>
          <a href="https://www.tiktok.com/@tejedorasdelarrainzar" target="_blank" rel="noreferrer">
            TikTok ↗
          </a>
          <a href="https://wa.me/529671632309" target="_blank" rel="noreferrer">
            WhatsApp ↗
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} JMETIK BALAMIL</span>
        <span>HECHO EN SAN ANDRÉS LARRÁINZAR, CHIAPAS</span>
        <Link to="/admin/login">ACCESO ADMINISTRATIVO</Link>
      </div>
    </footer>
  );
}
