import type { MetadataRoute } from 'next';

import { LOCALES } from '@/config/locales';

const BASE = 'https://syntropysoft.com';
const PATHS = ['', '/syntropylog'] as const;

/** Las páginas reales del sitio, cada una con sus alternativas por idioma. */
export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: `${BASE}/${locale}${path}`,
      alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, `${BASE}/${l}${path}`])) },
    })),
  );
}
