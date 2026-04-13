import type { Painting } from "$lib/types";

export const paintings: Painting[] = [
  {
    id: 1,
    title: "LUCE TOSCANA",
    subtitle: { de: "Toskanisches Licht", en: "Tuscan Light" },
    size: "160 x 120cm",
    material: {
      de: "Mixed Media auf Baumwollgewebe, Gerahmt mit Schattenfuge (Eiche)",
      en: "Mixed media on cotton canvas, framed with shadow gap (oak)",
    },
    year: 2025,
    price: 1400,
    sold: false,
    image: {
      src: "/images/image-1.png",
      alt: {
        de: "Abstraktes Gemälde in warmen Erdtönen, inspiriert vom toskanischen Licht",
        en: "Abstract painting in warm earth tones, inspired by Tuscan light",
      },
    },
  },
  {
    id: 2,
    title: "JUNGLE OF COLOR",
    subtitle: null,
    size: "170 x 110cm",
    material: {
      de: "Mixed Media auf Baumwollgewebe, Gerahmt mit Schattenfuge (Eiche)",
      en: "Mixed media on cotton canvas, framed with shadow gap (oak)",
    },
    year: 2025,
    price: null,
    sold: true,
    image: {
      src: "/images/image-2.png",
      alt: {
        de: "Farbenreiches abstraktes Gemälde mit lebhaften Grün- und Gelbtönen",
        en: "Colourful abstract painting with vivid greens and yellows",
      },
    },
  },

  {
    id: 3,
    title: "MORNING MIST",
    subtitle: { de: "Morgennebel", en: "Morning Mist" },
    size: "150 x 100cm",
    material: {
      de: "Mixed Media auf Baumwollgewebe, Gerahmt mit Schattenfuge (Eiche)",
      en: "Mixed media on cotton canvas, framed with shadow gap (oak)",
    },
    year: 2024,
    price: 1200,
    sold: false,
    image: {
      src: "/images/image-3.png",
      alt: {
        de: "Abstraktes Gemälde in sanften Grautönen, inspiriert von Morgennebel",
        en: "Abstract painting in soft gray tones, inspired by morning mist",
      },
    },
  },
];
