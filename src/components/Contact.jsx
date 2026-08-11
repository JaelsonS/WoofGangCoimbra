import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { MapPin, Phone, Clock, Navigation, ExternalLink, Send, User, Mail } from "lucide-react";
import { IconWhatsApp, IconFacebook } from "@/components/BrandIcons";
import { toast } from "sonner";
import {
  PHONE,
  PHONE_TEL,
  FACEBOOK,
  MAPS_URL,
  DIRECTIONS_URL,
  MAPS_EMBED,
  ADDRESS_BUILDING,
  ADDRESS_STREET,
  ADDRESS_POSTAL,
  HOURS_NOTE,
  BRAND_FULL,
  wa,
} from "@/data/site";

const COUNTRIES = [
  { code: "PT", dial: "+351", flag: "🇵🇹", label: "Portugal" },
  { code: "ES", dial: "+34", flag: "🇪🇸", label: "Espanha" },
  { code: "BR", dial: "+55", flag: "🇧🇷", label: "Brasil" },
  { code: "FR", dial: "+33", flag: "🇫🇷", label: "França" },
  { code: "GB", dial: "+44", flag: "🇬🇧", label: "Reino Unido" },
];

function MapLazy() {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative mt-6 min-h-[240px] overflow-hidden rounded-[2rem] border border-black/5 bg-black/5 shadow-hover"
    >
      {show ? (
        <iframe
          title="Mapa Woof Gang — Torre de Vilela"
          data-testid="contact-map-iframe"
          src={MAPS_EMBED}
          className="absolute inset-0 h-full w-full"
          style={{ border: 0, filter: "grayscale(0.1) contrast(1.05)" }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center text-sm font-semibold text-subtle">
          A carregar mapa…
        </div>
      )}
    </div>
  );
}

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [phoneLocal, setPhoneLocal] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phoneLocal.trim()) {
      toast.error("Preencha o nome e o telemóvel.");
      return;
    }
    const fullPhone = `${country.dial} ${phoneLocal.trim()}`;
    const body = [
      `Olá Woof Gang!`,
      ``,
      `Nome: ${name.trim()}`,
      `Telemóvel: ${fullPhone}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      ``,
      message.trim() || "Gostaria de saber mais informações.",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(wa(body), "_blank", "noopener,noreferrer");
    toast.success("A abrir o WhatsApp…");
  };

  return (
    <section id="contacto" data-testid="contact-section" className="relative bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-14 max-w-2xl">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-ambar">Contacto</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-ink md:text-5xl">
              {BRAND_FULL}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-lg text-subtle">
              Visite-nos em Torre de Vilela ou fale connosco por telefone, WhatsApp ou Facebook.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-3xl border border-black/5 bg-verde-light p-6 shadow-soft">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-verde text-white">
                  <MapPin className="h-5 w-5" />
                </span>
                <p className="mt-4 text-xs font-bold uppercase tracking-wide text-subtle">Morada</p>
                <p className="mt-1 font-display font-bold text-ink">
                  {ADDRESS_BUILDING}
                  <br />
                  {ADDRESS_STREET}
                  <br />
                  {ADDRESS_POSTAL}
                </p>
              </div>
              <div className="rounded-3xl border border-black/5 bg-campo-light p-6 shadow-soft">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-campo text-white">
                  <Phone className="h-5 w-5" />
                </span>
                <p className="mt-4 text-xs font-bold uppercase tracking-wide text-subtle">Telefone</p>
                <a
                  href={`tel:${PHONE_TEL}`}
                  data-testid="contact-phone"
                  className="mt-1 block font-display text-xl font-bold text-ink transition-colors hover:text-verde"
                >
                  {PHONE}
                </a>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={`tel:${PHONE_TEL}`}
                    data-testid="contact-call"
                    className="inline-flex items-center gap-2 rounded-full bg-verde px-4 py-2.5 text-sm font-bold text-white"
                  >
                    <Phone className="h-4 w-4" /> Ligar agora
                  </a>
                  <a
                    href={wa("Olá Woof Gang!")}
                    target="_blank"
                    rel="noreferrer"
                    data-testid="contact-whatsapp-btn"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white"
                  >
                    <IconWhatsApp className="h-4 w-4" /> WhatsApp
                  </a>
                  <a
                    href={FACEBOOK}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="contact-facebook"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1877F2] px-4 py-2.5 text-sm font-bold text-white"
                  >
                    <IconFacebook className="h-4 w-4" /> Facebook
                  </a>
                </div>
              </div>
              <div className="rounded-3xl border border-black/5 bg-ambar-light p-6 shadow-soft sm:col-span-2 lg:col-span-1">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ambar text-white">
                  <Clock className="h-5 w-5" />
                </span>
                <p className="mt-4 text-xs font-bold uppercase tracking-wide text-subtle">Horário</p>
                <p className="mt-1 font-display font-bold text-ink">{HOURS_NOTE}</p>
                <p className="mt-2 text-sm text-subtle">
                  Tabela completa de horários disponível sob pedido.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={DIRECTIONS_URL}
                    target="_blank"
                    rel="noreferrer"
                    data-testid="contact-directions"
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white transition-transform duration-300 hover:scale-105"
                  >
                    <Navigation className="h-4 w-4" /> Como chegar
                  </a>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noreferrer"
                    data-testid="contact-maps"
                    className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-black/5"
                  >
                    <ExternalLink className="h-4 w-4" /> Abrir no Google Maps
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={onSubmit}
              data-testid="contact-form"
              className="rounded-[2rem] border border-black/5 bg-[#F4F7F4] p-6 shadow-soft md:p-8"
            >
              <h3 className="font-display text-2xl font-bold text-ink">Envie-nos uma mensagem</h3>
              <p className="mt-2 text-sm text-subtle">
                Preencha o formulário e continuamos a conversa no WhatsApp.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block sm:col-span-1">
                  <span className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-subtle">
                    <User className="h-3.5 w-3.5" /> Nome
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    data-testid="contact-input-name"
                    placeholder="O seu nome"
                    className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3.5 text-sm font-medium text-ink outline-none transition-[border-color,box-shadow] focus:border-verde focus:shadow-[0_0_0_3px_rgba(47,107,79,0.15)]"
                  />
                </label>

                <label className="block sm:col-span-1">
                  <span className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-subtle">
                    <Mail className="h-3.5 w-3.5" /> Email
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    data-testid="contact-input-email"
                    placeholder="email@exemplo.com"
                    className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3.5 text-sm font-medium text-ink outline-none transition-[border-color,box-shadow] focus:border-verde focus:shadow-[0_0_0_3px_rgba(47,107,79,0.15)]"
                  />
                </label>

                <div className="block sm:col-span-2">
                  <span className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-subtle" id="contact-phone-label">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" /> Telefone
                  </span>
                  <div
                    className="flex items-center gap-2 rounded-2xl border border-black/10 bg-white px-3 transition-[border-color,box-shadow] focus-within:border-verde focus-within:shadow-[0_0_0_3px_rgba(47,107,79,0.15)]"
                    role="group"
                    aria-labelledby="contact-phone-label"
                  >
                    <label htmlFor="contact-country" className="sr-only">
                      Indicativo do país
                    </label>
                    <select
                      id="contact-country"
                      value={country.code}
                      onChange={(e) =>
                        setCountry(COUNTRIES.find((c) => c.code === e.target.value) || COUNTRIES[0])
                      }
                      className="cursor-pointer appearance-none bg-transparent py-2 pl-1 text-sm font-semibold text-ink outline-none"
                      data-testid="contact-input-country"
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.flag} {c.dial}
                        </option>
                      ))}
                    </select>
                    <span className="h-6 w-px bg-black/10" aria-hidden="true" />
                    <input
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      required
                      value={phoneLocal}
                      onChange={(e) => setPhoneLocal(e.target.value.replace(/[^\d\s]/g, ""))}
                      data-testid="contact-input-phone"
                      placeholder="918 863 328"
                      aria-label="Número de telefone"
                      className="w-full rounded-2xl border-0 bg-transparent px-2 py-3.5 text-sm font-medium text-ink outline-none"
                    />
                  </div>
                </div>

                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-subtle">
                    Mensagem
                  </span>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    data-testid="contact-input-message"
                    placeholder="Como podemos ajudar?"
                    className="w-full resize-none rounded-2xl border border-black/10 bg-white px-4 py-3.5 text-sm font-medium text-ink outline-none transition-[border-color,box-shadow] focus:border-verde focus:shadow-[0_0_0_3px_rgba(47,107,79,0.15)]"
                  />
                </label>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="submit"
                  data-testid="contact-submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-soft transition-transform duration-300 hover:scale-105"
                >
                  <IconWhatsApp className="h-5 w-5" /> Enviar no WhatsApp
                </button>
                <a
                  href={wa("Olá Woof Gang! Gostaria de falar convosco.")}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="contact-whatsapp"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-black/5"
                >
                  <Send className="h-4 w-4" /> Falar agora
                </a>
              </div>
            </form>

            <MapLazy />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
