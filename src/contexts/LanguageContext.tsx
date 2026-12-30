'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Language } from '@/lib/types';
import { LANGUAGE_STORAGE_KEY } from '@/lib/audience';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  /** Languages offered. */
  available: Language[];
  t: <T>(key: Record<Language, T>) => T;
  /** A proper name kept as a plain string, or a text translated by language. */
  tx: (value: string | Record<Language, string>) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function storedLanguage(): string | null {
  try {
    return window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  } catch {
    return null;
  }
}

/** First browser language that is offered, e.g. 'fr-FR' → 'fr'. */
function browserLanguage(available: Language[]): Language | null {
  const prefs = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const pref of prefs) {
    const code = pref?.slice(0, 2).toLowerCase() as Language;
    if (available.includes(code)) return code;
  }
  return null;
}

export function LanguageProvider({
  children,
  available,
}: {
  children: React.ReactNode;
  available: Language[];
}) {
  // 'en' during server rendering and hydration; the visitor's language is
  // applied right after (nothing language-dependent is shown before that).
  const [language, setLanguageState] = useState<Language>('en');
  const availableKey = available.join(',');

  useEffect(() => {
    const offered = availableKey.split(',') as Language[];
    const stored = storedLanguage() as Language | null;
    const initial =
      (stored && offered.includes(stored) ? stored : null) ?? browserLanguage(offered) ?? 'en';
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only preference, read once after hydration
    setLanguageState(initial);
  }, [availableKey]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback(
    (lang: Language) => {
      if (!availableKey.split(',').includes(lang)) return;
      setLanguageState(lang);
      try {
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
      } catch {
        /* not remembered */
      }
    },
    [availableKey],
  );

  const t = <T,>(key: Record<Language, T>): T => key[language];
  const tx = (value: string | Record<Language, string>): string =>
    typeof value === 'string' ? value : value[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, available, t, tx }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
