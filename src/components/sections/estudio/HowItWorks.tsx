import type { EstudioMessages } from '@/services/messages';

/** Server Component: los tres pasos, numerados con una lista ordenada real. */
export default function HowItWorks({ messages }: { messages: EstudioMessages['how'] }) {
  return (
    <section id="como-funciona" className="py-20 scroll-mt-24">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center">{messages.title}</h2>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {messages.steps.map((step, index) => (
            <li key={step.title} className="rounded-xl border border-sky-700/40 bg-sky-900/40 p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sky-500 text-lg font-bold text-white" aria-hidden="true">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">{step.title}</h3>
              <p className="mt-2 text-slate-300">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
