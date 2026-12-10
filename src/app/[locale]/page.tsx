import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Contact from '@/components/sections/estudio/Contact';
import Demos from '@/components/sections/estudio/Demos';
import Faq from '@/components/sections/estudio/Faq';
import HowItWorks from '@/components/sections/estudio/HowItWorks';
import Includes from '@/components/sections/estudio/Includes';
import Libraries from '@/components/sections/estudio/Libraries';
import QuienLoHace from '@/components/sections/estudio/QuienLoHace';
import StudioHero from '@/components/sections/estudio/StudioHero';
import { whatsappHref } from '@/config/contact';
import { DEMOS, demosConTexto } from '@/config/demos';
import { DEFAULT_LOCALE, isLocale, type Locale } from '@/config/locales';
import { studioLinks } from '@/config/navigation';
import { getCommonMessages, getEstudioMessages } from '@/services/messages';

/**
 * Home del estudio: la vitrina. Arriba, la demo real del kit al lado de la
 * promesa; después cómo se llega de un Instagram a esa web, qué incluye, las
 * preguntas y el WhatsApp; al pie, las librerías.
 * Server Component: todo el copy llega resuelto en el HTML servido.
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
  const demos = demosConTexto(DEMOS, messages.demos.items);

  return (
    <>
      <Header messages={common} links={studioLinks(safe, demos.length > 0)} locale={safe} tono="claro" />
      <main id="contenido" className="pt-[4.25rem]">
        <StudioHero messages={messages.hero} whatsapp={whatsapp} demo={demos[0] ?? null} />
        <HowItWorks messages={messages.how} />
        <Includes messages={messages.includes} />
        <Demos messages={messages.demos} demos={demos} />
        <QuienLoHace messages={messages.quien} />
        <Faq messages={messages.faq} />
        <Contact messages={messages.contact} whatsapp={whatsapp} />
        <Libraries messages={messages.libraries} locale={safe} />
      </main>
      <Footer messages={common} variant="studio" />
    </>
  );
}
