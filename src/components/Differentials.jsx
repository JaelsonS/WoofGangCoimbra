import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { Layers, Heart, Trees, Handshake } from "lucide-react";
import { DIFFERENTIALS } from "@/data/site";

const ICONS = { Layers, Heart, Trees, Handshake };

export default function Differentials() {
  return (
    <section id="diferenciais" data-testid="differentials-section" className="relative bg-ink py-24 text-white md:py-32">
      <div className="pointer-events-none absolute inset-0 gradient-mesh opacity-25" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-16 max-w-2xl">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-ambar">Diferenciais</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
              O que nos define.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-lg text-white/80">
              Benefícios alinhados com o posicionamento real da loja — sem exageros.
            </p>
          </Reveal>
        </div>

        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DIFFERENTIALS.map((d) => {
            const Icon = ICONS[d.icon] || Layers;
            return (
              <StaggerItem key={d.title}>
                <div className="group h-full rounded-[1.6rem] border border-white/10 bg-white/5 p-7 transition-transform duration-300 hover:-translate-y-1.5">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-ink shadow-hover transition-transform duration-300 group-hover:rotate-6">
                    <Icon className="h-6 w-6" strokeWidth={2.2} />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold">{d.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/80">{d.desc}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
