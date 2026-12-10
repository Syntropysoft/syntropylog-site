import { LINKEDIN_URL } from '@/config/contact';
import type { CommonMessages } from '@/services/messages';

type Variant = 'studio' | 'syntropylog';

const LINKS: Record<Variant, { key: string; href: string }[]> = {
  studio: [{ key: 'github', href: 'https://github.com/Syntropysoft' }],
  syntropylog: [
    { key: 'github', href: 'https://github.com/Syntropysoft/SyntropyLog' },
    { key: 'npm', href: 'https://www.npmjs.com/package/syntropylog' },
  ],
};

const ENLACE =
  'inline-flex min-h-11 items-center text-sm text-slate-200 underline decoration-ambar/60 underline-offset-4 transition-colors hover:text-white';

/** Server Component: mismo motivo que el header — los rótulos van resueltos. */
export default function Footer({ messages, variant }: { messages: CommonMessages; variant: Variant }) {
  const studio = variant === 'studio';
  const enlaces = [{ key: 'linkedin', href: LINKEDIN_URL, label: 'LinkedIn' }].concat(
    LINKS[variant].map(({ key, href }) => ({ key, href, label: messages.navigation[key] ?? key })),
  );

  return (
    <footer className="oscuro bg-petroleo-hondo py-10 text-slate-200">
      <div className="container mx-auto flex flex-col gap-4 px-5 md:flex-row md:items-center md:justify-between md:px-6">
        <div>
          <p className="text-sm">{studio ? messages.footer.studio : messages.footer.copyright}</p>
          {studio ? null : <p className="mt-1 text-xs text-slate-300">{messages.footer.madeWith}</p>}
        </div>

        <ul className="flex gap-6">
          {enlaces.map(({ key, href, label }) => (
            <li key={key}>
              <a href={href} target="_blank" rel="noopener noreferrer" className={ENLACE}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
