import { ENLACE, TITULO_SECCION } from '@/components/ui/estilos';
import { LINKEDIN_URL } from '@/config/contact';
import type { EstudioMessages } from '@/services/messages';

/**
 * Server Component: quién está detrás y qué gana el comercio con eso. La
 * experiencia va genérica (entornos bancarios, sin empleadores ni clientes por
 * nombre) y el detalle queda en el perfil laboral (Gabriel, 2026-12-10). Sin foto.
 */
export default function QuienLoHace({ messages }: { messages: EstudioMessages['quien'] }) {
  return (
    <section id="quien" className="container mx-auto scroll-mt-24 px-5 py-16 md:px-6 md:py-24">
      <div className="grid gap-8 md:grid-cols-[0.8fr_2fr]">
        <h2 className={TITULO_SECCION}>{messages.title}</h2>
        <div>
          <p className="font-titulos text-2xl leading-tight">{messages.name}</p>
          <p className="mt-1 text-tinta-suave">{messages.role}</p>
          <div className="mt-5 max-w-[62ch] space-y-2 border-l-2 border-ambar pl-5 leading-relaxed">
            {messages.lines.map((linea) => (
              <p key={linea}>{linea}</p>
            ))}
          </div>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={`${ENLACE} mt-3`}>
            {messages.linkedin_cta}
          </a>

          <h3 className="mt-10 font-titulos text-xl italic text-petroleo">{messages.promise_title}</h3>
          <ul className="mt-4 grid gap-6 md:grid-cols-3">
            {messages.promise.map((item) => (
              <li key={item.title} className="border-t border-linea pt-4">
                <p className="font-semibold">{item.title}</p>
                <p className="mt-1.5 text-tinta-suave">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
