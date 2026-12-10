'use client';

import { useEffect, useRef, useState } from 'react';

import type { NavigationItem } from './Navigation';
import { TONOS, type Tono } from './tonos';

/**
 * Client Component — es el único de la navegación que necesita estado.
 *
 * Abierto: fondo opaco (antes era semitransparente y el titular se leía debajo de
 * los links), Escape lo cierra y el foco vuelve al botón que lo abrió (WCAG 2.1.2).
 */
export default function MobileMenu({
  items,
  openLabel,
  closeLabel,
  tono,
}: {
  items: NavigationItem[];
  openLabel: string;
  closeLabel: string;
  tono: Tono;
}) {
  const [open, setOpen] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);
  const { menu, enlace } = TONOS[tono];

  useEffect(() => {
    if (!open) return;
    const alApretar = (evento: KeyboardEvent) => {
      if (evento.key !== 'Escape') return;
      setOpen(false);
      boton.current?.focus();
    };
    document.addEventListener('keydown', alApretar);
    return () => document.removeEventListener('keydown', alApretar);
  }, [open]);

  return (
    <>
      <button
        ref={boton}
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="grid h-11 w-11 place-items-center rounded md:hidden"
        aria-label={open ? closeLabel : openLabel}
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d={open ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16m-7 6h7'}
          />
        </svg>
      </button>

      {open ? (
        <div id="mobile-menu" className={`absolute left-0 right-0 top-full md:hidden ${menu}`}>
          <ul className="container mx-auto flex flex-col px-5 py-2">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className={`flex min-h-11 items-center text-base transition-colors ${enlace}`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </>
  );
}
