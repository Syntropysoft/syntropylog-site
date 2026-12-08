import type { Demo } from '@/config/demos';
import type { EstudioMessages } from '@/services/messages';

/**
 * Server Component. Solo se muestran las demos que tienen link en la config y
 * texto en el locale; si no queda ninguna, la sección no se renderiza.
 */
export default function Demos({ messages, demos }: { messages: EstudioMessages['demos']; demos: Demo[] }) {
  const visible = demos.flatMap((demo) => {
    const copy = messages.items[demo.key];
    return copy ? [{ ...demo, ...copy }] : [];
  });
  if (visible.length === 0) return null;

  return (
    <section id="demos" className="py-20 scroll-mt-24">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center">{messages.title}</h2>
        <p className="mt-4 max-w-2xl mx-auto text-center text-slate-300">{messages.subtitle}</p>
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((demo) => (
            <li key={demo.key} className="flex flex-col rounded-xl border border-slate-700 bg-slate-800/70 p-6">
              <h3 className="text-lg font-bold text-white">{demo.name}</h3>
              <p className="mt-2 flex-grow text-sm text-slate-300">{demo.description}</p>
              <a
                href={demo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center rounded-full bg-sky-500 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                {messages.cta}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
