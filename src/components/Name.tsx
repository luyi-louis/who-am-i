'use client';

import { useContent } from '@/contexts/ContentContext';

export function Name({ surname = 'text-[0.55em]' }: { surname?: string }) {
  const { cvData } = useContent();
  const { name, display } = cvData.personal;
  return (
    <>
      <span className="sr-only">{name}</span>
      <span aria-hidden="true">
        {display.first} <span className={surname}>{display.last}</span>
      </span>
    </>
  );
}
