/**
 * Carga de textos **en el servidor**.
 *
 * Es lo que hace que el copy llegue al HTML servido. El hook `useTranslations`
 * resuelve en el cliente dentro de un `useEffect`, así que lo que pasa por él no
 * existe para un crawler que no ejecuta JS. Las secciones que cargan el mensaje
 * reciben su texto por props desde un Server Component.
 */

import { DEFAULT_LOCALE, isLocale, type Locale } from '@/config/locales';

export interface HeroMessages {
  title_lead: string;
  title_highlight: string;
  subtitle: string;
  cta_primary: string;
  cta_secondary: string;
}

export interface ProblemMessages {
  title: string;
  lead: string;
  body: string[];
}

export interface MatrixMessages {
  title: string;
  subtitle: string;
  col_language: string;
  col_package: string;
  col_version: string;
  col_notes: string;
  notes_node: string;
  notes_python: string;
  notes_dotnet: string;
  notes_java: string;
  version_java: string;
  docs_note: string;
}

export interface PrinciplesMessages {
  title: string;
  subtitle: string;
  items: { title: string; body: string }[];
}

export interface GetStartedMessages {
  title: string;
  subtitle: string;
  footnote: string;
}

export interface AboutMessages {
  title: string;
  subtitle: string;
  opensource_title: string;
  opensource_items: [string, string][];
}

export interface SupportMessages {
  title: string;
  items: { title: string; body: string; cta: string }[];
}

export interface MetaMessages {
  title: string;
  description: string;
}

/** Textos de /[locale]/syntropylog (antes eran la home). */
export interface SyntropyLogMessages {
  meta: MetaMessages;
  hero: HeroMessages;
  problem: ProblemMessages;
  matrix: MatrixMessages;
  principles: PrinciplesMessages;
  getStarted: GetStartedMessages;
  about: AboutMessages;
  support: SupportMessages;
}

export interface CommonMessages {
  navigation: Record<string, string>;
  footer: { copyright: string; madeWith: string; studio: string };
  meta: MetaMessages;
  /** Nombres accesibles: van en el idioma de la página, no en inglés fijo. */
  a11y: { skip: string; nav: string; menu_open: string; menu_close: string; language: string };
}

/** Textos de la home: el estudio (webs para comercios + librerías). */
export interface EstudioMessages {
  hero: {
    title_lead: string;
    title_accent: string;
    subtitle: string;
    cta_whatsapp: string;
    cta_demo: string;
    /** Con `{name}`: el nombre de la demo que muestra la captura. */
    demo_alt: string;
  };
  how: { title: string; steps: { when: string; title: string; body: string }[] };
  includes: { title: string; subtitle: string; items: { title: string; body: string }[] };
  demos: {
    title: string;
    subtitle: string;
    cta: string;
    items: Record<string, { name: string; description: string }>;
  };
  quien: {
    title: string;
    name: string;
    role: string;
    lines: string[];
    promise_title: string;
    promise: { title: string; body: string }[];
    linkedin_cta: string;
  };
  faq: { title: string; items: { q: string; a: string }[] };
  libraries: {
    title: string;
    subtitle: string;
    syntropylog: { name: string; description: string; cta: string };
    github_cta: string;
  };
  contact: { title: string; body: string; cta: string; whatsapp_message: string };
}

/**
 * Lee los mensajes del locale pedido. Guard clause primero: un locale que no
 * servimos cae al default en vez de reventar el render — aunque hoy el router ya
 * devuelve 404 antes de llegar acá (`dynamicParams = false`).
 */
export async function getSyntropyLogMessages(locale: string): Promise<SyntropyLogMessages> {
  const safe: Locale = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const messages = await import(`../locales/${safe}/syntropylog.json`);
  return messages.default as SyntropyLogMessages;
}

/** Los textos de la home del estudio, con el mismo guard de locale. */
export async function getEstudioMessages(locale: string): Promise<EstudioMessages> {
  const safe: Locale = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const messages = await import(`../locales/${safe}/estudio.json`);
  return messages.default as EstudioMessages;
}

/** Los textos compartidos por header y footer, también resueltos en el servidor. */
export async function getCommonMessages(locale: string): Promise<CommonMessages> {
  const safe: Locale = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const messages = await import(`../locales/${safe}/common.json`);
  return messages.default as CommonMessages;
}
