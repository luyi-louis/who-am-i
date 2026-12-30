'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useContent } from '@/contexts/ContentContext';
import type { Project, Screenshot } from '@/lib/types';
import { ExpandableCardGrid } from './ExpandableCardGrid';
import { Bullets, Section, Tags } from './Section';
import { Lightbox, ScreenshotGrid } from './Screenshots';
import { PACKAGING, ToolGraph } from './ToolGraph';

function Pill({ children, tone }: { children: React.ReactNode; tone: 'gold' | 'green' | 'slate' }) {
  const tones = {
    gold: 'bg-gold-pale text-gold',
    green: 'bg-accent-pale text-accent',
    slate: 'bg-surface-3 text-ink-soft',
  };
  return <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${tones[tone]}`}>{children}</span>;
}

/**
 * Software and tools. The ecosystem map comes first: choosing a node shows
 * that tool's card under the map (screenshots first, when there are some).
 * The projects outside the ecosystem follow as cards, most relevant first.
 */
export function ProjectsSection() {
  const { tools, toolGraph, commonText, sectionTitles } = useContent();
  const { t, tx } = useLanguage();
  const [zoomed, setZoomed] = useState<Screenshot | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  const projectOf = (id: string | null) =>
    id === PACKAGING ? toolGraph.packaging.project : toolGraph.nodes.find((n) => n.id === id)?.project;
  const shown = tools.find((p) => p.id === projectOf(selected));
  const inGraph = new Set([...toolGraph.nodes.map((n) => n.project), toolGraph.packaging.project]);
  const others = tools.filter((p) => !inGraph.has(p.id));

  // Bring the card into view when a node is chosen.
  useEffect(() => {
    if (shown) panelRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [shown]);

  if (!tools.length) return null;

  const summary = (project: Project, open: boolean) => (
    <div>
      <h3 className={`mb-1 font-bold text-ink ${open ? 'text-xl' : 'text-lg'}`}>{tx(project.name)}</h3>
      <p className="text-sm text-ink-soft">{t(project.context)}</p>
      <div className={`mt-2 flex flex-wrap gap-1 ${open ? 'justify-start' : 'justify-center'}`}>
        {project.visibility === 'public' && <Pill tone="green">{t(commonText.public)}</Pill>}
        {project.visibility === 'internal' && <Pill tone="slate">{t(commonText.internal)}</Pill>}
        {project.agentBuilt && <Pill tone="gold">{t(commonText.agentBuilt)}</Pill>}
      </div>
    </div>
  );

  const detail = (project: Project) => (
    <div>
      <Bullets
        items={t(project.description)}
        accent="text-gold"
      />

      <ScreenshotGrid shots={project.screenshots} onZoom={setZoomed} />

      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block font-medium text-gold hover:text-accent"
        >
          {t(commonText.open)} → <span className="text-sm text-muted">{project.url.replace(/^https?:\/\//, '')}</span>
        </a>
      )}

      <Tags tags={project.tags} />
    </div>
  );

  const items = others.map((project) => ({
    id: project.id,
    label: tx(project.name),
    summary: (open: boolean) => summary(project, open),
    detail: detail(project),
  }));

  return (
    <Section id="tools" title={t(sectionTitles.tools)}>
      <h3 className="mb-3 text-lg font-semibold text-accent">{t(toolGraph.text.ecosystem)}</h3>
      <ToolGraph
        selected={selected}
        onSelect={(id) => setSelected((current) => (current === id ? null : id))}
        panelId={panelId}
      />

      <div id={panelId} ref={panelRef} className="scroll-mt-16 lg:scroll-mt-4">
        {shown && (
          <article className="mt-4 rounded-lg border border-t-4 border-line border-t-gold bg-surface p-6 shadow-lg">
            <div className="flex items-start gap-4">
              <div className="flex-1">{summary(shown, true)}</div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={t(commonText.close)}
                className="-mr-2 -mt-2 rounded p-2 text-muted hover:bg-surface-3 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="pt-4">{detail(shown)}</div>
          </article>
        )}
      </div>

      {items.length > 0 && (
        <>
          <h3 className="mb-4 mt-12 text-lg font-semibold text-accent">{t(toolGraph.text.others)}</h3>
          <ExpandableCardGrid items={items} accentClass="border-t-gold" />
        </>
      )}
      {zoomed && <Lightbox screenshot={zoomed} onClose={() => setZoomed(null)} />}
    </Section>
  );
}
