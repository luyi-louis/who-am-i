'use client';

import { useId, useLayoutEffect, useRef } from 'react';
import { useContent } from '@/contexts/ContentContext';
import { useLanguage } from '@/contexts/LanguageContext';
import type { Screenshot } from '@/lib/types';

/** One image enlarged in a native modal dialog. */
export function Lightbox({ screenshot, onClose }: { screenshot: Screenshot; onClose: () => void }) {
  const { t } = useLanguage();
  const { commonText } = useContent();
  const ref = useRef<HTMLDialogElement>(null);
  const captionId = useId();

  // A native modal dialog: top layer, the rest of the page inert, Escape
  // closes it (the 'close' event), focus moves in and returns to the opener.
  useLayoutEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement as HTMLElement | null;
    if (dialog && !dialog.open) dialog.showModal();
    return () => {
      if (dialog?.open) dialog.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={captionId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="m-auto max-h-none max-w-none cursor-zoom-out bg-transparent p-0 backdrop:bg-black/85"
    >
      <div className="flex max-w-[95vw] flex-col items-center p-4">
        <button
          type="button"
          onClick={onClose}
          className="mb-3 self-end rounded px-3 py-1 text-sm font-medium text-white ring-1 ring-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {t(commonText.close)}
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={screenshot.src} alt="" className="max-h-[80vh] max-w-full cursor-default rounded shadow-2xl" />
        <p id={captionId} className="mt-4 text-sm text-slate-200">
          {t(screenshot.caption)}
        </p>
      </div>
    </dialog>
  );
}

/** Thumbnails with their captions; a click asks for the enlarged view. */
export function ScreenshotGrid({
  shots,
  onZoom,
  className = 'mt-4 grid grid-cols-2 gap-3 md:grid-cols-3',
}: {
  shots: Screenshot[];
  onZoom: (shot: Screenshot) => void;
  className?: string;
}) {
  const { t } = useLanguage();
  const { commonText } = useContent();
  if (!shots.length) return null;
  return (
    <div className={className}>
      {shots.map((shot) => (
        <figure key={shot.src}>
          <button
            type="button"
            onClick={() => onZoom(shot)}
            aria-label={`${t(commonText.enlarge)} — ${t(shot.caption)}`}
            className="block w-full cursor-zoom-in overflow-hidden rounded border border-line transition hover:border-gold-line"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shot.src} alt="" loading="lazy" className="h-32 w-full bg-surface object-cover object-top" />
          </button>
          <figcaption className="mt-1 text-xs text-muted">{t(shot.caption)}</figcaption>
        </figure>
      ))}
    </div>
  );
}
