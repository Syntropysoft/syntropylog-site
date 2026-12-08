import type { EstudioMessages } from '@/services/messages';

/** Server Component. Sin número de WhatsApp cargado no se renderiza: no hay a dónde mandar. */
export default function Contact({ messages, whatsapp }: { messages: EstudioMessages['contact']; whatsapp: string | null }) {
  if (!whatsapp) return null;

  return (
    <section id="contacto" className="py-20 bg-sky-900/40 scroll-mt-24">
      <div className="container mx-auto max-w-2xl px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white">{messages.title}</h2>
        <p className="mt-4 text-lg text-slate-300">{messages.body}</p>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-sky-500 px-8 py-4 text-lg font-medium text-white transition-colors hover:bg-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
        >
          {messages.cta}
        </a>
      </div>
    </section>
  );
}
