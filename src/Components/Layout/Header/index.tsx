'use client';

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '../../Common/Logo';
import Icon from '../../Common/Icon';
import SocialLinks from '../../Common/SocialLinks';
import { RESUME_FILENAME, RESUME_URL } from '../../../config/site';
import { contactNav, introNav, navItems, pageRoutes } from '../../../config/navigation';
import { goToSection } from '../../../lib/goToSection';
import styles from './Header.module.css';

// The search palette's code is only downloaded the first time someone opens it
const loadPalette = () => import('../CommandPalette');
const CommandPalette = dynamic(loadPalette, { ssr: false });

// Show the shortcut the visitor's keyboard actually has; the server (and first paint) assume a Mac
const subscribeNoop = () => () => {};
const isApplePlatform = () => /Mac|iPhone|iPad/.test(navigator.platform);
const useIsApple = () => useSyncExternalStore(subscribeNoop, isApplePlatform, () => true);

// True once the page has scrolled past a few pixels (the menu button gets its backing)
const subscribeScroll = (onChange: () => void) => {
  window.addEventListener('scroll', onChange, { passive: true });
  return () => window.removeEventListener('scroll', onChange);
};
const useScrolled = () => useSyncExternalStore(subscribeScroll, () => window.scrollY > 8, () => false);

const menuItems = [{ label: 'Home', id: 'hero', href: '/' }, ...navItems, contactNav];
const dotItems = [introNav, ...navItems, contactNav];
const desktopItems = [...navItems.filter(({ id }) => id === 'work' || id === 'experience'), contactNav];

// Direct links on wide screens and a menu on smaller screens. The home page also has section dots.
const Header: React.FC = () => {
  const menuRef = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteLoaded, setPaletteLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>('hero');
  const scrolled = useScrolled();
  const pathname = usePathname();
  const isApple = useIsApple();
  const isHome = pathname === '/';

  // On the home page, track the section crossing the middle of the viewport
  useEffect(() => {
    if (!isHome || !('IntersectionObserver' in window)) return;

    let observer: IntersectionObserver;
    const observeSections = () => {
      observer?.disconnect();
      // Percentage root margins resolve against width, even on the vertical axis.
      const center = Math.round(window.innerHeight / 2);
      observer = new IntersectionObserver((entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveSection(visible.target.id);
      }, { rootMargin: `-${center}px 0px -${Math.max(0, window.innerHeight - center - 2)}px 0px` });

      dotItems.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
      });
    };

    observeSections();
    window.addEventListener('resize', observeSections);
    return () => {
      window.removeEventListener('resize', observeSections);
      observer.disconnect();
    };
  }, [isHome]);

  const openPalette = useCallback(() => {
    setPaletteLoaded(true);
    setPaletteOpen(true);
  }, []);

  // ⌘K on Apple devices, Ctrl+K elsewhere, toggles the search palette from anywhere. Only the platform's own
  // modifier counts, so Ctrl+K keeps its text-editing meaning (delete to end of line) on a Mac.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const modifier = isApplePlatform() ? e.metaKey : e.ctrlKey;
      if (modifier && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        menuRef.current?.close();
        setPaletteLoaded(true);
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const current = isHome
    ? activeSection
    : pageRoutes.find((route) => pathname === route.path || pathname.startsWith(`${route.path}/`))?.section;

  // Native modal dialog: traps focus, closes on Escape and returns focus to the menu button.
  // showModal() focuses the first focusable element, which is the Close button.
  const openMenu = () => {
    menuRef.current?.showModal();
    setMenuOpen(true);
  };
  const closeMenu = () => menuRef.current?.close();

  // Same-page section links on the home page: scroll there and move focus to the section
  const jumpTo = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isHome || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    menuRef.current?.close();
    if (goToSection(id)) e.preventDefault();
  };

  return (
    <>
      <header className={styles.bar}>
        {!isHome && (
          <div className={`container ${styles.inner}`}>
            <Logo />
          </div>
        )}
        <nav aria-label="Primary" className={`${styles.desktopNav} ${scrolled ? styles.desktopScrolled : ''}`}>
          {desktopItems.map(({ id, label, href }) => (
            <Link
              key={id}
              prefetch={false}
              href={isHome ? `#${id}` : href}
              onClick={jumpTo(id)}
              aria-current={isHome && current === id ? 'location' : undefined}
              className={styles.desktopLink}
            >
              {label}
            </Link>
          ))}
          {RESUME_URL && (
            <a href={RESUME_URL} download={RESUME_FILENAME} className={`${styles.desktopLink} ${styles.resume}`}>
              <Icon name="download" size={16} />
              Résumé
            </a>
          )}
        </nav>
      </header>

      <button
        type="button"
        aria-label="Open menu"
        aria-expanded={menuOpen}
        aria-controls="site-menu"
        onClick={openMenu}
        className={`${styles.toggle} ${scrolled ? styles.toggleScrolled : ''}`}
      >
        <span aria-hidden className={styles.lines} />
      </button>

      {isHome && (
        <nav aria-label="Sections" className={styles.dots}>
          <ul>
            {dotItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} aria-current={current === item.id ? 'location' : undefined} className={styles.dot}>
                  <span className={styles.dotLabel}>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <dialog
        ref={menuRef}
        id="site-menu"
        aria-label="Menu"
        className={`sky ${styles.menu}`}
        onClose={() => setMenuOpen(false)}
        // A click on the backdrop area lands on the <dialog> itself; clicks inside land on its children
        onClick={(e) => e.target === e.currentTarget && closeMenu()}
      >
        <button type="button" aria-label="Close menu" onClick={closeMenu} className={styles.close}>
          <Icon name="close" size={28} />
        </button>

        <div className={styles.menuPanel}>
          <Link prefetch={false} href="/" onClick={closeMenu} className={`serif ${styles.menuName}`}>
            Sunny Kumar
          </Link>

          <nav aria-label="Main">
            <ul className={styles.menuList}>
              {menuItems.map((item) => (
                <li key={item.id}>
                  <Link
                    prefetch={false}
                    href={isHome && item.id !== 'hero' ? `#${item.id}` : item.href}
                    onClick={item.id === 'hero' ? closeMenu : (e) => (isHome ? jumpTo(item.id)(e) : closeMenu())}
                    // On the home page this is where you are; on other pages the matching section is only
                    // highlighted, because the link leads to a different page than the current one
                    aria-current={isHome && current === item.id ? 'location' : undefined}
                    data-active={!isHome && current === item.id ? '' : undefined}
                    className={styles.menuLink}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.menuActions}>
            {RESUME_URL && (
              <a href={RESUME_URL} download={RESUME_FILENAME} className="btn btn-light">
                <Icon name="download" size={18} />
                Résumé
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                closeMenu();
                openPalette();
              }}
              onPointerEnter={loadPalette}
              onFocus={loadPalette}
              aria-keyshortcuts={isApple ? 'Meta+K' : 'Control+K'}
              className="btn btn-light"
            >
              <Icon name="search" size={18} />
              Search
              <kbd className={styles.kbd}>{isApple ? '⌘K' : 'Ctrl K'}</kbd>
            </button>
          </div>

          <div className={styles.menuSocial}>
            <SocialLinks />
          </div>
        </div>
      </dialog>

      {paletteLoaded && <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />}
    </>
  );
};

export default Header;
