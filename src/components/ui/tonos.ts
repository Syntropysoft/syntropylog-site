/**
 * Los dos tonos del cromo compartido (header, menú, selector de idioma).
 *
 * La home del estudio es clara (papel y tinta, la paleta del faro); la landing de
 * SyntropyLog conserva su estética oscura y técnica. Un mapa y no un `if` en cada
 * componente: un tono nuevo es una entrada más, no otra rama.
 */
export type Tono = 'claro' | 'oscuro';

export interface ClasesDeTono {
  barra: string;
  enlace: string;
  menu: string;
  selector: string;
}

export const TONOS: Record<Tono, ClasesDeTono> = {
  claro: {
    barra: 'bg-papel text-tinta border-b border-linea',
    enlace: 'text-tinta-suave hover:text-petroleo',
    menu: 'bg-papel border-b border-linea text-tinta',
    selector: 'bg-papel border border-linea text-tinta',
  },
  oscuro: {
    barra: 'oscuro bg-petroleo-hondo text-white border-b border-sky-600/30',
    enlace: 'text-slate-300 hover:text-white',
    menu: 'oscuro bg-petroleo-hondo border-b border-sky-600/30 text-slate-200',
    selector: 'bg-petroleo-hondo border border-sky-600/40 text-white',
  },
};
