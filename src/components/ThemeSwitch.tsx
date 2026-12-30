'use client';

import { useLayoutEffect, useState } from 'react';
import { useContent } from '@/contexts/ContentContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { THEME_KEY, type Theme } from '@/lib/theme';

const THEMES: Theme[] = ['dark', 'light'];

function storedTheme(): Theme {
  try {
    return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

/**
 * Dark / light. The choice is applied to <html data-theme> and kept in
 * localStorage; src/app/layout.tsx reads it back before the first paint.
 * Mounted only after hydration (the page shows a splash until then),
 * so the initial state can read storage directly.
 */
export function ThemeSwitch() {
  const { commonText } = useContent();
  const { t } = useLanguage();
  const [theme, setTheme] = useState<Theme>(storedTheme);

  // Re-apply after React resets <html> attributes on the development remount
  // (Next guide "Preventing flash before hydration"); a no-op in production.
  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const choose = (next: Theme) => {
    setTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* storage refused: the choice lasts until the page is left */
    }
  };

  const label = { dark: commonText.themeDark, light: commonText.themeLight };

  return (
    <div className="flex flex-shrink-0" role="group" aria-label={t(commonText.theme)}>
      {THEMES.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => choose(code)}
          aria-pressed={theme === code}
          className={`px-3 py-2 text-sm font-medium transition first:rounded-l last:rounded-r focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
            theme === code ? 'bg-gold text-on-accent' : 'bg-hover text-ink hover:bg-line'
          }`}
        >
          {t(label[code])}
        </button>
      ))}
    </div>
  );
}
