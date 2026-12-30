'use client';

import { useId, useLayoutEffect, useRef, useState } from 'react';
import { useContent } from '@/contexts/ContentContext';
import { useLanguage } from '@/contexts/LanguageContext';
import type { ToolLevel, ToolLink, ToolNode } from '@/lib/types';

const LEVELS: ToolLevel[] = ['production', 'business', 'engines'];

/** The id ToolGraph reports for the packaging band. */
export const PACKAGING = 'packaging';

type Box = { x: number; y: number; w: number; h: number };

const COLOR: Record<ToolLink['kind'], string> = {
  code: 'var(--color-accent)',
  planned: 'var(--color-gold)',
  exchange: 'var(--color-muted)',
};
const DASH: Record<ToolLink['kind'], string | undefined> = { code: undefined, planned: '6 5', exchange: '2 4' };

type Side = 'top' | 'bottom' | 'left' | 'right';
type Point = { x: number; y: number; side: Side };

const centre = (b: Box) => ({ x: b.x + b.w / 2, y: b.y + b.h / 2 });

/** Which sides a link leaves `a` and enters `b` by: side to side within a row, else top/bottom. */
function sidesOf(a: Box, b: Box): [Side, Side] {
  const ca = centre(a);
  const cb = centre(b);
  if (Math.abs(ca.y - cb.y) < Math.min(a.h, b.h) / 2) return ca.x < cb.x ? ['right', 'left'] : ['left', 'right'];
  return ca.y < cb.y ? ['bottom', 'top'] : ['top', 'bottom'];
}

/**
 * Where every link meets its two boxes. The links on one side of a box are
 * spread along it, in the order of the box at their other end, so that they
 * neither overlap nor cross at the box.
 */
function anchors(links: ToolLink[], boxes: Record<string, Box>): Map<ToolLink, [Point, Point]> {
  const slots = new Map<string, { link: ToolLink; end: 0 | 1; other: Box }[]>();
  for (const l of links) {
    const a = boxes[l.from];
    const b = boxes[l.to];
    if (!a || !b) continue;
    const [sa, sb] = sidesOf(a, b);
    for (const [node, side, end, other] of [
      [l.from, sa, 0, b],
      [l.to, sb, 1, a],
    ] as const) {
      const key = `${node}|${side}`;
      slots.set(key, [...(slots.get(key) ?? []), { link: l, end, other }]);
    }
  }
  const out = new Map<ToolLink, [Point, Point]>();
  for (const [key, list] of slots) {
    const [node, side] = key.split('|') as [string, Side];
    const box = boxes[node];
    const vertical = side === 'top' || side === 'bottom';
    list.sort((p, q) => (vertical ? centre(p.other).x - centre(q.other).x : centre(p.other).y - centre(q.other).y));
    list.forEach(({ link, end }, i) => {
      const f = (i + 1) / (list.length + 1);
      const point: Point = vertical
        ? { x: box.x + box.w * (0.2 + 0.6 * f), y: side === 'top' ? box.y : box.y + box.h, side }
        : { x: side === 'left' ? box.x : box.x + box.w, y: box.y + box.h * (0.25 + 0.5 * f), side };
      const pair = out.get(link) ?? ([undefined, undefined] as unknown as [Point, Point]);
      pair[end] = point;
      out.set(link, pair);
    });
  }
  return out;
}

/** A straight line side to side, a vertical S-curve between rows. */
function linkPath(p: Point, q: Point): string {
  if (p.side === 'left' || p.side === 'right') return `M ${p.x} ${p.y} L ${q.x} ${q.y}`;
  const my = (p.y + q.y) / 2;
  return `M ${p.x} ${p.y} C ${p.x} ${my}, ${q.x} ${my}, ${q.x} ${q.y}`;
}

/**
 * The ecosystem map: one row per level, links drawn between the boxes as they
 * lay out (measured, so the map follows the width and the language). Choosing
 * a node reports it through `onSelect`; hovering or focusing one highlights
 * its links and lists them under the map.
 */
