import { BOTON_PRINCIPAL, ENLACE } from '@/components/ui/estilos';
import type { Demo } from '@/config/demos';
import type { EstudioMessages } from '@/services/messages';

import Vitrina from './Vitrina';

type DemoConTexto = Demo & { name: string; description: string };

/**
 * Server Component: el titular es lo primero que lee el crawler.
 *
 * La prueba va al lado de la promesa: si hay una demo publicada, su captura ocupa
 * la mitad del hero (abajo, en el celular). Sin número de WhatsApp o sin demo, ese
 * botón no se renderiza, en vez de publicar un link roto.
 */
export default function StudioHero({
  messages,
  whatsapp,
  demo,
}: {
  messages: EstudioMessages['hero'];
  whatsapp: string | null;
  demo: DemoConTexto | null;
}) {
  return (
    <section className="container mx-auto grid items-center gap-12 px-5 pb-16 pt-10 md:grid-cols-[1.1fr_0.9fr] md:px-6 md:pb-24 md:pt-16">
      <div>
        <h1 className="font-titulos text-[2.5rem] leading-[1.04] tracking-tight md:text-6xl">
          {messages.title_lead} <em className="text-petroleo">{messages.title_accent}</em>
        </h1>
        <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-tinta-suave">{messages.subtitle}</p>
        <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-7">
          {whatsapp ? (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={BOTON_PRINCIPAL}>
              {messages.cta_whatsapp}
            </a>
          ) : null}
          {demo ? (
            <a href={demo.href} target="_blank" rel="noopener noreferrer" className={ENLACE}>
              {messages.cta_demo}
            </a>
          ) : null}
        </div>
      </div>

      {demo ? <Vitrina demo={demo} alt={messages.demo_alt.replace('{name}', demo.name)} /> : null}
    </section>
  );
}
