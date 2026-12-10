import { Newsreader, Schibsted_Grotesk } from 'next/font/google';

/**
 * Las dos fuentes del sitio, servidas desde el mismo dominio por `next/font`.
 *
 * Newsreader, sólo en peso 500 (normal e itálica), para los títulos: un solo peso
 * es lo que mantiene las fuentes debajo de los 100 KB. Schibsted Grotesk, variable,
 * para el cuerpo y la interfaz. Reemplazan a Inter, Geist y Geist Mono: Geist y
 * Geist Mono se precargaban y no se usaban (~52 KB por visita, 2026-12-10).
 * El código usa la monoespaciada del sistema (`font-mono` de Tailwind).
 */
export const titulos = Newsreader({
  subsets: ['latin'],
  weight: '500',
  style: ['normal', 'italic'],
  variable: '--font-titulos',
});

export const cuerpo = Schibsted_Grotesk({
  subsets: ['latin'],
  variable: '--font-cuerpo',
});
