import type { DemoConTexto } from '@/config/demos';

import Celular from './Celular';

/**
 * La demo en dos celulares, con el haz del faro apuntando al primero. Server Component.
 *
 * Angosto, uno debajo del otro; desde `sm`, uno al lado del otro y el segundo un
 * poco más abajo. El haz es decoración (`aria-hidden`): el ámbar del logo, no un
 * degradé de moda.
 */
export default function Vitrina({ demo }: { demo: DemoConTexto }) {
  return (
    <div
      id="demo"
      className="relative mx-auto grid w-full max-w-[300px] scroll-mt-24 gap-10 sm:max-w-[560px] sm:grid-cols-2 sm:gap-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[30%] top-[10%] hidden h-[40%] w-[45%] bg-gradient-to-r from-ambar/0 via-ambar/25 to-ambar/50 [clip-path:polygon(0_50%,100%_0,100%_100%)] lg:block"
      />
      {demo.capturas.map((captura, i) => (
        <div key={captura.key} className={i > 0 ? 'sm:mt-16' : undefined}>
          <Celular
            captura={captura}
            href={demo.href}
            prioridad={i === 0}
            rotulo={i === 0 ? <span className="font-semibold text-tinta">{demo.name}.</span> : null}
          />
        </div>
      ))}
    </div>
  );
}
