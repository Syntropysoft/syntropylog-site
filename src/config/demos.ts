/**
 * Demos públicas: comercios ficticios armados con el kit. Nunca un prospecto
 * real (sus vistas previas son privadas).
 *
 * El texto de cada demo vive en `estudio.json` bajo `demos.items.<key>`; una
 * demo sin texto en el locale no se muestra. Con la lista vacía, la sección y
 * el botón "Ver una demo" no aparecen: no se publica un link que todavía no anda.
 */
export interface Demo {
  key: string;
  href: string;
}

export const DEMOS: Demo[] = [];