export function ToolGraph({
  selected,
  onSelect,
  panelId,
}: {
  selected: string | null;
  onSelect: (id: string) => void;
  /** Id of the card panel the nodes control. */
  panelId: string;
}) {
  const { toolGraph } = useContent();
  const { t, tx, language } = useLanguage();
  const markerId = useId().replace(/:/g, '');
  const wrap = useRef<HTMLDivElement>(null);
  const nodeEls = useRef(new Map<string, HTMLElement>());
  const [boxes, setBoxes] = useState<Record<string, Box>>({});
  const [hover, setHover] = useState<string | null>(null);

  const { nodes, links, levels, text } = toolGraph;
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const active = hover ?? (selected !== PACKAGING ? selected : null);
  const linked = new Set<string>();
  if (active) {
    for (const l of links) {
      if (l.from === active) linked.add(l.to);
      if (l.to === active) linked.add(l.from);
    }
  }

  // Measure every node relative to the map; again whenever a size changes
  // (ResizeObserver also reports once when observation starts).
  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => {
      const base = el.getBoundingClientRect();
      const next: Record<string, Box> = {};
      nodeEls.current.forEach((node, id) => {
        const r = node.getBoundingClientRect();
        next[id] = { x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height };
      });
      setBoxes(next);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    nodeEls.current.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [language]);

  const ends = anchors(links, boxes);

  const nodeButton = (node: ToolNode) => {
    const wip = !node.project;
    const isSelected = selected === node.id;
    const dimmed = !!active && active !== node.id && !linked.has(node.id);
    return (
      <button
        key={node.id}
        ref={(el) => {
          if (el) nodeEls.current.set(node.id, el);
          else nodeEls.current.delete(node.id);
        }}
        type="button"
        onClick={() => onSelect(node.id)}
        onMouseEnter={() => setHover(node.id)}
        onMouseLeave={() => setHover(null)}
        onFocus={() => setHover(node.id)}
        onBlur={() => setHover(null)}
        aria-controls={wip ? undefined : panelId}
        aria-expanded={wip ? undefined : isSelected}
        className={`relative min-w-[6.75rem] max-w-[10rem] flex-[1_1_6.75rem] rounded-lg border px-3 py-2 text-center text-sm shadow-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
          wip
            ? 'border-dashed border-line-strong bg-surface-3 text-muted'
            : `bg-surface text-ink hover:border-accent border-line-strong`
        } ${isSelected ? 'ring-2 ring-focus ring-offset-2 ring-offset-surface' : ''} ${dimmed ? 'opacity-40' : ''}`}
      >
        <span className="block font-semibold leading-tight">{tx(node.name)}</span>
        {node.role && <span className="mt-0.5 block text-xs leading-snug text-muted">{t(node.role)}</span>}
        {wip && <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-wide">{t(text.wip)}</span>}
      </button>
    );
  };

  const describe = (id: string) => {
    const node = byId.get(id);
    if (!node) return null;
    const parts = links
      .filter((l) => l.from === id || l.to === id)
      .map((l) => {
        const other = byId.get(l.from === id ? l.to : l.from);
        const arrow = l.kind === 'exchange' ? '↔' : l.from === id ? '→' : '←';
        return other ? `${arrow} ${tx(other.name)} (${t(l.label)})` : '';
      })
      .filter(Boolean);
    return (
      <>
        <strong className="font-semibold text-ink">{tx(node.name)}</strong>
        {parts.length > 0 && `${language === 'fr' ? '\u00a0: ' : ': '}${parts.join(' · ')}`}
      </>
    );
  };

  const sample = (kind: ToolLink['kind']) => (
    <svg width="28" height="8" aria-hidden className="mr-1.5 inline-block align-middle">
      <line x1="1" y1="4" x2="27" y2="4" stroke={COLOR[kind]} strokeWidth="2" strokeDasharray={DASH[kind]} />
    </svg>
  );

  return (
    <div>
      <div ref={wrap} className="relative rounded-lg border border-line bg-surface px-3 py-4 sm:px-5">
        <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          <defs>
            {(Object.keys(COLOR) as ToolLink['kind'][]).map((kind) => (
              <marker
                key={kind}
                id={`${markerId}-${kind}`}
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path d="M 0 0 L 10 5 L 0 10 z" fill={COLOR[kind]} />
              </marker>
            ))}
          </defs>
          {links.map((l) => {
            const end = ends.get(l);
            if (!end) return null;
            const on = !active || l.from === active || l.to === active;
            const marker = `url(#${markerId}-${l.kind})`;
            return (
              <path
                key={`${l.from}-${l.to}`}
                d={linkPath(end[0], end[1])}
                fill="none"
                stroke={COLOR[l.kind]}
                strokeWidth={active && on ? 2.5 : 1.6}
                strokeDasharray={DASH[l.kind]}
                opacity={on ? 0.9 : 0.12}
                markerEnd={marker}
                markerStart={l.kind === 'exchange' ? marker : undefined}
                className="transition-opacity"
              />
            );
          })}
        </svg>

        <button
          type="button"
          onClick={() => onSelect(PACKAGING)}
          aria-controls={panelId}
          aria-expanded={selected === PACKAGING}
          className={`relative block w-full rounded-md border border-gold-line bg-gold-pale px-3 py-1.5 text-center text-sm text-gold transition hover:border-gold-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
            selected === PACKAGING ? 'ring-2 ring-focus ring-offset-2 ring-offset-surface' : ''
          }`}
        >
          {t(toolGraph.packaging.label)}
        </button>

        {LEVELS.map((level) => (
          <div key={level} className="mt-9">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">{t(levels[level])}</p>
            <div className={`flex flex-wrap justify-center gap-y-8 ${level === 'production' ? 'gap-x-16' : 'gap-x-3'}`}>
              {nodes.filter((n) => n.level === level).map(nodeButton)}
            </div>
          </div>
        ))}

        <a
          href="#agentic"
          className="relative mt-8 block rounded-md border border-dashed border-line-strong bg-accent-pale px-3 py-1.5 text-center text-sm text-accent transition hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          {t(toolGraph.devEnv.label)}
        </a>
      </div>

      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink-soft">
        <span>{sample('code')}{t(text.legendCode)}</span>
        <span>{sample('planned')}{t(text.legendPlanned)}</span>
        <span>{sample('exchange')}{t(text.legendExchange)}</span>
        <span>
          <span className="mr-1.5 inline-block h-3 w-5 rounded-sm border border-dashed border-line-strong bg-surface-3 align-middle" aria-hidden />
          {t(text.legendWip)}
        </span>
      </div>
      <p className="mt-2 min-h-[2.5rem] text-sm text-ink-soft" aria-live="polite">
        {active ? describe(active) : t(text.hint)}
      </p>
    </div>
  );
}
