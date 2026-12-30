'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useContent } from '@/contexts/ContentContext';
import { ExpandableCardGrid } from './ExpandableCardGrid';
import { Bullets, Section } from './Section';

/** Most recent first. */
function startKey(date: string): number {
  const [m, y] = date.split('/').map(Number);
  return (y || 0) * 12 + (m || 0);
}

export function EducationSection() {
  const { cvData, sectionTitles, commonText } = useContent();
  const { t } = useLanguage();
  const education = [...cvData.education].sort(
    (a, b) => startKey(b.startDate) - startKey(a.startDate),
  );

  const items = education.map((edu) => ({
    id: edu.id,
    label: t(edu.degree),
    summary: (open: boolean) => (
      <div>
        {edu.logo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={edu.logo}
            alt=""
            className={`rounded object-contain ${open ? 'mb-2 h-10 w-10' : 'mx-auto mb-3 h-12 w-12'}`}
          />
        )}
        <h3 className={`mb-1 font-bold text-ink ${open ? 'text-xl' : 'text-lg'}`}>{t(edu.degree)}</h3>
        <p className="font-semibold text-ink-soft">
          {edu.institution}
          {open && <span className="font-normal text-ink-soft"> — {edu.location}</span>}
        </p>
        <p className="mt-1 text-sm text-muted">
          {edu.startDate} — {edu.endDate === 'Present' ? t(commonText.present) : edu.endDate}
        </p>
      </div>
    ),
    detail: <Bullets items={t(edu.description)} />,
  }));

  return (
    <Section id="education" title={t(sectionTitles.education)}>
      <ExpandableCardGrid items={items} accentClass="border-t-accent" />
    </Section>
  );
}
