'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useContent } from '@/contexts/ContentContext';

export function HighlightsSection() {
  const { highlights, sectionTitles } = useContent();
  const { t } = useLanguage();
  const shown = highlights;
  if (!shown.length) return null;

  return (
    <section id="highlights" aria-label={t(sectionTitles.highlights)} className="scroll-mt-14 lg:scroll-mt-0 px-4 py-10 sm:px-6">
      <dl className="mx-auto grid max-w-5xl grid-cols-2 gap-4 lg:grid-cols-4">
        {shown.map((h) => (
          <div key={h.id} className="flex flex-col rounded-lg border border-line bg-surface p-5 shadow-sm">
            <dt className="order-2 mt-1 text-sm leading-snug text-ink-soft">{t(h.label)}</dt>
            <dd className="order-1 text-3xl font-bold tabular-nums text-accent">{typeof h.value === 'string' ? h.value : t(h.value)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
