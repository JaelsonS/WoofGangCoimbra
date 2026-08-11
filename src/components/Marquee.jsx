const ITEMS = [
  "Nutrição Animal",
  "Produtos Agrícolas",
  "Ferragens",
  "Ferramentas",
  "Cuidado Animal",
  "Comércio Local",
];

const Dot = () => (
  <span className="mx-1 h-2 w-2 rounded-full bg-ambar" aria-hidden="true" />
);

export default function Marquee() {
  const loop = [...ITEMS, ...ITEMS];
  return (
    <section className="border-y border-black/5 bg-ink py-6" aria-hidden="true">
      <div className="flex overflow-hidden">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 animate-marquee items-center whitespace-nowrap">
            {loop.map((t, i) => (
              <span key={`${copy}-${i}`} className="flex items-center">
                <span className="px-8 font-display text-2xl font-semibold tracking-tight text-white/90 md:text-3xl">
                  {t}
                </span>
                <Dot />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
