import type { Locale } from './locales';

/** Los destinos son datos, no traducciones: solo el rótulo cambia de idioma. */
export interface NavLink {
  key: string;
  href: string;
  external?: boolean;
}

const GITHUB_SYNTROPYLOG = 'https://github.com/Syntropysoft/SyntropyLog';

/** Menú de la home del estudio. "Demos" solo existe si hay demos publicadas. */
export function studioLinks(locale: Locale, hasDemos: boolean): NavLink[] {
  return [
    { key: 'webs', href: '#incluye' },
    { key: 'how', href: '#como-funciona' },
    ...(hasDemos ? [{ key: 'demos', href: '#demos' }] : []),
    { key: 'faq', href: '#preguntas' },
    { key: 'libraries', href: '#librerias' },
    { key: 'syntropylog', href: `/${locale}/syntropylog` },
  ];
}

/** Menú de /[locale]/syntropylog: el mismo que tenía cuando era la home, más la vuelta. */
export function syntropyLogLinks(locale: Locale): NavLink[] {
  return [
    { key: 'home', href: `/${locale}` },
    { key: 'syntropylog', href: '#syntropylog' },
    { key: 'principles', href: '#principles' },
    { key: 'start', href: '#start' },
    { key: 'examples', href: 'https://github.com/Syntropysoft/syntropylog-examples', external: true },
    { key: 'github', href: GITHUB_SYNTROPYLOG, external: true },
  ];
}
