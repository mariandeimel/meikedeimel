export interface LocalizedString {
  de: string;
  en: string;
}

export interface PaintingImage {
  src: string;
  alt: LocalizedString;
}

export interface Painting {
  id: number;
  title: string;
  subtitle: LocalizedString | null;
  size: string;
  material: LocalizedString;
  year: number;
  price: number | null;
  sold: boolean;
  image: PaintingImage;
}

export type Locale = 'de' | 'en';
