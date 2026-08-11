import { MapPin, Phone } from "lucide-react";
import { IconFacebook, IconWhatsApp } from "@/components/BrandIcons";
import {
  NAV_LINKS,
  PHONE,
  PHONE_TEL,
  MAPS_URL,
  MAPS_EMBED,
  ADDRESS_FULL,
  FACEBOOK,
  BRAND,
  TAGLINE,
  INSTITUTIONAL,
  wa,
} from "@/data/site";

const SOCIAL = [
  {
    label: "Facebook Woof Gang",
    href: FACEBOOK,
    Icon: IconFacebook,
    hover: "hover:bg-[#1877F2]",
    testId: "footer-facebook",
  },
  {
    label: "WhatsApp Woof Gang",
    href: wa("Olá Woof Gang!"),
    Icon: IconWhatsApp,
    hover: "hover:bg-[#25D366]",
    testId: "footer-whatsapp",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pt-20 text-white">
      <div className="pointer-events-none absolute -top-24 left-1/3 h-64 w-64 rounded-full bg-verde/20 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-verde to-campo" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="currentColor">
                  <path d="M12 3c-1.2 2.4-2 4.2-2 6a2 2 0 104 0c0-1.8-.8-3.6-2-6zm-5.5 7.2c-.9 1.5-1.3 2.7-1.3 3.8a2.2 2.2 0 104.4 0c0-1.1-.4-2.3-1.3-3.8A9.4 9.4 0 016.5 10.2zm11 0a9.4 9.4 0 00-1.8 1.2c-.9 1.5-1.3 2.7-1.3 3.8a2.2 2.2 0 104.4 0c0-1.1-.4-2.3-1.3-3.8zM12 13c-2.6 0-5 2.1-5.5 5.2-.1.7.4 1.3 1.1 1.3h8.8c.7 0 1.2-.6 1.1-1.3C17 15.1 14.6 13 12 13z" />
                </svg>
              </span>
              <div className="leading-none">
                <p className="font-display text-lg font-extrabold">{BRAND}</p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/80">
                  {TAGLINE}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/85">{INSTITUTIONAL}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {SOCIAL.map(({ label, href, Icon, hover, testId }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={testId}
                  className={`grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white transition-[background-color,transform] duration-300 hover:scale-110 ${hover}`}
                  aria-label={label}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wide text-white/80">Menu</h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-white/90 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#solucoes" className="text-sm text-white/90 transition-colors hover:text-white">
                  Soluções
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wide text-white/80">Contactos</h2>
            <ul className="mt-4 space-y-3 text-sm text-white/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ambar" aria-hidden="true" /> {ADDRESS_FULL}
              </li>
              <li>
                <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-2.5 hover:text-white">
                  <Phone className="h-4 w-4 text-ambar" aria-hidden="true" /> {PHONE}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wide text-white/80">Localização</h2>
            <div className="mt-4 overflow-hidden rounded-2xl border border-white/15">
              <iframe
                title="Mapa da Woof Gang em Torre de Vilela"
                src={MAPS_EMBED}
                className="h-32 w-full"
                style={{ border: 0, filter: "grayscale(0.4) invert(0.9) contrast(0.9)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm font-semibold text-white underline-offset-2 hover:underline"
            >
              Abrir no Google Maps
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 py-7 text-center md:flex-row md:text-left">
          <p className="text-xs text-white/85">
            © {new Date().getFullYear()} {BRAND} — Cuidado & Nutrição Animal. Todos os direitos reservados.
          </p>
          <p className="text-xs text-white/85">
            Desenvolvido por{" "}
            <a
              href="https://www.afdigitalweb.com"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-credit"
              className="font-semibold text-white underline-offset-2 transition-colors hover:text-ambar hover:underline"
            >
              AfDigital – Desenvolvimento Web
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
