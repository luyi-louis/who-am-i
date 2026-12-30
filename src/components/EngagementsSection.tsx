'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useContent } from '@/contexts/ContentContext';
import { ExpandableCardGrid } from './ExpandableCardGrid';
import { Section } from './Section';

export function EngagementsSection() {
  const { cvData, sectionTitles } = useContent();
  const { t } = useLanguage();
  if (!cvData.engagements.length) return null;

  const items = cvData.engagements.map((engagement) => ({
    id: engagement.id,
    label: t(engagement.title),
    summary: (open: boolean) => (
      <h3 className={`font-bold text-ink ${open ? 'text-xl' : 'text-lg'}`}>{t(engagement.title)}</h3>
    ),
    detail: <p className="leading-relaxed text-ink-soft">{t(engagement.description)}</p>,
  }));

  return (
    <Section id="engagements" title={t(sectionTitles.engagements)}>
      <ExpandableCardGrid items={items} accentClass="border-t-gold" />
    </Section>
  );
}
