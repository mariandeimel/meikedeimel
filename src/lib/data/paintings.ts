import type { Painting } from '$lib/types';

export const paintings: Painting[] = [
  {
    id: 1,
    title: 'LUCE TOSCANA',
    subtitle: { de: 'Toskanisches Licht', en: 'Tuscan Light' },
    size: '160 x 120cm',
    material: {
      de: 'Mixed Media auf Baumwollgewebe, Gerahmt mit Schattenfuge (Eiche)',
      en: 'Mixed media on cotton canvas, framed with shadow gap (oak)'
    },
    year: 2025,
    price: 1400,
    sold: false,
    image: {
      src: 'https://picsum.photos/seed/luce/800/600',
      alt: {
        de: 'Abstraktes Gemälde in warmen Erdtönen, inspiriert vom toskanischen Licht',
        en: 'Abstract painting in warm earth tones, inspired by Tuscan light'
      }
    }
  },
  {
    id: 2,
    title: 'JUNGLE OF COLOR',
    subtitle: null,
    size: '170 x 110cm',
    material: {
      de: 'Mixed Media auf Baumwollgewebe, Gerahmt mit Schattenfuge (Eiche)',
      en: 'Mixed media on cotton canvas, framed with shadow gap (oak)'
    },
    year: 2025,
    price: null,
    sold: true,
    image: {
      src: 'https://picsum.photos/seed/jungle/800/600',
      alt: {
        de: 'Farbenreiches abstraktes Gemälde mit lebhaften Grün- und Gelbtönen',
        en: 'Colourful abstract painting with vivid greens and yellows'
      }
    }
  }
];
