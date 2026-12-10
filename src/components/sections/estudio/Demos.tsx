import { ENLACE, TITULO_SECCION } from '@/components/ui/estilos';
import type { Demo } from '@/config/demos';
import type { EstudioMessages } from '@/services/messages';

type DemoConTexto = Demo & { name: string; description: string };

/**
 * Server Component: el listado por rubro. La primera demo ya está en el hero, así
 * que esta sección aparece recién con dos o más (cuando la ficha 075 sume
 * plantillas). Con una sola, repetiría lo de arriba.
 */
export default function Demos({ messages, demos }: { messages: EstudioMessages['demos']; demos: DemoConTexto[] }) {
  if (demos.length < 2) return null;

  return (
    <section id="demos" className="container mx-auto scroll-mt-24 px-5 py-16 md:px-6 md:py-24">
      <h2 className={TITULO_SECCION}>{messages.title}</h2>
      <p className="mt-3 max-w-[60ch] text-tinta-suave">{messages.subtitle}</p>
      <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
        {demos.map((demo) => (
          <li key={demo.key} className="border-t border-linea py-5">
            <h3 className="font-titulos text-xl">{demo.name}</h3>
            <p className="mt-1.5 text-tinta-suave">{demo.description}</p>
            <a href={demo.href} target="_blank" rel="noopener noreferrer" className={`mt-2 ${ENLACE}`}>
              {messages.cta}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
