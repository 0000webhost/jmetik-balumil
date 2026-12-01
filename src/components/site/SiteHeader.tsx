import { useState } from "react";
import { Link } from "@tanstack/react-router";

import { IMG } from "@/lib/site-images";

import { useCart } from "./CartContext";
import LanguageSelector from "./LanguageSelector";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const cart = useCart();
  return (
    <>
      <div className="topline">
        HECHO A MANO EN SAN ANDRÉS LARRÁINZAR, CHIAPAS <span>✦</span> ENVÍOS NACIONALES E
        INTERNACIONALES
      </div>
      <header className="site-header">
        <Link to="/" className="logo-lockup" aria-label="Jmetik Balamil, inicio">
          <img src={IMG.jmetikIcon} width={210} height={290} alt="Logotipo de Jmetik Balamil" />
        </Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Abrir menú">
          {open ? "×" : "☰"}
        </button>
        <nav className={open ? "main-nav is-open" : "main-nav"}>
          <Link to="/" onClick={() => setOpen(false)}>
            Inicio
          </Link>
          <Link to="/nosotras" onClick={() => setOpen(false)}>
            Nosotras
          </Link>
          <Link to="/coleccion" onClick={() => setOpen(false)}>
            Colección
          </Link>
        </nav>
        <div className="header-tools">
          <LanguageSelector />
          <button
            className="contact-trigger"
            onClick={() => window.dispatchEvent(new Event("jb-open-contact"))}
          >
            Contacto ↗
          </button>
          <button
            type="button"
            className="bag-button"
            onClick={() => cart.setOpen(true)}
            aria-label="Abrir mi bolsa"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path
                d="M5 8h14l-1 12.5H6L5 8Zm4 0V6.5a3 3 0 0 1 6 0V8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </svg>
            <span className="bag-label">Bolsa</span>
            <span className="bag-count">{cart.count}</span>
          </button>
        </div>
      </header>
    </>
  );
}
