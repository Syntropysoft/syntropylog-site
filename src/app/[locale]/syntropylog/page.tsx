import Header from '@/components/Header';
import Footer from '@/components/Footer';
import About from '@/components/sections/About';
import GetStarted from '@/components/sections/GetStarted';
import Hero from '@/components/sections/Hero';
import LanguageMatrix from '@/components/sections/LanguageMatrix';
import Principles from '@/components/sections/Principles';
import Problem from '@/components/sections/Problem';
import Support from '@/components/sections/Support';
import type { Metadata } from 'next';

import { DEFAULT_LOCALE, isLocale, LOCALES, type Locale } from '@/config/locales';
import { syntropyLogLinks } from '@/config/navigation';
import { getCommonMessages, getSyntropyLogMessages } from '@/services/messages';

/** Título, canonical y alternates propios: si no, heredaría los de la home del estudio. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const { meta } = await getSyntropyLogMessages(safe);
  const path = `/${safe}/syntropylog`;

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: path,
      languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}/syntropylog`])),
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: path,
      siteName: 'SyntropySoft',
      locale: safe,
      type: 'website',
    },
  };
}

/**
 * La landing de SyntropyLog, tal como era la home antes de que la home pasara a
 * ser el estudio. Server Component: lee los mensajes una vez y se los pasa
 * resueltos a cada sección, así el copy está en el HTML servido.
 */
export default async function SyntropyLogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const [messages, common] = await Promise.all([
    getSyntropyLogMessages(safe),
    getCommonMessages(safe),
  ]);

  return (
    <div className="oscuro min-h-screen bg-gradient-to-b from-sky-950 via-sky-900 to-sky-950 text-white">
      <Header messages={common} links={syntropyLogLinks(safe)} locale={safe} tono="oscuro" />
      <main id="contenido" className="pt-20">
        <Hero messages={messages.hero} />
        <Problem messages={messages.problem} />
        <LanguageMatrix messages={messages.matrix} />
        <Principles messages={messages.principles} />
        <GetStarted messages={messages.getStarted} />
        <About messages={messages.about} />
        <Support messages={messages.support} />
      </main>
      <Footer messages={common} variant="syntropylog" />
    </div>
  );
}
