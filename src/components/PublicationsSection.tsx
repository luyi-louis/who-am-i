'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useContent } from '@/contexts/ContentContext';
import { Section } from './Section';

/** Each paper: title, authors, journal, a sentence in plain words, DOI and link. */
export function PublicationsSection() {
  const { publications, commonText, sectionTitles } = useContent();
  const { t } = useLanguage();
  if (!publications.length) return null;

  return (
    <Section id="publications" title={t(sectionTitles.publications)} wide={false}>
      <div className="space-y-6">
        {publications.map((pub) => (
          <article key={pub.id} className="border-l-4 border-accent pl-6">
            <h3 lang="en" className="mb-1 text-lg font-bold text-ink">{pub.title}</h3>
            <p className="mb-1 text-sm text-ink-soft">{pub.authors}</p>
            <p className="mb-2 font-medium text-ink-soft">
              {pub.journal} · {pub.date}
            </p>
            {pub.plain && <p className="mb-2 text-sm text-ink-soft">{t(pub.plain)}</p>}
            <div className="flex flex-wrap items-center gap-4 text-sm">
              {pub.doi && <span className="font-mono text-muted">doi:{pub.doi}</span>}
              {(pub.url || pub.doi) && (
                <a
                  href={pub.url ?? `https://doi.org/${pub.doi}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-gold hover:text-accent"
                >
                  {t(commonText.view)} →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
