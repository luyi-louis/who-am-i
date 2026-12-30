'use client';

import { useState } from 'react';
import { useContent } from '@/contexts/ContentContext';
import { useLanguage } from '@/contexts/LanguageContext';
import type { PhotonicsArea, Screenshot, SectionId } from '@/lib/types';
import { Lightbox, ScreenshotGrid } from './Screenshots';
import { Bullets, Section } from './Section';

/**
 * A trade at a glance: one card per area, each pointing to
 * the section that tells the full story, with its figures when it has some.
 */
function AreaCards({ id, areas }: { id: SectionId; areas: PhotonicsArea[] }) {
  const { sectionTitles } = useContent();
  const { t } = useLanguage();
  const [zoomed, setZoomed] = useState<Screenshot | null>(null);

  return (
    <Section id={id} title={t(sectionTitles[id])}>
      <div className="grid gap-4 md:grid-cols-2">
        {areas.map((area) => (
          <article key={area.id} className="flex flex-col rounded-lg border border-line border-t-4 border-t-accent bg-surface p-6">
            <h3 className="mb-3 text-lg font-bold text-ink">{t(area.title)}</h3>
            <div className="flex-1 text-sm leading-relaxed">
              <Bullets items={t(area.points)} />
              {area.figures && (
                <ScreenshotGrid shots={area.figures} onZoom={setZoomed} className="mt-4 grid grid-cols-2 gap-3" />
              )}
            </div>
            {area.more && (
              <a
                href={`#${area.more}`}
                className="mt-4 self-start text-sm font-medium text-gold hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                {t(sectionTitles[area.more])} →
              </a>
            )}
          </article>
        ))}
      </div>
      {zoomed && <Lightbox screenshot={zoomed} onClose={() => setZoomed(null)} />}
    </Section>
  );
}

export function PhotonicsSection() {
  const { photonics } = useContent();
  return <AreaCards id="photonics" areas={photonics.areas} />;
}

/** Product and production (PLM): specifications, follow-up, shipping, tax credit. */
export function ProductSection() {
  const { product } = useContent();
  return <AreaCards id="product" areas={product.areas} />;
}
