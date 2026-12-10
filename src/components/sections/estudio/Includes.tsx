import { TITULO_SECCION } from '@/components/ui/estilos';
import type { EstudioMessages } from '@/services/messages';

/**
 * Server Component: qué entra en la cuota. Una lista con filetes, no seis tarjetas
 * iguales: se lee de corrido y cada ítem tiene el peso de su título.
 */
export default function Includes({ messages }: { messages: EstudioMessages['includes'] }) {
  return (
    <section id="incluye" className="scroll-mt-24 bg-papel-hondo">
      <div className="container mx-auto grid gap-10 px-5 py-16 md:grid-cols-[0.8fr_2fr] md:px-6 md:py-24">
        <div>
          <h2 className={TITULO_SECCION}>{messages.title}</h2>
          <p className="mt-3 text-tinta-suave">{messages.subtitle}</p>
        </div>
        <ul className="grid gap-x-12 md:grid-cols-2">
          {messages.items.map((item) => (
            <li key={item.title} className="border-t border-linea py-5">
              <h3 className="font-titulos text-xl">{item.title}</h3>
              <p className="mt-1.5 text-tinta-suave">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
