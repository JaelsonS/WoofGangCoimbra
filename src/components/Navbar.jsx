import { useEffect, useState } from "react";
import { NAV_LINKS, PHONE_TEL, BRAND, TAGLINE } from "@/data/site";

const IconMenu = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const IconClose = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);

const IconPhone = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const Mark = () => (
  <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-verde to-campo shadow-soft" aria-hidden="true">
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="currentColor">
      <path d="M12 3c-1.2 2.4-2 4.2-2 6a2 2 0 104 0c0-1.8-.8-3.6-2-6zm-5.5 7.2c-.9 1.5-1.3 2.7-1.3 3.8a2.2 2.2 0 104.4 0c0-1.1-.4-2.3-1.3-3.8A9.4 9.4 0 016.5 10.2zm11 0a9.4 9.4 0 00-1.8 1.2c-.9 1.5-1.3 2.7-1.3 3.8a2.2 2.2 0 104.4 0c0-1.1-.4-2.3-1.3-3.8zM12 13c-2.6 0-5 2.1-5.5 5.2-.1.7.4 1.3 1.1 1.3h8.8c.7 0 1.2-.6 1.1-1.3C17 15.1 14.6 13 12 13z" />
    </svg>
  </span>
);

const Logo = ({ scrolled }) => (
  <a
    href="#inicio"
    data-testid="nav-logo"
    className="flex shrink-0 items-center gap-2.5"
    aria-label="Woof Gang — ir para o início"
  >
    <Mark />
    <span className="flex flex-col leading-none">
      <span
        className={`font-display text-lg font-extrabold tracking-tight transition-colors ${
          scrolled ? "text-ink" : "text-white"
        }`}
      >
        {BRAND}
      </span>
      <span
        className={`max-w-[11rem] text-[10px] font-semibold uppercase leading-tight tracking-[0.12em] transition-colors sm:max-w-none ${
          scrolled ? "text-subtle" : "text-white/85"
        }`}
      >
        {TAGLINE}
      </span>
    </span>
  </a>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ${
        scrolled ? "bg-white/95 py-2.5 shadow-soft md:bg-white/90 md:backdrop-blur-xl" : "bg-transparent py-4"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
        <Logo scrolled={scrolled} />

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.href.slice(1)}`}
              className={`rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                scrolled ? "text-ink hover:text-verde" : "text-white hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${PHONE_TEL}`}
            data-testid="nav-cta-contact"
            className="group inline-flex items-center gap-2 rounded-full bg-verde px-5 py-2.5 text-sm font-bold text-white shadow-soft transition-transform duration-300 hover:scale-105"
          >
            <IconPhone className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
            Contactar
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          data-testid="nav-mobile-toggle"
          className={`grid h-11 w-11 place-items-center rounded-xl lg:hidden ${
            scrolled ? "bg-black/5 text-ink" : "bg-white/15 text-white"
          }`}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-nav" className="overflow-hidden lg:hidden">
          <div className="mx-4 mt-3 rounded-3xl border border-black/5 bg-white p-4 shadow-soft">
            <div className="grid gap-1">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  data-testid={`nav-mobile-link-${l.href.slice(1)}`}
                  className="rounded-xl px-4 py-3 text-base font-semibold text-ink transition-colors hover:bg-black/5"
                >
                  {l.label}
                </a>
              ))}
            </div>
            <a
              href={`tel:${PHONE_TEL}`}
              onClick={() => setOpen(false)}
              data-testid="nav-mobile-cta"
              className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-verde px-5 py-3 text-sm font-bold text-white"
            >
              <IconPhone className="h-4 w-4" /> Contactar
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
