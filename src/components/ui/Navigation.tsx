import MobileMenu from './MobileMenu';
import { TONOS, type Tono } from './tonos';
import type { CommonMessages } from '@/services/messages';

export interface NavigationItem {
  label: string;
  href: string;
  external?: boolean;
}

/**
 * Server Component: los rótulos llegan resueltos, así que el crawler lee "GitHub"
 * y no `navigation.github`. Lo único cliente es el menú móvil, que tiene estado.
 * Es un `<nav>` con nombre: antes era una lista suelta y la página no tenía región
 * de navegación (WCAG 1.3.1).
 */
export default function Navigation({
  items,
  a11y,
  tono,
}: {
  items: NavigationItem[];
  a11y: CommonMessages['a11y'];
  tono: Tono;
}) {
  const { enlace } = TONOS[tono];

  return (
    <nav aria-label={a11y.nav} className="flex items-center">
      <ul className="hidden items-center gap-7 md:flex">
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className={`py-2 text-[15px] transition-colors ${enlace}`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      <MobileMenu items={items} openLabel={a11y.menu_open} closeLabel={a11y.menu_close} tono={tono} />
    </nav>
  );
}
