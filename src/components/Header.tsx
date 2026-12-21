'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { NAV_HASH_LINKS } from '@/config/site';
import { Link } from '@/i18n/navigation';
import { BrandLogo } from './Icons';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  const common = useTranslations('common');
  const nav = useTranslations('nav');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <>
      <a className="skip" href="#noi-dung">
        {common('skipToMain')}
      </a>
      <header className="top">
        <div className="w">
          <Link className="brand" href="/">
            <BrandLogo />
            <span>
              <b translate="no">{common('brandName')}</b>
              {common('brandSub') ? <small>{common('brandSub')}</small> : null}
            </span>
          </Link>

          <nav
            id="nav"
            aria-label={common('navAria')}
            className={menuOpen ? 'open' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {NAV_HASH_LINKS.map((item) => (
              <Link
                key={item.key}
                href={{ pathname: '/', hash: item.hash }}
              >
                {nav(item.key)}
              </Link>
            ))}
          </nav>

          <ThemeToggle />
          <LanguageSwitcher />

          <button
            ref={menuBtnRef}
            type="button"
            id="menu"
            aria-expanded={menuOpen}
            aria-controls="nav"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {common('menuLabel')}
          </button>
        </div>
      </header>
    </>
  );
}
