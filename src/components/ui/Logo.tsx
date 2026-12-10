import Link from 'next/link';
import Image from 'next/image';

/**
 * El faro y el nombre del estudio. Server Component: no tiene estado.
 *
 * El faro emite logs en su haz: apunta al futuro y es el chiste de la marca
 * (Gabriel, 2026-12-10). La imagen es decorativa (`alt=""`): el nombre del link
 * lo da el texto, escrito siempre «SyntropySoft».
 */
export default function Logo({ href }: { href: string }) {
  return (
    <Link href={href} className="flex min-h-11 items-center gap-2.5">
      <Image src="/syntropylog-logo.png" alt="" width={44} height={37} className="h-9 w-auto" priority />
      <span className="font-titulos text-xl tracking-tight">SyntropySoft</span>
    </Link>
  );
}
