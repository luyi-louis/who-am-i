'use client';

import { useEffect, useState } from 'react';
import type { SectionId } from '@/lib/types';

/**
 * The section being read: the last one whose top has passed the upper third
 * of the window; at the very bottom of the page, the last section.
 */
export function useActiveSection(ids: SectionId[]): SectionId | null {
  const key = ids.join(' ');
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    const list = (key ? key.split(' ') : []) as SectionId[];
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight / 3;
      let current: SectionId | null = null;
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom && list.length > 0) current = list[list.length - 1];
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [key]);

  return active;
}
