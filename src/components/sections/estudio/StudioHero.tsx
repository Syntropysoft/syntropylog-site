import type { EstudioMessages } from '@/services/messages';

const PRIMARY =
  'inline-flex items-center justify-center rounded-full px-8 py-4 text-lg font-medium text-white bg-sky-500 hover:bg-sky-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300';
const SECONDARY =
  'inline-flex items-center justify-center rounded-full px-8 py-4 text-lg font-medium text-white bg-slate-700 hover:bg-slate-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300';

/**
 * Server Component: el titular es lo primero que lee el crawler.
 * Los botones dependen de la config: sin número de WhatsApp o sin demos, ese
 * botón no se renderiza, y "Cómo funciona" queda como principal.
 */
export default function StudioHero({
  messages,
  whatsapp,
  hasDemos,
}: {
  messages: EstudioMessages['hero'];
  whatsapp: string | null;
  hasDemos: boolean;
}) {
  const ctas = [
    whatsapp ? { href: whatsapp, label: messages.cta_whatsapp, external: true } : null,
    hasDemos ? { href: '#demos', label: messages.cta_demo, external: false } : null,
    { href: '#como-funciona', label: messages.cta_how, external: false },
  ].filter((c) => c !== null);

  return (
    <section className="relative py-20 md:py-32 text-center hero-spotlight-gradient">
      <div className="relative z-10 container mx-auto px-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky-300">{messages.eyebrow}</p>
        <h1 className="mt-4 text-4xl md:text-6xl font-black text-white leading-tight tracking-tight">
          {messages.title_lead}
          <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
            {messages.title_highlight}
          </span>
        </h1>

        <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto text-slate-300">{messages.subtitle}</p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          {ctas.map((cta, index) => (
            <a
              key={cta.href}
              href={cta.href}
              target={cta.external ? '_blank' : undefined}
              rel={cta.external ? 'noopener noreferrer' : undefined}
              className={index === 0 ? PRIMARY : SECONDARY}
            >
              {cta.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
