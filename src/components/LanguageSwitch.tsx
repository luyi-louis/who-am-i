'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useContent } from '@/contexts/ContentContext';

export function LanguageSwitch() {
  const { language, setLanguage, available, t } = useLanguage();
  const { languageLabels, languageNames, commonText } = useContent();
  if (available.length < 2) return null;

  return (
    <div className="flex flex-shrink-0" role="group" aria-label={t(commonText.language)}>
      {available.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLanguage(code)}
          aria-pressed={language === code}
          aria-label={languageNames[code]}
          lang={code}
          className={`px-3 py-2 text-sm font-medium transition first:rounded-l last:rounded-r focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
            language === code ? 'bg-gold text-on-accent' : 'bg-hover text-ink hover:bg-line'
          }`}
        >
          {languageLabels[code]}
        </button>
      ))}
    </div>
  );
}
