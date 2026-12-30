'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useContent } from '@/contexts/ContentContext';
import { Name } from './Name';

export function Header() {
  const { pitch, headline, cvData } = useContent();
  const { t } = useLanguage();
  const { personal } = cvData;

  const initials = personal.display.first[0] + personal.display.last[0];

  return (
    <header id="top" className="bg-surface-2 px-4 py-12 text-ink sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6">
          <div className="flex items-center gap-4 sm:gap-6">
            {personal.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={personal.photo}
                alt={personal.name}
                className="h-24 w-24 flex-shrink-0 rounded-full border-2 border-gold-line object-cover"
              />
            ) : (
              <div
                aria-hidden
                className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full border-2 border-gold-line bg-accent-pale text-2xl font-bold text-gold sm:h-24 sm:w-24 sm:text-3xl"
              >
                {initials}
              </div>
            )}
            <div>
              <h1 className="mb-2 text-3xl font-bold sm:text-4xl">
                <Name />
              </h1>
              <p className="text-lg text-gold sm:text-xl">{t(headline)}</p>
            </div>
          </div>
        </div>

        <p className="max-w-3xl leading-relaxed text-ink-soft">{t(pitch)}</p>
      </div>
    </header>
  );
}
