import { Reveal } from "@/components/Reveal";
import { IconWhatsApp } from "@/components/BrandIcons";
import { Phone } from "lucide-react";
import { IMAGES, PHONE_TEL, wa, BRAND_FULL } from "@/data/site";

export default function FinalCta() {
  return (
    <section data-testid="final-cta" className="relative overflow-hidden py-20 md:py-28">
      <div className="absolute inset-0">
        <img
          src={IMAGES.cta}
          alt=""
          width={1200}
          height={700}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-ink/80" />
      </div>
      <div className="relative mx-auto max-w-4xl px-6 text-center md:px-10">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-ambar">{BRAND_FULL}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            Pronto para visitar a loja?
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">
            Fale connosco para esclarecer dúvidas ou peça indicações para chegar a Torre de Vilela.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-ink shadow-hover transition-transform duration-300 hover:scale-105"
            >
              <Phone className="h-4 w-4 text-verde" /> Ligar agora
            </a>
            <a
              href={wa("Olá Woof Gang! Gostaria de falar convosco.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-white shadow-hover transition-transform duration-300 hover:scale-105"
            >
              <IconWhatsApp className="h-5 w-5" /> WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
