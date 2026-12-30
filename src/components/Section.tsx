'use client';

import { ReactNode } from 'react';

/**
 * Common frame of a page section. Backgrounds alternate by position (CSS on
 * the parent).
 */
export function Section({
  id,
  title,
  wide = true,
  children,
}: {
  id: string;
  title: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-14 lg:scroll-mt-0 px-4 py-12 sm:px-6">
      <div className={`mx-auto ${wide ? 'max-w-5xl' : 'max-w-4xl'}`}>
        <h2 className="mb-8 flex flex-wrap items-center gap-3 text-3xl font-bold text-ink">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

export function Bullets({ items, accent = 'text-accent' }: { items: string[]; accent?: string }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-ink-soft">
          <span className={`${accent} mt-[0.6em] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-current`} aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Tags({ tags }: { tags?: string[] }) {
  if (!tags?.length) return null;
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span key={tag} className="inline-block rounded-full bg-accent-pale px-3 py-1 text-sm text-accent">
          {tag}
        </span>
      ))}
    </div>
  );
}
