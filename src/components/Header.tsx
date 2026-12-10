import Logo from './ui/Logo';
import Navigation, { type NavigationItem } from './ui/Navigation';
import LanguageSwitcher from './ui/LanguageSwitcher';
import { TONOS, type Tono } from './ui/tonos';
import type { NavLink } from '@/config/navigation';
import type { Locale } from '@/config/locales';
import type { CommonMessages } from '@/services/messages';

/**
 * Server Component. Antes era cliente y resolvía los rótulos con `useTranslations`,
 * así que el HTML servido traía `navigation.github` como texto del link — el
 * crawler leía la clave, no la palabra.
 *
 * Fondo opaco y sin desenfoque: el header de vidrio dejaba ver el contenido por
 * debajo, y el menú del celular se superponía al titular (2026-12-10).
 */
export default function Header({
  messages,
  links,
  locale,
  tono,
}: {
  messages: CommonMessages;
  links: NavLink[];
  locale: Locale;
  tono: Tono;
}) {
  const items: NavigationItem[] = links.map(({ key, href, external }) => ({
    label: messages.navigation[key] ?? key,
    href,
    external,
  }));
  const clases = TONOS[tono];

  return (
    <header className={`fixed top-0 z-50 w-full ${clases.barra}`}>
      <div className="container mx-auto flex items-center justify-between gap-4 px-5 py-3 md:px-6">
        <Logo href={`/${locale}`} />
        <Navigation items={items} a11y={messages.a11y} tono={tono} />
        <LanguageSwitcher label={messages.a11y.language} tono={tono} />
      </div>
    </header>
  );
}
