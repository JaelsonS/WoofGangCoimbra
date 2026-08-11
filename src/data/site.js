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
  aboutA:
    "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=70&fm=jpg",
  aboutB:
    "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=600&q=70&fm=jpg",
  nutrition:
    "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=800&q=70&fm=jpg",
  agriculture:
    "https://images.unsplash.com/photo-1500937386664-56d1dfef3850?auto=format&fit=crop&w=800&q=70&fm=jpg",
  hardware:
    "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=800&q=70&fm=jpg",
  tools:
    "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=70&fm=jpg",
  cta:
    "https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1200&q=70&fm=jpg",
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
