'use client';

import { useState } from 'react';
import { useContent } from '@/contexts/ContentContext';
import { useLanguage } from '@/contexts/LanguageContext';
import type { Screenshot } from '@/lib/types';
import { Lightbox } from './Screenshots';
import { Section } from './Section';

/** Public work, to read, play with or reuse: every link visible, nothing folded. */
export function OpenSourceSection() {
  const { openSource, commonText, sectionTitles } = useContent();
  const { t, tx } = useLanguage();
  const [zoomed, setZoomed] = useState<Screenshot | null>(null);

  return (
    <Section id="open" title={t(sectionTitles.open)}>
      {openSource.groups.map((group) => (
        <div key={group.id} className="mt-10 first:mt-0">
          <h3 className="mb-4 text-lg font-semibold text-accent">{t(group.title)}</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.entries.map((entry) => {
              const figure = entry.figure;
              return (
                <article
                  key={entry.id}
                  className={`flex flex-col rounded-lg border border-line bg-surface p-5 shadow-sm ${
                    figure ? 'sm:col-span-2 lg:col-span-3' : ''
                  }`}
                >
                  <h4 className="font-bold text-ink">{tx(entry.name)}</h4>
                  <p className="mt-1 text-sm text-ink-soft">{t(entry.text)}</p>
                  {figure && (
                    <button
                      type="button"
                      onClick={() => setZoomed(figure)}
                      aria-label={`${t(commonText.enlarge)} — ${t(figure.caption)}`}
                      className="mt-3 block w-full max-w-2xl cursor-zoom-in self-center overflow-hidden rounded border border-line hover:border-gold-line"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={figure.src} alt="" loading="lazy" className="w-full" />
                    </button>
                  )}
                  <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-3 text-sm">
                    {entry.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${tx(entry.name)} — ${tx(link.label)}`}
                        className="font-medium text-gold hover:text-accent"
                      >
                        {tx(link.label)} →
                      </a>
                    ))}
                    <span className="ml-auto rounded bg-accent-pale px-2 py-0.5 text-xs text-accent">
                      {tx(entry.licence)}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      ))}
      {zoomed && <Lightbox screenshot={zoomed} onClose={() => setZoomed(null)} />}
    </Section>
  );
}
