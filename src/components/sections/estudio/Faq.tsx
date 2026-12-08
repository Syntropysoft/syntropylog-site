import type { EstudioMessages } from '@/services/messages';

/** Server Component: `<details>` nativo, accesible con teclado y sin JS. */
export default function Faq({ messages }: { messages: EstudioMessages['faq'] }) {
  return (
    <section id="preguntas" className="py-20 bg-slate-900/40 scroll-mt-24">
      <div className="container mx-auto max-w-3xl px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center">{messages.title}</h2>
        <div className="mt-12 divide-y divide-slate-700 rounded-xl border border-slate-700 bg-slate-800/70">
          {messages.items.map((item) => (
            <details key={item.q} className="group p-6">
              <summary className="cursor-pointer list-none font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 rounded">
                {item.q}
              </summary>
              <p className="mt-3 text-slate-300">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
