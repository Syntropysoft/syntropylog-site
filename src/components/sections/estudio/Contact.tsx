import { BOTON_SOBRE_OSCURO } from '@/components/ui/estilos';
import type { EstudioMessages } from '@/services/messages';

/** Server Component. Sin número de WhatsApp cargado no se renderiza: no hay a dónde mandar. */
export default function Contact({ messages, whatsapp }: { messages: EstudioMessages['contact']; whatsapp: string | null }) {
  if (!whatsapp) return null;

  return (
    <section id="contacto" className="oscuro scroll-mt-24 bg-petroleo-hondo text-papel">
      <div className="container mx-auto px-5 py-16 md:px-6 md:py-20">
        <h2 className="font-titulos text-3xl leading-tight md:text-[2.6rem]">{messages.title}</h2>
        <p className="mt-4 max-w-[52ch] text-lg text-slate-200">{messages.body}</p>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`mt-8 ${BOTON_SOBRE_OSCURO}`}>
          {messages.cta}
        </a>
      </div>
    </section>
  );
}
