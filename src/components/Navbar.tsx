import { useEffect, useState } from 'react';
import { BUSINESS_INFO, NAV_CTA, NAV_LINKS } from '../data/site';
import { Button } from './Button';
import { Close, Menu } from './icons';

/**
 * Sticky top navigation bar with brand wordmark, desktop links, primary CTA, and mobile drawer.
 */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-6">
        <a
          href="#home"
          className="flex flex-col rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          aria-label={`${BUSINESS_INFO.fullName} home`}
        >
          <span className="font-display text-[26px] font-semibold leading-none tracking-tight text-forest">
            {BUSINESS_INFO.brandName}
          </span>
          <span className="mt-1 text-[8.5px] font-medium uppercase leading-none tracking-[0.22em] text-gold">
            {BUSINESS_INFO.brandSubtitle}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative py-1 text-sm font-normal text-ink transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-gold after:transition-all after:duration-200 hover:text-forest hover:after:w-full"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Button
            href={NAV_CTA.href}
            variant="primary"
            className="hidden md:inline-flex"
          >
            {NAV_CTA.label}
          </Button>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-card text-forest transition-colors hover:bg-blush md:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <Close size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-line bg-card px-5 py-4 md:hidden"
        >
          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="block rounded-md px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-blush/60 hover:text-forest"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t border-line pt-3">
              <Button
                href={NAV_CTA.href}
                variant="primary"
                className="w-full"
                onClick={closeMenu}
              >
                {NAV_CTA.label}
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
