import type { Painting, Locale } from '$lib/types';

export const formatPrice = (price: number): string =>
  price.toLocaleString('de-DE') + ' €';

export const getSubtitle = (painting: Painting, locale: Locale): string | null =>
  painting.subtitle?.[locale] ?? null;

export const getMaterial = (painting: Painting, locale: Locale): string =>
  painting.material[locale];

export const getAlt = (painting: Painting, locale: Locale): string =>
  painting.image.alt[locale];

export const buildMailtoHref = (email: string, subject: string, body: string): string =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
