'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useContent } from '@/contexts/ContentContext';
import type { Language } from '@/lib/types';
import { Section } from './Section';

const FIRST = 6;

const QUOTES: Record<Language, [string, string]> = {
  en: ['“', '”'],
  fr: ['«\u00a0', '\u00a0»'],
};

/** Sentences from recommendation letters, and one said in public; authors not named. */
export function TestimonialsSection() {
  const { testimonials, commonText, sectionTitles } = useContent();
  const { t, language } = useLanguage();
  const [all, setAll] = useState(false);
  if (!testimonials.length) return null;

  const shown = all ? testimonials : testimonials.slice(0, FIRST);
  const [open, close] = QUOTES[language];

  return (
    <Section id="testimonials" title={t(sectionTitles.testimonials)}>
      <div className="grid gap-4 md:grid-cols-2">
        {shown.map((q) => (
          <figure key={q.id} className="rounded-lg border border-line bg-surface p-6">
            <blockquote lang={q.original === language ? undefined : language} className="leading-relaxed text-ink">
              {open}
              {t(q.text)}
              {close}
            </blockquote>
            <figcaption className="mt-3 text-sm text-muted">
              — {t(q.role)}, {q.year}
              {q.original !== language && t(commonText.translatedFromEnglish) && (
                <span className="italic"> ({t(commonText.translatedFromEnglish)})</span>
              )}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-ink-soft">{t(commonText.fromLetters)}</p>
        {testimonials.length > FIRST && (
          <button
            type="button"
            onClick={() => setAll((v) => !v)}
            className="text-sm font-medium text-gold hover:text-accent"
          >
            {all ? t(commonText.showLess) : `${t(commonText.showAll)} (${testimonials.length})`}
          </button>
        )}
      </div>
    </Section>
  );
}
