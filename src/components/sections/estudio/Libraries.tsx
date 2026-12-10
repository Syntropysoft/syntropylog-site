import { ENLACE } from '@/components/ui/estilos';
import type { Locale } from '@/config/locales';
import type { EstudioMessages } from '@/services/messages';

const GITHUB_ORG = 'https://github.com/Syntropysoft';

/**
 * Server Component: la segunda línea del estudio, como una franja al pie y no
 * como otra tarjeta. Quien busca las librerías sigue a `/syntropylog`.
 */
export default function Libraries({ messages, locale }: { messages: EstudioMessages['libraries']; locale: Locale }) {
  return (
    <section id="librerias" className="container mx-auto scroll-mt-24 px-5 py-14 md:px-6 md:py-16">
      <div className="grid gap-6 border-t border-linea pt-10 md:grid-cols-[0.8fr_2fr]">
        <div>
          <h2 className="font-titulos text-2xl leading-tight">{messages.title}</h2>
          <p className="mt-2 text-sm text-tinta-suave">{messages.subtitle}</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold">{messages.syntropylog.name}</h3>
          <p className="mt-1.5 max-w-[62ch] text-tinta-suave">{messages.syntropylog.description}</p>
          <div className="mt-3 flex flex-wrap gap-x-7">
            <a href={`/${locale}/syntropylog`} className={ENLACE}>
              {messages.syntropylog.cta}
            </a>
            <a href={GITHUB_ORG} target="_blank" rel="noopener noreferrer" className={ENLACE}>
              {messages.github_cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
