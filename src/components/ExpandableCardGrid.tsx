'use client';

import { ReactNode, useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export interface ExpandableItem {
  id: string;
  /** Plain-text name of the card, in the visitor's language: the toggle button's accessible name. */
  label: string;
  /** Always-visible part of the card; receives the open state. */
  summary: (open: boolean) => ReactNode;
  /** Content revealed when the card expands to full width. */
  detail: ReactNode;
}

interface ExpandableCardGridProps {
  items: ExpandableItem[];
  /** Tailwind classes for the expanded card's top border accent, e.g. 'border-t-accent' */
  accentClass?: string;
}

/**
 * Cards that expand to full width. The summary (with its heading) stays
 * outside the control, so headings remain headings for assistive
 * technology; a real <button> laid over it toggles the card. Closed, the
 * button covers the whole card; open, only the summary, so the links of the
 * detail stay reachable.
 */
export function ExpandableCardGrid({
  items,
  accentClass = 'border-t-line-strong',
}: ExpandableCardGridProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const baseId = useId();

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const open = item.id === openId;
        const detailId = `${baseId}-${item.id}`;
        const toggle = () => setOpenId(open ? null : item.id);
        return (
          <motion.div
            key={item.id}
            layout
            transition={{ layout: { duration: 0.35, ease: 'easeInOut' } }}
            className={`relative overflow-hidden rounded-lg border border-line bg-surface ${
              open
                ? `col-span-full border-t-4 p-6 shadow-lg ${accentClass}`
                : 'flex min-h-[150px] flex-col justify-center p-6 shadow-sm hover:border-line-strong hover:shadow-md'
            }`}
          >
            <div className={open ? '' : 'w-full'}>
              <motion.div
                layout="position"
                className={`flex items-start gap-4 ${open ? 'relative' : ''}`}
              >
                <div className={open ? 'flex-1 text-left' : 'flex-1 text-center'}>
                  {item.summary(open)}
                </div>
                {open && (
                  <svg
                    className="mt-1 h-5 w-5 flex-shrink-0 text-muted"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={detailId}
                  aria-label={item.label}
                  onClick={toggle}
                  className="absolute inset-0 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus"
                />
              </motion.div>

              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    id={detailId}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-left"
                  >
                    <div className="pt-4">{item.detail}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
