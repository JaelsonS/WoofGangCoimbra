import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { ArrowRight, Bone, Wheat, Wrench, Hammer } from "lucide-react";
import { CATEGORIES, wa } from "@/data/site";

const ICONS = { Bone, Wheat, Wrench, Hammer };

const CategoryCard = ({ s }) => {
  const Icon = ICONS[s.icon] || Wheat;
  return (
    <div
      data-testid={`category-card-${s.id}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.8rem] border border-black/5 bg-white shadow-soft transition-[transform,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-hover"
    >
      <div className="relative h-48 shrink-0 overflow-hidden">
        <img
          src={s.img}
          alt={`${s.name} — área de atuação`}
          width={800}
          height={384}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
        <span
          className={`absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-2xl bg-${s.color} text-white shadow-lg transition-transform duration-500 group-hover:rotate-12`}
        >
          <Icon className="h-5 w-5" strokeWidth={2.3} />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold text-ink">{s.name}</h3>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-subtle">{s.desc}</p>
        <a
          href={wa(`Olá Woof Gang! Gostaria de saber mais sobre: ${s.name}.`)}
          target="_blank"
          rel="noreferrer"
          data-testid={`category-more-${s.id}`}
          className={`mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-bold text-${s.color}`}
        >
          Pedir informação
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </div>
    </div>
  );
};

export default function Categories() {
  return (
    <section id="categorias" data-testid="categories-section" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-14 max-w-2xl">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-campo">Categorias</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-ink md:text-5xl">
              Quatro áreas. Um só espaço.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-lg text-subtle">
              Nutrição animal, produtos agrícolas, ferragens e ferramentas — as áreas de atuação da Woof Gang.
            </p>
          </Reveal>
        </div>

        <Stagger className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((s) => (
            <StaggerItem key={s.id} className="h-full">
              <CategoryCard s={s} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
