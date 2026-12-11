import Image from 'next/image';
import type { ReactNode } from 'react';

import type { CapturaConTexto } from '@/config/demos';

/**
 * Una captura de la demo dentro de un celular, con su epígrafe. Server Component.
 *
 * La captura entra entera (375 × 812): abajo está la barra de Carrito y Chat, que
 * es parte de lo que se muestra. El tamaño queda reservado por `width`/`height`.
 * El celular es un link a la demo.
 */
export default function Celular({
  captura,
  href,
  prioridad,
  rotulo,
}: {
  captura: CapturaConTexto;
  href: string;
  /** La primera captura es el LCP probable: va con prioridad. */
  prioridad: boolean;
  /** Lo que va en negrita antes del epígrafe (el nombre de la demo, en la primera). */
  rotulo: ReactNode;
}) {
  return (
    <figure className="relative">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block overflow-hidden rounded-[2.2rem] border-[10px] border-tinta bg-white shadow-[0_24px_48px_-24px_rgba(15,46,66,0.55)]"
      >
        <Image
          src={captura.src}
          alt={captura.alt}
          width={captura.ancho}
          height={captura.alto}
          sizes="(min-width: 640px) 270px, 300px"
          priority={prioridad}
          className="h-auto w-full"
        />
      </a>
      <figcaption className="mt-4 text-sm text-tinta-suave">
        {rotulo ? <>{rotulo} </> : null}
        {captura.texto}
      </figcaption>
    </figure>
  );
}
