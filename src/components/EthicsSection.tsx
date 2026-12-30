'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useContent } from '@/contexts/ContentContext';
import { Bullets, Section } from './Section';

/** The research-ethics section that closes the thesis, in a few lines, and a link to the full text. */
export function EthicsSection() {
  const { ethics, commonText } = useContent();
  const { t } = useLanguage();

  return (
    <Section id="ethics" title={t(ethics.title)} wide={false}>
      <Bullets items={t(ethics.lines)} />
      {ethics.sourceUrl && (
        <a
          href={ethics.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block font-medium text-gold hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          {t(commonText.readThesis)} →
        </a>
      )}
    </Section>
  );
}
