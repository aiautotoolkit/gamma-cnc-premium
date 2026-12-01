'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { company, navigation } from '@/data/company';

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`global-header ${isHome ? 'global-header--home' : ''} ${scrolled ? 'is-scrolled' : ''}`}
      >
        <div className="global-header__inner shell">
          <Link className="wordmark" href="/" aria-label="Gamma CNC, pagina iniziale">
            <span className="wordmark__mark" aria-hidden="true">G</span>
            <span>{company.shortName}</span>
          </Link>
          <nav className="global-nav" aria-label="Navigazione principale">
            {navigation.slice(0, 5).map((item) => (
              <Link
                href={item.href}
                key={item.href}
                aria-current={pathname === item.href ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link className="global-header__contact magnetic" data-magnetic href="/contatti">
            <span>Contattaci</span><span aria-hidden="true">↗</span>
          </Link>
          <button
            className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
            type="button"
            aria-controls="mobile-menu"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Chiudi il menu' : 'Apri il menu'}
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span /><span />
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <div className="mobile-menu__grid" aria-hidden="true" />
        <nav aria-label="Navigazione mobile">
          {navigation.map((item, index) => (
            <Link href={item.href} key={item.href} tabIndex={menuOpen ? 0 : -1}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {item.label}
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>
        <div className="mobile-menu__footer">
          <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <span>{company.address}</span>
        </div>
      </div>
    </>
  );
}
