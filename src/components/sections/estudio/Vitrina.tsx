import Image from 'next/image';

import type { Demo } from '@/config/demos';

/**
 * La demo en un celular, con el haz del faro apuntándola. Server Component.
 *
 * El haz es decoración (`aria-hidden`): el ámbar del logo, no un degradé de moda.
 * La captura es la imagen más grande de la página y el LCP probable: va con
 * prioridad y con su tamaño reservado. El celular entero es un link a la demo.
 */
export default function Vitrina({
  demo,
  alt,
}: {
  demo: Demo & { name: string; description: string };
  alt: string;
}) {
  return (
    <figure id="demo" className="relative mx-auto w-full max-w-[300px] scroll-mt-24 md:max-w-[320px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[55%] hidden md:block top-[12%] h-[46%] w-[85%] bg-gradient-to-r from-ambar/0 via-ambar/25 to-ambar/50 [clip-path:polygon(0_50%,100%_0,100%_100%)]"
      />
      <a
        href={demo.href}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-[375/720] overflow-hidden rounded-[2.2rem] border-[10px] border-tinta bg-white shadow-[0_24px_48px_-24px_rgba(15,46,66,0.55)]"
      >
        <Image
          src={demo.captura.src}
          alt={alt}
          width={demo.captura.ancho}
          height={demo.captura.alto}
          sizes="(min-width: 768px) 320px, 300px"
          priority
          className="w-full object-cover object-top"
        />
      </a>
      <figcaption className="mt-4 text-sm text-tinta-suave">
        <span className="font-semibold text-tinta">{demo.name}.</span> {demo.description}
      </figcaption>
    </figure>
  );
}
