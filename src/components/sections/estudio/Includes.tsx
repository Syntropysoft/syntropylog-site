import type { EstudioMessages } from '@/services/messages';

/** Server Component: qué entra en el abono. Sin precio: se pasa por mensaje. */
export default function Includes({ messages }: { messages: EstudioMessages['includes'] }) {
  return (
    <section id="incluye" className="py-20 bg-slate-900/40 scroll-mt-24">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center">{messages.title}</h2>
        <p className="mt-4 max-w-2xl mx-auto text-center text-slate-300">{messages.subtitle}</p>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {messages.items.map((item) => (
            <li key={item.title} className="rounded-xl border border-slate-700 bg-slate-800/70 p-6">
              <h3 className="text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
