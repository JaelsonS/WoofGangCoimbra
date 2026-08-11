import { Reveal } from "@/components/Reveal";
import { AREAS, wa } from "@/data/site";

export default function Areas() {
  return (
    <section id="solucoes" data-testid="areas-section" className="relative bg-white py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 gradient-mesh opacity-50" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-14 max-w-2xl">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-ambar">Soluções</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-ink md:text-5xl">
              Do cuidado animal ao trabalho no campo.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-lg text-subtle">
              A Woof Gang não é apenas uma loja de animais — é um ponto de encontro entre nutrição animal, agricultura e soluções práticas.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-8">
          {AREAS.map((area, i) => {
            const reverse = i % 2 === 1;
            return (
              <Reveal key={area.id} delay={i * 0.05}>
                <article
                  data-testid={`area-${area.id}`}
                  className={`grid items-center gap-8 overflow-hidden rounded-[2rem] border border-black/5 bg-[#F4F7F4] lg:grid-cols-2 ${
                    reverse ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="relative aspect-[16/11] overflow-hidden lg:aspect-auto lg:min-h-[320px]">
                    <img
                      src={area.img}
                      alt={`${area.title} — representação visual`}
                      width={800}
                      height={520}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-8 md:p-12">
                    <span className="text-xs font-bold uppercase tracking-[0.22em] text-verde">
                      {area.eyebrow}
                    </span>
                    <h3 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink">
                      {area.title}
                    </h3>
                    <p className="mt-4 text-lg leading-relaxed text-subtle">{area.desc}</p>
                    <a
                      href={wa(`Olá Woof Gang! Tenho interesse em: ${area.title}.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition-transform duration-300 hover:scale-105"
                    >
                      Pedir informação
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
