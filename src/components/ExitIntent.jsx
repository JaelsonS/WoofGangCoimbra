import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { IconWhatsApp } from "@/components/BrandIcons";
import { wa, BRAND } from "@/data/site";

export default function ExitIntent() {
  const [show, setShow] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return undefined;
    const onLeave = (e) => {
      if (e.clientY <= 0 && !done) {
        setShow(true);
        setDone(true);
      }
    };
    const timer = setTimeout(() => document.addEventListener("mouseleave", onLeave), 4000);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [done]);

  if (!show) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-title"
      onClick={() => setShow(false)}
      data-testid="exit-popup"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/60 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-black/5 bg-white p-8 text-center shadow-hover"
      >
        <button
          type="button"
          onClick={() => setShow(false)}
          data-testid="exit-close"
          className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-black/5 text-ink"
          aria-label="Fechar aviso"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-verde to-campo shadow-soft" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-8 w-8 text-white" fill="currentColor">
            <path d="M12 3c-1.2 2.4-2 4.2-2 6a2 2 0 104 0c0-1.8-.8-3.6-2-6zm-5.5 7.2c-.9 1.5-1.3 2.7-1.3 3.8a2.2 2.2 0 104.4 0c0-1.1-.4-2.3-1.3-3.8A9.4 9.4 0 016.5 10.2zm11 0a9.4 9.4 0 00-1.8 1.2c-.9 1.5-1.3 2.7-1.3 3.8a2.2 2.2 0 104.4 0c0-1.1-.4-2.3-1.3-3.8zM12 13c-2.6 0-5 2.1-5.5 5.2-.1.7.4 1.3 1.1 1.3h8.8c.7 0 1.2-.6 1.1-1.3C17 15.1 14.6 13 12 13z" />
          </svg>
        </span>
        <h3 id="exit-title" className="mt-5 font-display text-3xl font-extrabold tracking-tight text-ink">
          Antes de ir…
        </h3>
        <p className="mx-auto mt-3 max-w-xs text-[15px] leading-relaxed text-subtle">
          Tem alguma dúvida sobre a {BRAND}? A nossa equipa pode ajudar pelo WhatsApp.
        </p>

        <div className="mt-7 flex flex-col gap-3">
          <a
            href={wa("Olá! Tenho uma dúvida rápida sobre a Woof Gang.")}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="exit-whatsapp"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-soft transition-transform duration-300 hover:scale-105"
          >
            <IconWhatsApp className="h-4 w-4" /> Falar no WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setShow(false)}
            data-testid="exit-continue"
            className="min-h-11 rounded-full px-6 py-3 text-sm font-bold text-ink transition-colors hover:bg-black/5"
          >
            Continuar a navegar
          </button>
        </div>
      </div>
    </div>
  );
}
