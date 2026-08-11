import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { Star, Quote } from "lucide-react";
import { REVIEWS, RATING } from "@/data/site";

export default function Reviews() {
  return (
    <section id="opinioes" data-testid="reviews-section" className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 animate-blob rounded-full bg-ambar/15 blur-3xl" />
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-verde">Opiniões</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-ink md:text-5xl">
                O que dizem sobre a Woof Gang.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 space-y-4">
                <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-soft">
                  <p className="text-xs font-bold uppercase tracking-wide text-subtle">Google</p>
                  <div className="mt-2 flex items-end gap-3">
                    <p className="font-display text-5xl font-extrabold leading-none text-ink">
                      {RATING.google.value}
                    </p>
                    <div>
                      <div className="flex gap-0.5 text-ambar">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <p className="mt-1 text-sm font-semibold text-subtle">
                        {RATING.google.count} {RATING.google.label}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-soft">
                  <p className="text-xs font-bold uppercase tracking-wide text-subtle">Infobel</p>
                  <div className="mt-2 flex items-end gap-3">
                    <p className="font-display text-5xl font-extrabold leading-none text-ink">
                      {RATING.infobel.value}
                    </p>
                    <p className="pb-1 text-sm font-semibold text-subtle">
                      {RATING.infobel.count} {RATING.infobel.label}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Stagger className="grid gap-5 sm:grid-cols-2">
            {REVIEWS.map((r, i) => (
              <StaggerItem key={i}>
                <div className="group relative h-full rounded-3xl border border-black/5 bg-white p-6 shadow-soft transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-hover">
                  <Quote className={`h-7 w-7 text-${r.color}`} />
                  <p className="mt-3 text-[15px] leading-relaxed text-ink">&ldquo;{r.text}&rdquo;</p>
                  <div className="mt-5 flex items-center gap-3">
                    <span className={`grid h-10 w-10 place-items-center rounded-full bg-${r.color} font-display text-sm font-bold text-white`}>
                      {r.initial}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-ink">{r.name}</p>
                      <div className="flex gap-0.5 text-ambar">
                        {Array.from({ length: 5 }).map((_, k) => (
                          <Star key={k} className="h-3 w-3 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
