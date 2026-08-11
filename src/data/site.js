export const BRAND = "Woof Gang";
export const BRAND_FULL = "Woof Gang - Cuidado & Nutrição Animal";
export const TAGLINE = "Cuidado & Nutrição Animal";

export const PHONE = "918 863 328";
export const PHONE_TEL = "+351918863328";
export const WHATSAPP = "https://wa.me/351918863328";
export const FACEBOOK =
  "https://www.facebook.com/p/Woof-Gang-61560208486685/";

export const ADDRESS_BUILDING = "Edifício Ónix";
export const ADDRESS_STREET = "R. de Alcorredores 115, Fração G";
export const ADDRESS_POSTAL = "3020-923 Torre de Vilela";
export const CITY = "Torre de Vilela";
export const ADDRESS_FULL =
  "Edifício Ónix, R. de Alcorredores 115, Fração G, 3020-923 Torre de Vilela";

export const MAPS_QUERY = encodeURIComponent(ADDRESS_FULL);
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${MAPS_QUERY}`;
export const MAPS_EMBED = `https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`;

/** Known public note only — not a full weekly schedule. */
export const HOURS_NOTE = "Aberto · Fecha às 19:00";

export const wa = (msg) => `${WHATSAPP}?text=${encodeURIComponent(msg)}`;

export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Categorias", href: "#categorias" },
  { label: "Contacto", href: "#contacto" },
];

export const INSTITUTIONAL =
  "Empresa dedicada à revenda e comercialização de produtos agrícolas, ferragens, ferramentas e nutrição animal.";

export const IMAGES = {
  aboutA: "/images/hero.jpg",
  aboutB: "/images/about-campo.jpg",
  nutrition: "/images/nutricao.jpg",
  agriculture: "/images/agricultura.jpg",
  hardware: "/images/ferragens.jpg",
  tools: "/images/ferramentas.jpg",
  cta: "/images/cta.jpg",
};

export const CATEGORIES = [
  {
    id: "nutricao",
    name: "Nutrição Animal",
    desc: "Produtos relacionados com alimentação e cuidado nutricional animal.",
    img: IMAGES.nutrition,
    color: "verde",
    icon: "Bone",
  },
  {
    id: "agricolas",
    name: "Produtos Agrícolas",
    desc: "Soluções e produtos destinados ao contexto agrícola.",
    img: IMAGES.agriculture,
    color: "campo",
    icon: "Wheat",
  },
  {
    id: "ferragens",
    name: "Ferragens",
    desc: "Produtos e acessórios de ferragem para diferentes necessidades.",
    img: IMAGES.hardware,
    color: "ambar",
    icon: "Wrench",
  },
  {
    id: "ferramentas",
    name: "Ferramentas",
    desc: "Ferramentas para utilização doméstica, profissional e agrícola.",
    img: IMAGES.tools,
    color: "terra",
    icon: "Hammer",
  },
];

export const AREAS = [
  {
    id: "cuidado",
    eyebrow: "Cuidado & Nutrição",
    title: "Nutrição e cuidado animal",
    desc: "Uma área dedicada à alimentação e ao bem-estar dos animais, com soluções pensadas para o dia a dia de quem cuida.",
    img: IMAGES.nutrition,
  },
  {
    id: "campo",
    eyebrow: "Agricultura",
    title: "Soluções para o campo",
    desc: "Produtos agrícolas pensados para apoiar o trabalho no campo e as necessidades do contexto rural.",
    img: IMAGES.agriculture,
  },
  {
    id: "oficina",
    eyebrow: "Ferragens & Ferramentas",
    title: "Ferragens e ferramentas",
    desc: "Ferragens e ferramentas para uso doméstico, profissional e agrícola — tudo reunido num só espaço.",
    img: IMAGES.hardware,
  },
];

export const DIFFERENTIALS = [
  {
    title: "Variedade",
    desc: "Produtos para diferentes necessidades — dos animais ao campo.",
    icon: "Layers",
  },
  {
    title: "Cuidado Animal",
    desc: "Foco em nutrição e cuidado animal, com proximidade no atendimento.",
    icon: "Heart",
  },
  {
    title: "Soluções para o Campo",
    desc: "Produtos agrícolas, ferramentas e ferragens no mesmo espaço.",
    icon: "Trees",
  },
  {
    title: "Atendimento Próximo",
    desc: "Uma experiência de comércio local e contacto direto.",
    icon: "Handshake",
  },
];

export const REVIEWS = [
  {
    name: "Vânia Couto",
    text: "Óptimo atendimento e variados produtos",
    initial: "V",
    color: "verde",
    source: "Pública",
  },
  {
    name: "Jorge Barata",
    text: "Cool",
    initial: "J",
    color: "ambar",
    source: "Pública",
  },
];

export const RATING = {
  google: { value: "5,0", count: 2, label: "opiniões no Google" },
  infobel: { value: "5/5", count: 3, label: "críticas no Infobel" },
};
