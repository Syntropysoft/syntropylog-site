/**
 * Demos públicas: comercios ficticios armados con el kit. Nunca un prospecto
 * real (sus vistas previas son privadas).
 *
 * El texto de cada demo vive en `estudio.json` bajo `demos.items.<key>`; una
 * demo sin texto en el locale no se muestra. Con la lista vacía, la vitrina del
 * hero y el enlace «La demo» no aparecen: no se publica un link que no anda.
 *
 * La captura es estática (no un iframe): pesa poco, no carga la demo entera y el
 * sitio no se cae si la demo se cae. Se toma a 375 px de ancho con densidad 2x.
 */
export interface Demo {
  key: string;
  href: string;
  captura: { src: string; ancho: number; alto: number };
}

export const DEMOS: Demo[] = [
  {
    key: 'estetica',
    href: 'https://demo.syntropysoft.com/',
    captura: { src: '/demos/estetica.jpg', ancho: 750, alto: 1624 },
  },
];

/** Las demos que tienen texto en el locale, con ese texto. Pura. */
export function demosConTexto<T extends { name: string; description: string }>(
  demos: Demo[],
  textos: Record<string, T>,
): (Demo & T)[] {
  return demos.flatMap((demo) => (textos[demo.key] ? [{ ...demo, ...textos[demo.key] }] : []));
}
