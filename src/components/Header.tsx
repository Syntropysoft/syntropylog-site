import Logo from './ui/Logo';
import Navigation, { type NavigationItem } from './ui/Navigation';
import LanguageSwitcher from './ui/LanguageSwitcher';
import type { NavLink } from '@/config/navigation';
import type { CommonMessages } from '@/services/messages';

/**
 * Server Component. Antes era cliente y resolvía los rótulos con `useTranslations`,
 * así que el HTML servido traía `navigation.github` como texto del link — el
 * crawler leía la clave, no la palabra.
 */
export default function Header({ messages, links }: { messages: CommonMessages; links: NavLink[] }) {
  const items: NavigationItem[] = links.map(({ key, href, external }) => ({
    label: messages.navigation[key] ?? key,
    href,
    external,
  }));

  return (
    <header className="fixed top-0 w-full bg-sky-950/80 backdrop-blur-lg border-b border-sky-600/30 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Logo />
          <Navigation items={items} />
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
