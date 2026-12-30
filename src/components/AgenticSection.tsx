'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useContent } from '@/contexts/ContentContext';
import { ExpandableCardGrid } from './ExpandableCardGrid';
import { Section } from './Section';

export function AgenticSection() {
  const { agentic, commonText } = useContent();
  const { t } = useLanguage();
  const intro = agentic.intro;

  const systems = agentic.systems.map((s) => ({
    id: s.id,
    label: t(s.name),
    summary: (open: boolean) => (
      <div>
        <h4 className={`font-bold text-ink ${open ? 'text-xl' : 'text-lg'}`}>{t(s.name)}</h4>
        {!open && s.figures?.[0] && (
          <p className="mt-2 text-sm text-ink-soft">
            <span className="font-semibold tabular-nums text-accent">{s.figures[0].value}</span>{' '}
            {t(s.figures[0].label)}
          </p>
        )}
      </div>
    ),
    detail: (
      <div>
        <p className="leading-relaxed text-ink-soft">{t(s.body)}</p>
        {s.figures && s.figures.length > 0 && (
          <dl className="mt-4 grid gap-3 sm:grid-cols-3">
            {s.figures.map((f, i) => (
              <div key={i} className="flex flex-col-reverse rounded bg-surface-2 p-3">
                <dt className="text-sm text-ink-soft">{t(f.label)}</dt>
                <dd className="text-2xl font-bold tabular-nums text-accent">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    ),
  }));

  const principles = agentic.principles;

  return (
    <Section id="agentic" title={t(agentic.title)}>
      <p className="mb-10 max-w-3xl text-lg leading-relaxed text-ink-soft">{t(intro)}</p>

      <h3 className="mb-4 text-xl font-bold text-accent">{t(commonText.systems)}</h3>
      <ExpandableCardGrid items={systems} accentClass="border-t-accent" />

      <h3 className="mb-4 mt-12 text-xl font-bold text-accent">{t(commonText.principles)}</h3>
      <ol className="grid gap-4 md:grid-cols-2">
        {principles.map((p) => (
          <li key={p.id} className="rounded-lg border border-line bg-surface p-5">
            <p className="font-semibold text-ink">{t(p.title)}</p>
            <p className="mt-1 text-ink-soft">{t(p.text)}</p>
            {p.ruleIds && p.ruleIds.length > 0 && (
              <p className="mt-2 font-mono text-xs text-muted">
                {t(commonText.rules)} {p.ruleIds.join(', ')}
              </p>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
