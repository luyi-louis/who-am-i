'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useContent } from '@/contexts/ContentContext';
import { ExpandableCardGrid } from './ExpandableCardGrid';
import { Bullets, Section } from './Section';

export function TeachingSection() {
  const { teaching, commonText, sectionTitles } = useContent();
  const { t } = useLanguage();
  if (!teaching.length) return null;

  const items = teaching.map((item) => ({
    id: item.id,
    label: t(item.title),
    summary: (open: boolean) => (
      <div>
        <h3 className={`mb-1 font-bold text-ink ${open ? 'text-xl' : 'text-lg'}`}>{t(item.title)}</h3>
        <p className="text-sm text-ink-soft">{t(item.context)}</p>
      </div>
    ),
    detail: (
      <div>
        <Bullets items={t(item.description)} />
        {item.url && (
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block font-medium text-gold hover:text-accent"
          >
            {t(commonText.open)} →
          </a>
        )}
      </div>
    ),
  }));

  return (
    <Section id="teaching" title={t(sectionTitles.teaching)}>
      <ExpandableCardGrid items={items} accentClass="border-t-accent" />
    </Section>
  );
}
