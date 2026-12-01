import { useEffect, useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";

import { sendContactMessage } from "@/lib/store.functions";

export default function ContactPopup() {
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const send = useMutation({ mutationFn: useServerFn(sendContactMessage) });

  useEffect(() => {
    const show = () => {
      setOpen(true);
      setNotice("");
    };
    window.addEventListener("jb-open-contact", show);
    return () => window.removeEventListener("jb-open-contact", show);
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNotice("");
    const formElement = e.currentTarget;
    const form = new FormData(formElement);
    try {
      const result = await send.mutateAsync({
        data: {
          name: String(form.get("name") ?? ""),
          email: String(form.get("email") ?? ""),
          message: String(form.get("message") ?? ""),
        },
      });
      if (!result.ok) throw new Error(result.error || "No fue posible enviar el mensaje.");
      setNotice("¡Gracias! Recibimos tu mensaje.");
      formElement.reset();
    } catch (err) {
      setNotice(
        err instanceof Error
          ? err.message
          : "No fue posible enviar el mensaje. También puedes escribirnos por WhatsApp.",
      );
    }
  }

  return (
    <>
      <button
        className="floating-contact"
        onClick={() => setOpen(true)}
        aria-label="Abrir ventana de contacto"
      >
        ¿Necesitas ayuda? <span>↗</span>
      </button>
      {open && (
        <div
          className="contact-modal-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <section
            className="contact-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
          >
            <button
              className="contact-modal-close"
              onClick={() => setOpen(false)}
              aria-label="Cerrar"
            >
              ×
            </button>
            <p className="kicker">JMETIK BALAMIL · ESTAMOS PARA ESCUCHARTE</p>
            <h2 id="contact-modal-title">
              ¿Necesitas <i>ayuda?</i>
            </h2>
            <p className="contact-modal-lead">
              Cuéntanos qué necesitas. Nos dará gusto acompañarte.
            </p>
            <div className="contact-quicklinks">
              <a href="https://wa.me/529671632309" target="_blank" rel="noreferrer">
                WhatsApp ↗
              </a>
              <a href="mailto:CONTACTO.LARRAINZAR@GMAIL.COM">Correo ↗</a>
            </div>
            <form className="contact-modal-form" onSubmit={submit}>
              <label>
                Tu nombre
                <input name="name" required placeholder="Nombre" />
              </label>
              <label>
                Tu correo
                <input name="email" type="email" required placeholder="correo@ejemplo.com" />
              </label>
              <label>
                ¿Cómo podemos ayudarte?
                <textarea
                  name="message"
                  rows={3}
                  required
                  minLength={5}
                  placeholder="Escribe tu mensaje"
                />
              </label>
              <button type="submit" disabled={send.isPending}>
                {send.isPending ? "ENVIANDO…" : "ENVIAR MENSAJE ↗"}
              </button>
            </form>
            {notice && (
              <p className="contact-notice" role="status">
                {notice}
              </p>
            )}
            <small>Contacto: CONTACTO.LARRAINZAR@GMAIL.COM</small>
          </section>
        </div>
      )}
    </>
  );
}
