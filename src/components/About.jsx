import { Reveal } from "@/components/Reveal";
import { Star, Heart, Wheat, Wrench } from "lucide-react";
import { IMAGES, BRAND_FULL, INSTITUTIONAL, RATING, wa } from "@/data/site";

const HIGHLIGHTS = [
  { icon: Star, label: `${RATING.google.value} no Google`, color: "ambar" },
  { icon: Heart, label: "Cuidado animal", color: "verde" },
  { icon: Wheat, label: "Produtos agrícolas", color: "campo" },
  { icon: Wrench, label: "Ferragens & ferramentas", color: "terra" },
];

export default function About() {
  return (
    <section id="sobre" data-testid="about-section" className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 animate-blob rounded-full bg-verde/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-10 h-64 w-64 animate-blob rounded-full bg-ambar/10 blur-3xl" style={{ animationDelay: "4s" }} />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-5">
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] shadow-hover">
                <img
                  src={IMAGES.aboutA}
                  alt="Cão ao ar livre — representação visual de cuidado animal"
                  width={800}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-4 w-[58%] overflow-hidden rounded-[1.6rem] border-4 border-[#F4F7F4] shadow-hover md:-right-8">
                <img
                  src={IMAGES.aboutB}
                  alt="Campo agrícola — representação visual"
                  width={600}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full object-cover"
                />
              </div>
              <div className="glass absolute -left-3 top-8 rounded-2xl px-4 py-3 shadow-glass md:-left-6">
                <p className="font-display text-2xl font-extrabold text-ink">{RATING.google.value}</p>
                <div className="mt-0.5 flex gap-0.5 text-ambar">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-current" />
                  ))}
                </div>
                <p className="mt-1 text-xs font-semibold text-subtle">{RATING.google.count} {RATING.google.label}</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7 lg:pl-6">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-verde">Sobre nós</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-ink md:text-5xl">
              {BRAND_FULL}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-subtle">{INSTITUTIONAL}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 text-lg leading-relaxed text-subtle">
              Em Torre de Vilela, reunimos num só espaço soluções para quem cuida de animais e para quem precisa de produtos agrícolas, ferragens e ferramentas no dia a dia.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 font-display text-base font-semibold text-ink">
              Nutrição animal · Agricultura · Ferragens · Ferramentas
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {HIGHLIGHTS.map(({ icon: Icon, label, color }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-black/5 bg-white p-4 shadow-soft transition-transform duration-300 hover:-translate-y-1"
                >
                  <span className={`grid h-9 w-9 place-items-center rounded-xl bg-${color}-light text-${color}`}>
                    <Icon className="h-4 w-4" strokeWidth={2.3} />
                  </span>
                  <p className="mt-2.5 text-xs font-bold leading-snug text-ink">{label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <a
              href={wa("Olá Woof Gang! Gostaria de conhecer melhor a loja.")}
              target="_blank"
              rel="noreferrer"
              data-testid="about-cta"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-verde px-7 py-3.5 text-sm font-bold text-white shadow-soft transition-transform duration-300 hover:scale-105"
            >
              Falar connosco
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
