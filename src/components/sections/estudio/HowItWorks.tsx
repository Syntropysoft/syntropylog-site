import { TITULO_SECCION } from '@/components/ui/estilos';
import type { EstudioMessages } from '@/services/messages';

/**
 * Server Component: los tres pasos como una línea de tiempo (hoy, 72 horas, tu
 * visto bueno), con una lista ordenada real. Antes eran tres tarjetas iguales con
 * un número en un círculo.
 */
export default function HowItWorks({ messages }: { messages: EstudioMessages['how'] }) {
  return (
    <section id="como-funciona" className="container mx-auto scroll-mt-24 px-5 py-16 md:px-6 md:py-24">
      <h2 className={TITULO_SECCION}>{messages.title}</h2>
      <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
        {messages.steps.map((step) => (
          <li key={step.title} className="relative border-t-2 border-petroleo pt-6">
            <span aria-hidden="true" className="absolute -top-[7px] left-0 h-3 w-3 rounded-full bg-ambar ring-2 ring-petroleo" />
            <p className="font-titulos text-lg italic text-petroleo">{step.when}</p>
            <h3 className="mt-1 text-xl font-semibold">{step.title}</h3>
            <p className="mt-2 max-w-[38ch] text-tinta-suave">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
