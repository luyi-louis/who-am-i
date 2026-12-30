'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useContent } from '@/contexts/ContentContext';
import { ExpandableCardGrid } from './ExpandableCardGrid';
import { Bullets, Section, Tags } from './Section';

export function ExperienceSection() {
  const { cvData, sectionTitles, commonText } = useContent();
  const { t } = useLanguage();

  const items = cvData.experience.map((job) => ({
    id: job.id,
    label: t(job.title),
    summary: (open: boolean) => (
      <div>
        {job.logos && (
          <div className={`flex gap-2 ${open ? 'mb-2 justify-start' : 'mb-3 justify-center'}`}>
            {job.logos.map((logo) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={logo}
                src={logo}
                alt=""
                className={`object-contain ${open ? 'h-10 w-10' : 'h-14 w-14'}`}
              />
            ))}
          </div>
        )}
        <h3 className={`mb-1 font-bold text-ink ${open ? 'text-xl' : 'text-lg'}`}>{t(job.title)}</h3>
        <p className="font-semibold text-ink-soft">
          {job.company}
          {open && <span className="font-normal text-ink-soft"> — {job.location}</span>}
        </p>
        {job.startDate && (
          <p className="mt-1 text-sm text-muted">
            {job.startDate} — {job.endDate === 'Present' ? t(commonText.present) : job.endDate}
          </p>
        )}
      </div>
    ),
    detail: (
      <div>
        <Bullets items={t(job.description)} />
        <Tags tags={job.tags} />
      </div>
    ),
  }));

  return (
    <Section id="experience" title={t(sectionTitles.experience)}>
      <ExpandableCardGrid items={items} accentClass="border-t-accent" />
    </Section>
  );
}
