/**
 * Las clases de los controles que se repiten en la home. Una sola definición: el
 * mismo botón se ve igual en el hero, en contacto y en las librerías.
 * Toques de al menos 44 px de alto (piso de diseño del kit).
 */
export const BOTON_PRINCIPAL =
  'inline-flex min-h-12 items-center justify-center rounded-md bg-petroleo px-6 text-base font-semibold text-white transition-colors hover:bg-petroleo-hondo';

/** El principal sobre fondo oscuro: ámbar del haz con tinta (9,3:1). */
export const BOTON_SOBRE_OSCURO =
  'inline-flex min-h-12 items-center justify-center rounded-md bg-ambar px-6 text-base font-semibold text-tinta transition-colors hover:bg-[#f6c76d]';

/** Un enlace que se lee como enlace: petróleo con el subrayado ámbar del faro. */
export const ENLACE =
  'inline-flex min-h-11 items-center font-semibold text-petroleo underline decoration-ambar decoration-2 underline-offset-[6px] transition-colors hover:text-petroleo-hondo';

/** Título de sección: la serif del sitio, a la izquierda, sin centrar todo. */
export const TITULO_SECCION = 'font-titulos text-3xl leading-tight tracking-tight md:text-[2.6rem]';
