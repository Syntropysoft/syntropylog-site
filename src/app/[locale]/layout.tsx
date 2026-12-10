import type { Metadata } from 'next';

import '../globals.css';
import { cuerpo, titulos } from '../fonts';
import { DEFAULT_LOCALE, isLocale, LOCALES, type Locale } from '@/config/locales';
import { getCommonMessages } from '@/services/messages';

/**
 * Los únicos segmentos válidos son los locales soportados.
 *
 * Con `dynamicParams = false`, cualquier otra ruta de un segmento devuelve 404
 * en vez de renderizar la home. Sin esto, `[locale]` se tragaba TODO:
 * /admin, /robots.txt y /esto-no-existe respondían 200 con la portada, que es
 * contenido duplicado infinito para un crawler.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

/** Íconos chicos del faro: el PNG original pesa 691 KB y se mostraba a 16 px. */
const ICONOS: Metadata['icons'] = {
  icon: [{ url: '/faro-48.png', type: 'image/png', sizes: '48x48' }],
  apple: [{ url: '/faro-180.png', sizes: '180x180' }],
};

/**
 * Título y descripción por idioma. Antes vivían fijos y en español en el layout
 * raíz, así que /en se anunciaba en castellano y las dos rutas competían por el
 * mismo texto en los resultados de búsqueda.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const { meta } = await getCommonMessages(safe);

  return {
    metadataBase: new URL('https://syntropysoft.com'),
    title: meta.title,
    description: meta.description,
    icons: ICONOS,
    alternates: {
      canonical: `/${safe}`,
      languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}`])),
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `/${safe}`,
      siteName: 'SyntropySoft',
      locale: safe,
      type: 'website',
    },
  };
}

/**
 * Layout raíz de cada idioma: es dueño del `<html>`, así que `lang` dice el idioma
 * del documento servido (antes era `en` fijo también en `/es`). El enlace «Saltar
 * al contenido» es lo primero que alcanza el teclado; cada página pone
 * `id="contenido"` en su `<main>`.
 */
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const { a11y } = await getCommonMessages(safe);

  return (
    <html lang={safe} className={`${titulos.variable} ${cuerpo.variable}`}>
      <body>
        <a href="#contenido" className="saltar">
          {a11y.skip}
        </a>
        {children}
      </body>
    </html>
  );
}
