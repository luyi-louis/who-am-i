'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useContent } from '@/contexts/ContentContext';
import { Bullets, Section } from './Section';

export function ResearchSection() {
  const { publications, research, commonText, sectionTitles } = useContent();
  const { t } = useLanguage();
  const pubById = new Map(publications.map((p) => [p.id, p]));

  return (
    <Section id="research" title={t(sectionTitles.research)}>
      <div className="mb-8 rounded-lg border border-line bg-surface p-6">
        <p className="text-sm uppercase tracking-wide text-muted">
          {research.institution} · {research.period}
        </p>
        <h3 className="mt-1 text-2xl font-bold text-ink">{t(research.thesisTitle)}</h3>
        <p className="mt-3 leading-relaxed text-ink-soft">{t(research.summary)}</p>
        {research.manuscriptUrl && (
          <a
            href={research.manuscriptUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block font-medium text-gold hover:text-accent"
          >
            {t(commonText.readThesis)} →
          </a>
        )}
      </div>

      <h3 className="mb-4 text-xl font-bold text-accent">{t(commonText.axes)}</h3>
      <div className="mb-10 grid gap-4 md:grid-cols-2">
        {research.axes.map((axis) => (
          <article key={axis.id} className="rounded-lg border border-line bg-surface p-6">
            <h4 className="text-lg font-bold text-ink">{t(axis.title)}</h4>
            <p className="mt-2 leading-relaxed text-ink-soft">{t(axis.body)}</p>
            {axis.publicationIds && axis.publicationIds.length > 0 && (
              <ul className="mt-3 space-y-1 text-sm">
                {axis.publicationIds.map((id) => {
                  const pub = pubById.get(id);
                  if (!pub) return null;
                  const href = pub.url ?? (pub.doi ? `https://doi.org/${pub.doi}` : undefined);
                  return (
                    <li key={id} className="text-ink-soft">
                      {href ? (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-gold hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                        >
                          {pub.journal} →
                        </a>
                      ) : (
                        pub.journal
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </article>
        ))}
      </div>

      <h3 className="mb-4 text-xl font-bold text-accent">{t(commonText.context)}</h3>
      <Bullets items={t(research.context)} />
    </Section>
  );
}
