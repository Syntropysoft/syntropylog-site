import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Contact from '@/components/sections/estudio/Contact';
import Demos from '@/components/sections/estudio/Demos';
import Faq from '@/components/sections/estudio/Faq';
import HowItWorks from '@/components/sections/estudio/HowItWorks';
import Includes from '@/components/sections/estudio/Includes';
import Libraries from '@/components/sections/estudio/Libraries';
import StudioHero from '@/components/sections/estudio/StudioHero';
import { whatsappHref } from '@/config/contact';
import { DEMOS } from '@/config/demos';
import { DEFAULT_LOCALE, isLocale, type Locale } from '@/config/locales';
import { studioLinks } from '@/config/navigation';
import { getCommonMessages, getEstudioMessages } from '@/services/messages';

/**
 * Home del estudio: webs para comercios (clientes y demos) y, abajo, las
 * librerías. Server Component: todo el copy llega resuelto en el HTML servido.
 * La landing de SyntropyLog vive en /[locale]/syntropylog.
 */
export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const [messages, common] = await Promise.all([getEstudioMessages(safe), getCommonMessages(safe)]);

  const whatsapp = whatsappHref(messages.contact.whatsapp_message);
  const hasDemos = DEMOS.some((demo) => messages.demos.items[demo.key]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-950 via-sky-900 to-sky-950 text-white">
      <Header messages={common} links={studioLinks(safe, hasDemos)} />
      <main className="pt-20">
        <StudioHero messages={messages.hero} whatsapp={whatsapp} hasDemos={hasDemos} />
        <HowItWorks messages={messages.how} />
        <Includes messages={messages.includes} />
        <Demos messages={messages.demos} demos={DEMOS} />
        <Faq messages={messages.faq} />
        <Contact messages={messages.contact} whatsapp={whatsapp} />
        <Libraries messages={messages.libraries} locale={safe} />
      </main>
      <Footer messages={common} variant="studio" />
    </div>
  );
}
