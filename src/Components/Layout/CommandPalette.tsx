'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Icon, { type IconName } from '../Common/Icon';
import Toast from '../Common/Toast';
import { contactNav, navItems, pageRoutes } from '../../config/navigation';
import { CONTACT_EMAIL, RESUME_FILENAME, RESUME_URL } from '../../config/site';
import { copyEmail, type CopyResult } from '../../lib/copyEmail';
import { goToSection } from '../../lib/goToSection';
import { caseStudies, socialLinks } from '../../data/profile';
import styles from './CommandPalette.module.css';

type Command = {
  id: string;
  group: 'Sections' | 'Pages' | 'Actions' | 'Links';
  label: string;
  // Extra words the search matches on, so "cv" finds the résumé and "work" finds projects
  keywords?: string;
  icon: IconName;
  run: (ctx: { navigate: (href: string) => void; notify: (result: CopyResult) => void }) => void;
};

const openExternal = (href: string) => window.open(href, '_blank', 'noopener,noreferrer');

const commands: Command[] = [
  ...[{ label: 'Home', id: 'hero', href: '/' }, ...navItems, contactNav].map<Command>((item) => ({
    id: `section:${item.id}`,
    group: 'Sections',
    label: item.label,
    keywords: item.id === 'work' ? 'projects portfolio case studies' : undefined,
    icon: 'arrowRight',
    run: ({ navigate }) => navigate(item.href),
  })),
  ...pageRoutes.map<Command>((route) => ({
    id: `page:${route.path}`,
    group: 'Pages',
    label: route.label,
    keywords: route.path,
    icon: 'arrowRight',
    run: ({ navigate }) => navigate(route.path),
  })),
  ...caseStudies.map<Command>((study) => ({
    id: `case:${study.slug}`,
    group: 'Pages',
    label: `${study.title} case study`,
    keywords: `${study.slug.replace(/-/g, ' ')} ${study.kind} project`,
    icon: 'arrowRight',
    run: ({ navigate }) => navigate(`/projects/${study.slug}`),
  })),
  {
    id: 'action:copy-email',
    group: 'Actions',
    label: 'Copy email address',
    keywords: `${CONTACT_EMAIL} mail contact`,
    icon: 'copy',
    run: ({ notify }) => {
      copyEmail().then(notify);
    },
  },
  ...(RESUME_URL
    ? [
        {
          id: 'action:resume',
          group: 'Actions',
          label: 'Download résumé (PDF)',
          keywords: 'cv resume',
          icon: 'document',
          run: () => {
            const a = document.createElement('a');
            a.href = RESUME_URL as string;
            a.download = RESUME_FILENAME;
            a.click();
          },
        } satisfies Command,
      ]
    : []),
  ...socialLinks
    .filter((link) => link.href.startsWith('http'))
    .map<Command>((link) => ({
      id: `link:${link.id}`,
      group: 'Links',
      label: link.label,
      keywords: link.handle,
      icon: link.id,
      run: () => openExternal(link.href),
    })),
];

type Props = { open: boolean; onOpenChange: (open: boolean) => void };

// ⌘K / Ctrl+K quick switcher (opened by the Header): jump to a section or page, copy the email, get the résumé
// or open a profile. A native modal <dialog>, so focus is trapped and Escape closes it.
const CommandPalette: React.FC<Props> = ({ open, onOpenChange }) => {
  const router = useRouter();
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [notice, setNotice] = useState<CopyResult | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const results = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return commands.filter((cmd) => {
      const haystack = `${cmd.group} ${cmd.label} ${cmd.keywords ?? ''}`.toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });
  }, [query]);

  // Runs for every way of closing (Escape, backdrop click, running a command), so the state always resets
  const handleClose = () => {
    onOpenChange(false);
    setQuery('');
    setActiveIndex(0);
  };

  const runCommand = (cmd: Command) => {
    dialogRef.current?.close();
    // A section of the page already open scrolls in place and takes focus; anything else is a route change
    const navigate = (href: string) => {
      if (pathname === '/' && href.startsWith('/#') && goToSection(href.slice(2))) return;
      router.push(href);
    };
    cmd.run({ navigate, notify: setNotice });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? 1 : -1;
      if (!results.length) return;
      const next = (activeIndex + step + results.length) % results.length;
      setActiveIndex(next);
      document.getElementById(`cmd-${results[next].id}`)?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      runCommand(results[activeIndex]);
    }
  };

  const clearNotice = useCallback(() => setNotice(null), []);
  const activeId = results[activeIndex] ? `cmd-${results[activeIndex].id}` : undefined;

  return (
    <>
      <dialog
        ref={dialogRef}
        aria-label="Search"
        className={styles.dialog}
        onClose={handleClose}
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
      >
        <div className={styles.panel}>
          <div className={styles.searchRow}>
            <Icon name="search" />
            <input
              autoFocus
              type="text"
              placeholder="Search pages, actions and links..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleKeyDown}
              role="combobox"
              aria-label="Search commands"
              aria-expanded={results.length > 0}
              aria-controls="command-list"
              aria-activedescendant={activeId}
              aria-autocomplete="list"
              className={styles.input}
            />
            <kbd className={styles.kbd}>esc</kbd>
          </div>

          <div id="command-list" role="listbox" aria-label="Commands" className={styles.list} hidden={results.length === 0}>
            {(['Sections', 'Pages', 'Actions', 'Links'] as const).map((group) => {
              const grouped = results.filter((cmd) => cmd.group === group);
              if (!grouped.length) return null;

              return (
                <div key={group} role="group" aria-label={group}>
                  <p aria-hidden className={styles.group}>{group}</p>
                  {grouped.map((cmd) => {
                    const index = results.indexOf(cmd);
                    return (
                      <div
                        key={cmd.id}
                        id={`cmd-${cmd.id}`}
                        role="option"
                        aria-selected={index === activeIndex}
                        onClick={() => runCommand(cmd)}
                        onMouseMove={() => setActiveIndex(index)}
                        className={styles.option}
                      >
                        <Icon name={cmd.icon} />
                        <span className={styles.optionLabel}>{cmd.label}</span>
                        {group === 'Links' && <Icon name="external" size={16} />}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
          {results.length === 0 && <p role="status" className={styles.empty}>No results for &ldquo;{query}&rdquo;</p>}

          <div className={styles.hints}>
            <span>
              <kbd className={styles.kbd}>↑</kbd> <kbd className={styles.kbd}>↓</kbd> to navigate
            </span>
            <span>
              <kbd className={styles.kbd}>↵</kbd> to select
            </span>
          </div>
        </div>
      </dialog>

      <Toast message={notice?.message ?? null} tone={notice?.tone} onDone={clearNotice} duration={notice?.tone === 'error' ? null : 3000} />
    </>
  );
};

export default CommandPalette;
