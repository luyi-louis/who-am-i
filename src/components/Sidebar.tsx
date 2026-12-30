'use client';

import { useEffect, useRef } from 'react';
import { useContent } from '@/contexts/ContentContext';
import { useLanguage } from '@/contexts/LanguageContext';
import type { SectionId } from '@/lib/types';
import { LanguageSwitch } from './LanguageSwitch';
import { Name } from './Name';
import { ThemeSwitch } from './ThemeSwitch';
import { SocialLinks } from './SocialLinks';
import { useActiveSection } from './useActiveSection';

/** Tailwind's `lg` breakpoint: from there on the sidebar is a fixed column. */
const WIDE = '(min-width: 64rem)';

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus';

/** localStorage key: 'folded' when the visitor folded the column (wide layout only). */
const FOLD_KEY = 'lt-sidebar';

/** The stored choice; the sidebar mounts only after hydration, so storage can be read at once. */
export function storedFold(): boolean {
  try {
    return localStorage.getItem(FOLD_KEY) === 'folded';
  } catch {
    return false;
  }
}

function storeFold(folded: boolean) {
  try {
    if (folded) localStorage.setItem(FOLD_KEY, 'folded');
    else localStorage.removeItem(FOLD_KEY);
  } catch {
    /* storage refused: the choice lasts until the page is left */
  }
}

export function Sidebar({
  sections,
  open,
  onOpenChange,
  folded,
  onFoldedChange,
}: {
  sections: SectionId[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Wide layout only: the column is hidden and the slim bar shown instead. */
  folded: boolean;
  onFoldedChange: (folded: boolean) => void;
}) {
  const { cvData, barText, commonText, sectionTitles } = useContent();
  const { t } = useLanguage();
  const active = useActiveSection(sections);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const foldButton = useRef<HTMLButtonElement>(null);
  /** Where focus goes once a fold or unfold has been rendered (the clicked button disappears). */
  const focusNext = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    focusNext.current?.focus({ preventScroll: true });
    focusNext.current = null;
  }, [folded]);

  const fold = (next: boolean) => {
    storeFold(next);
    focusNext.current = next ? menuButton.current : foldButton.current;
    onFoldedChange(next);
  };

  const { personal } = cvData;
  const cvPdfs = personal.cvPdfs ?? [];

  // Drawer: focus inside when it opens; Escape closes it; it closes by itself
  // if the window grows to the wide layout.
  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onOpenChange(false);
        menuButton.current?.focus({ preventScroll: true });
      }
    };
    const wide = window.matchMedia(WIDE);
    const onWide = () => {
      if (wide.matches) onOpenChange(false);
    };
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open, onOpenChange]);

  const dismiss = () => {
    onOpenChange(false);
    menuButton.current?.focus({ preventScroll: true });
  };
  // A link closes the drawer and lets the browser move to its target.
  const followLink = () => {
    if (open) onOpenChange(false);
  };

  const link = (id: SectionId) => (
    <li key={id}>
      <a
        href={`#${id}`}
        onClick={followLink}
        aria-current={active === id ? 'location' : undefined}
        className={`block rounded-r border-l-2 px-3 py-1 text-sm transition ${focusRing} ${
          active === id
            ? 'border-gold-line bg-hover font-medium text-ink'
            : 'border-transparent text-ink-soft hover:bg-hover hover:text-ink'
        }`}
      >
        {t(sectionTitles[id])}
      </a>
    </li>
  );

  return (
    <>
      {/* Below lg: a slim bar that opens the column. */}
      <div
        className={`sticky top-0 z-30 flex items-center gap-3 border-b border-line bg-surface-2/95 px-4 py-2 text-ink backdrop-blur ${
          folded ? '' : 'lg:hidden'
        }`}
      >
        <button
          ref={menuButton}
          type="button"
          // Wide window: unfold the column; narrow: open it as a drawer.
          onClick={() => (window.matchMedia(WIDE).matches ? fold(false) : onOpenChange(true))}
          aria-expanded={open}
          aria-controls="site-sidebar"
          className={`inline-flex flex-shrink-0 items-center gap-2 rounded border border-gold-line px-3 py-1.5 text-sm text-gold transition hover:bg-gold hover:text-on-accent ${focusRing}`}
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
            <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          {t(barText.sections)}
        </button>
        <a href="#top" className={`min-w-0 flex-1 truncate font-semibold ${focusRing}`}>
          <Name surname="text-[0.7em]" />
        </a>
        <LanguageSwitch />
      </div>

      {open && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={dismiss} aria-hidden />}

      <aside
        id="site-sidebar"
        role={open ? 'dialog' : undefined}
        aria-modal={open || undefined}
        aria-label={open ? t(barText.sections) : undefined}
        // Opening: visible at once (so focus can move in), then slides in. Closing:
        // slides out, then becomes invisible (out of the tab order).
        className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col overflow-y-auto overscroll-contain bg-surface-2 [scrollbar-color:var(--color-line-strong)_transparent] [scrollbar-width:thin] text-ink duration-200 motion-reduce:transition-none lg:visible lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:w-64 lg:max-w-none lg:flex-shrink-0 lg:translate-x-0 ${
          open ? 'visible translate-x-0 transition-transform' : 'invisible -translate-x-full transition-[transform,visibility]'
        } ${folded ? 'lg:hidden' : ''}`}
      >
        <div className="flex items-start justify-between gap-2 px-5 pb-3 pt-5">
          <a href="#top" onClick={followLink} className={`text-lg font-bold leading-tight hover:text-gold ${focusRing}`}>
            <Name surname="text-[0.65em]" />
          </a>
          <button
            ref={foldButton}
            type="button"
            onClick={() => fold(true)}
            aria-label={t(barText.fold)}
            title={t(barText.fold)}
            className={`-mr-2 -mt-1 hidden rounded p-2 text-ink-soft hover:bg-hover hover:text-ink lg:inline-flex ${focusRing}`}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5 5-5M18 17l-5-5 5-5" />
            </svg>
          </button>
          <button
            ref={closeButton}
            type="button"
            onClick={dismiss}
            aria-label={t(commonText.close)}
            className={`-mr-2 -mt-1 rounded p-2 text-ink-soft hover:bg-hover hover:text-ink lg:hidden ${focusRing}`}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav aria-label={t(barText.sections)} className="flex-1 border-t border-line px-3 py-3">
          <ul className="space-y-0.5">{sections.map(link)}</ul>
        </nav>

        <div className="space-y-3 border-t border-line px-5 py-4">
          <div className="hidden lg:block">
            <LanguageSwitch />
          </div>
          <ThemeSwitch />
          <SocialLinks />
          {cvPdfs.map((pdf) => (
            <a
              key={pdf.id}
              href={t(pdf.files)}
              download
              className={`flex items-center gap-2 rounded bg-gold px-3 py-2 text-sm font-semibold text-on-accent transition hover:bg-gold/85 ${focusRing}`}
            >
              <svg className="h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 4v12m0 0l-4-4m4 4l4-4"
                />
              </svg>
              {t(pdf.label)}
            </a>
          ))}
        </div>
      </aside>
    </>
  );
}
