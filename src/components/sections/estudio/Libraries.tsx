import type { Locale } from '@/config/locales';
import type { EstudioMessages } from '@/services/messages';

const GITHUB_ORG = 'https://github.com/Syntropysoft';

/** Server Component: la segunda línea del estudio, con la vuelta a la landing de SyntropyLog. */
export default function Libraries({ messages, locale }: { messages: EstudioMessages['libraries']; locale: Locale }) {
  return (
    <section id="librerias" className="py-20 scroll-mt-24">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center">{messages.title}</h2>
        <p className="mt-4 max-w-2xl mx-auto text-center text-slate-300">{messages.subtitle}</p>
        <div className="mt-12 mx-auto max-w-3xl rounded-xl border border-sky-700/40 bg-sky-900/40 p-8">
          <h3 className="text-2xl font-bold text-white">{messages.syntropylog.name}</h3>
          <p className="mt-3 text-slate-300">{messages.syntropylog.description}</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <a
              href={`/${locale}/syntropylog`}
              className="inline-flex items-center justify-center rounded-full bg-sky-500 px-6 py-3 font-medium text-white transition-colors hover:bg-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              {messages.syntropylog.cta}
            </a>
            <a
              href={GITHUB_ORG}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-slate-700 px-6 py-3 font-medium text-white transition-colors hover:bg-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              {messages.github_cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
