/** Image helpers. Hero uses remote stock as visual representation for the demo. */

export const unsplash = (id, w = 640, q = 65) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}&fm=jpg`;

export const HERO_SLIDES = [
  {
    src: unsplash("photo-1587300003388-59208cc962cb", 1400, 72),
    srcMobile: unsplash("photo-1587300003388-59208cc962cb", 800, 70),
    alt: "Cão ao ar livre — cuidado animal",
  },
  {
    src: unsplash("photo-1500595046743-cd271d694d30", 1400, 70),
    srcMobile: unsplash("photo-1500595046743-cd271d694d30", 800, 68),
    alt: "Campo e agricultura",
  },
  {
    src: unsplash("photo-1450778869180-41d0601e046e", 1400, 70),
    srcMobile: unsplash("photo-1450778869180-41d0601e046e", 800, 68),
    alt: "Cão e gato — nutrição e companhia",
  },
  {
    src: unsplash("photo-1504148455328-c376907d081c", 1400, 70),
    srcMobile: unsplash("photo-1504148455328-c376907d081c", 800, 68),
    alt: "Ferramentas para o dia a dia",
  },
];
