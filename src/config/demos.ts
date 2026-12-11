/**
 * Demos públicas: comercios ficticios armados con el kit. Nunca un prospecto
 * real (sus vistas previas son privadas).
 *
 * El texto de cada demo vive en `estudio.json` bajo `demos.items.<key>`, y el de
 * cada captura bajo `demos.items.<key>.capturas.<key>`. Una demo sin texto en el
 * locale no se muestra, ni una captura sin el suyo. Con la lista vacía, la
 * vitrina del hero y el enlace «La demo» no aparecen: no se publica un link que
 * no anda.
 *
 * Las capturas son estáticas (no un iframe): pesan poco, no cargan la demo entera
 * y el sitio no se cae si la demo se cae. Se toman de la demo publicada a 375 × 812
 * con densidad 2x, y se rehacen cuando la demo cambia de diseño.
 */
export interface Captura {
  key: string;
  src: string;
  ancho: number;
  alto: number;
}

export interface Demo {
  key: string;
  href: string;
  capturas: Captura[];
}

export interface TextoDeCaptura {
  texto: string;
  /** Con `{name}`: el nombre de la demo. */
  alt: string;
}

export interface TextoDeDemo {
  name: string;
  capturas: Record<string, TextoDeCaptura>;
}

export type CapturaConTexto = Captura & TextoDeCaptura;

export type DemoConTexto = Omit<Demo, 'capturas'> &
  Omit<TextoDeDemo, 'capturas'> & { capturas: CapturaConTexto[] };

export const DEMOS: Demo[] = [
  {
    key: 'estetica',
    href: 'https://demo.syntropysoft.com/',
    capturas: [
      { key: 'productos', src: '/demos/estetica-productos.jpg', ancho: 750, alto: 1624 },
      { key: 'chat', src: '/demos/estetica-chat.jpg', ancho: 750, alto: 1624 },
    ],
  },
];

/** Las capturas que tienen texto, con ese texto y el nombre de la demo puesto en el `alt`. Pura. */
export function capturasConTexto(
  capturas: Captura[],
  textos: Record<string, TextoDeCaptura>,
  name: string,
): CapturaConTexto[] {
  return capturas.flatMap((captura) =>
    textos[captura.key]
      ? [{ ...captura, texto: textos[captura.key].texto, alt: textos[captura.key].alt.replace('{name}', name) }]
      : [],
  );
}

/** Las demos con texto en el locale y al menos una captura con texto, con esos textos. Pura. */
export function demosConTexto(demos: Demo[], textos: Record<string, TextoDeDemo>): DemoConTexto[] {
  return demos
    .flatMap((demo) =>
      textos[demo.key]
        ? [
            {
              ...demo,
              ...textos[demo.key],
              capturas: capturasConTexto(demo.capturas, textos[demo.key].capturas ?? {}, textos[demo.key].name),
            },
          ]
        : [],
    )
    .filter((demo) => demo.capturas.length > 0);
}
