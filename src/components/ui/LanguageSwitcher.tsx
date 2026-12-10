'use client';

import { useLanguageSwitcher } from '../../hooks/useLanguageSwitcher';
import { TONOS, type Tono } from './tonos';

/** El nombre accesible llega del servidor, en el idioma de la página (antes, «Select language» fijo). */
export default function LanguageSwitcher({ label, tono }: { label: string; tono: Tono }) {
  const { changeLanguage, currentLocale } = useLanguageSwitcher();

  return (
    <select
      onChange={(e) => changeLanguage(e.target.value)}
      className={`min-h-11 rounded px-2 text-sm ${TONOS[tono].selector}`}
      defaultValue={currentLocale}
      aria-label={label}
    >
      <option value="en">English</option>
      <option value="es">Español</option>
    </select>
  );
}
