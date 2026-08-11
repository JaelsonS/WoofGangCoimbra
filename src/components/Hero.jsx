import { useEffect, useRef, useState } from "react";
import { IconWhatsApp } from "@/components/BrandIcons";
import { HERO_SLIDES } from "@/lib/images";
import { wa, BRAND } from "@/data/site";

const INTERVAL_MS = 7000;

const IconArrowRight = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);

const IconArrowDown = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
    <path d="M12 5v14M19 12l-7 7-7-7" />
  </svg>
);

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [carouselReady, setCarouselReady] = useState(false);
  const timer = useRef(null);
  const slide = HERO_SLIDES[index];
  const isFirst = index === 0;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setCarouselReady(true), 4000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!carouselReady || reduceMotion || paused || HERO_SLIDES.length < 2) return undefined;
    timer.current = setInterval(() => {
      setIndex((i) => (i + 1) % HERO_SLIDES.length);
    }, INTERVAL_MS);
    return () => clearInterval(timer.current);
  }, [carouselReady, reduceMotion, paused]);

  useEffect(() => {
    if (!carouselReady || index === 0) return undefined;
    const next = HERO_SLIDES[(index + 1) % HERO_SLIDES.length];
    const img = new Image();
    img.src = window.matchMedia("(max-width: 768px)").matches
      ? next.srcMobile || next.src
      : next.src;
    return undefined;
  }, [index, carouselReady]);

  const onHeroImgLoad = () => {
    const paint = document.getElementById("lcp-hero");
    if (paint) {
      paint.style.opacity = "0";
      window.setTimeout(() => paint.remove(), 300);
    }
  };

  return (
    <section
      id="inicio"
      data-testid="hero-section"
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-20 md:items-center md:pb-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Secção principal Woof Gang"
    >
      <div className="absolute inset-0 -z-10 bg-ink">
        <picture>
          <source media="(max-width: 768px)" srcSet={slide.srcMobile} />
          <img
            src={slide.src}
            alt={slide.alt}
            width={1400}
            height={900}
            sizes="100vw"
            decoding={isFirst ? "sync" : "async"}
            fetchPriority={isFirst ? "high" : "low"}
            loading={isFirst ? "eager" : "lazy"}
            onLoad={isFirst ? onHeroImgLoad : undefined}
            className={`h-full w-full object-cover ${!reduceMotion && isFirst ? "hero-kenburns" : ""}`}
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/45 to-ink/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/30 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 md:px-10">
        <p className="hero-fade mb-5 font-display text-sm font-semibold uppercase tracking-[0.28em] text-white/90 md:text-base">
          {BRAND}
        </p>

        <h1 className="hero-fade max-w-4xl font-display text-4xl font-extrabold leading-[1.02] tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-[4.6rem]" style={{ animationDelay: "0.08s" }}>
          <span className="block">Cuidado, nutrição</span>
          <span className="block">e soluções para</span>
          <span className="block text-ambar">o seu dia a dia.</span>
        </h1>

        <p className="hero-fade mt-6 max-w-2xl text-lg font-medium leading-relaxed text-white/90 md:text-xl" style={{ animationDelay: "0.16s" }}>
          Produtos para animais, agricultura, ferramentas e ferragens — reunidos num só lugar em Torre de Vilela.
        </p>

        <div className="hero-fade mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "0.24s" }}>
          <a
            href={wa("Olá Woof Gang! Gostaria de falar convosco.")}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="hero-cta-falar"
            className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-white px-7 py-4 text-base font-bold text-ink shadow-hover transition-transform duration-300 hover:scale-105"
          >
            <IconWhatsApp className="h-5 w-5 text-verde transition-transform duration-300 group-hover:scale-110" />
            Falar connosco
          </a>
          <a
            href="#sobre"
            data-testid="hero-cta-conhecer"
            className="group inline-flex min-h-12 items-center gap-2.5 rounded-full border border-white/35 bg-white/10 px-7 py-4 text-base font-bold text-white backdrop-blur-sm transition-transform duration-300 hover:scale-105 hover:bg-white/20"
          >
            <IconArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            Conhecer a loja
          </a>
        </div>

        <div className="mt-10 flex items-center gap-2" role="tablist" aria-label="Selecionar imagem do destaque">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.alt}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={s.alt}
              data-testid={`hero-dot-${i}`}
              onClick={() => setIndex(i)}
              className={`min-h-11 min-w-11 rounded-full p-2 transition-colors ${
                i === index ? "text-white" : "text-white/70 hover:text-white"
              }`}
            >
              <span
                className={`block h-2 rounded-full transition-[width,background-color] duration-300 ${
                  i === index ? "w-8 bg-white" : "w-2 bg-current"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <a
        href="#sobre"
        className="absolute bottom-8 left-1/2 z-10 flex min-h-11 min-w-11 -translate-x-1/2 items-center justify-center text-white"
        aria-label="Ir para a secção Sobre"
        data-testid="hero-scroll-down"
      >
        <IconArrowDown className="h-6 w-6 animate-bounce" />
      </a>
    </section>
  );
}
