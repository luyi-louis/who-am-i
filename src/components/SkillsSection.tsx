'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useContent } from '@/contexts/ContentContext';
import { Section } from './Section';

export function SkillsSection() {
  const { cvData, sectionTitles } = useContent();
  const { t, tx } = useLanguage();

  const { skills } = cvData;

  return (
    <Section id="skills" title={t(sectionTitles.skills)} wide={false}>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {skills.map((group, idx) => (
          <div key={group.id ?? idx} className="rounded-lg border border-line bg-surface p-6">
            <h3 className="mb-4 text-lg font-bold text-ink">{t(group.category)}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={typeof skill === 'string' ? skill : skill.en}
                  className="rounded-full bg-accent-pale px-4 py-2 text-sm font-medium text-accent"
                >
                  {tx(skill)}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
