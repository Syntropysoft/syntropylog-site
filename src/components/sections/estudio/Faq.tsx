import { TITULO_SECCION } from '@/components/ui/estilos';
import type { EstudioMessages } from '@/services/messages';

/**
 * Server Component: `<details>` nativo, accesible con teclado y sin JS. Cada
 * pregunta es un toque de 44 px de alto como mínimo (antes, 24).
 */
export default function Faq({ messages }: { messages: EstudioMessages['faq'] }) {
  return (
    <section id="preguntas" className="container mx-auto grid scroll-mt-24 gap-10 px-5 py-16 md:grid-cols-[0.8fr_2fr] md:px-6 md:py-24">
      <h2 className={TITULO_SECCION}>{messages.title}</h2>
      <div className="border-b border-linea">
        {messages.items.map((item) => (
          <details key={item.q} className="group border-t border-linea">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {item.q}
              <span aria-hidden="true" className="font-titulos text-2xl text-petroleo transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="max-w-[62ch] pb-5 text-tinta-suave">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
