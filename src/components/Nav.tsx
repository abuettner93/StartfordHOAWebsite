import { NavLink, Link } from 'react-router-dom';
import { useState } from 'react';
import ThemeToggle from './ThemeToggle';

const links = [
  { to: '/', label: 'Home', n: '01', end: true },
  { to: '/documents', label: 'Documents', n: '02' },
  { to: '/newsletters', label: 'Newsletters', n: '03' },
  { to: '/calendar', label: 'Calendar', n: '04' },
  { to: '/faq', label: 'FAQ', n: '05' },
  { to: '/board', label: 'Board', n: '06' },
  { to: '/contact', label: 'Contact', n: '07' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-20 border-b hairline backdrop-blur-sm bg-cream/80 dark:bg-moss-dark/80 sticky top-0">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between py-5">
          <Link to="/" className="group flex items-baseline gap-3" onClick={() => setOpen(false)}>
            <span className="font-display text-2xl lg:text-3xl tracking-tightest leading-none">
              Stratford <span className="italic text-terracotta">Place</span>
            </span>
            <span className="hidden sm:inline eyebrow">Pelham, AL</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `font-body text-sm tracking-wide relative transition-colors ${
                    isActive
                      ? 'text-terracotta'
                      : 'text-ink/80 dark:text-parchment/80 hover:text-ink dark:hover:text-parchment'
                  }`
                }
              >
                {({ isActive }) => (
                  <span className="inline-flex items-center gap-2">
                    <span className="font-mono text-[10px] opacity-50">{l.n}</span>
                    <span className={isActive ? 'underline underline-offset-[6px] decoration-1' : ''}>
                      {l.label}
                    </span>
                  </span>
                )}
              </NavLink>
            ))}
            <ThemeToggle />
          </nav>

          <div className="flex items-center gap-3 lg:hidden">
            <ThemeToggle />
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((o) => !o)}
              className="p-2 -mr-2"
            >
              <div className="w-6 flex flex-col gap-1.5">
                <span
                  className={`block h-px bg-current transition-transform origin-left ${
                    open ? 'rotate-45 translate-x-px' : ''
                  }`}
                />
                <span className={`block h-px bg-current transition-opacity ${open ? 'opacity-0' : ''}`} />
                <span
                  className={`block h-px bg-current transition-transform origin-left ${
                    open ? '-rotate-45 translate-x-px' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </div>

        {open && (
          <nav className="lg:hidden pb-8 pt-2 flex flex-col gap-4 border-t hairline">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-baseline gap-4 font-display text-3xl ${
                    isActive ? 'text-terracotta' : 'text-ink dark:text-parchment'
                  }`
                }
              >
                <span className="font-mono text-xs opacity-50">{l.n}</span>
                <span>{l.label}</span>
              </NavLink>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
