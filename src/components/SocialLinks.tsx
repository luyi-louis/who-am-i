'use client';

import { useContent } from '@/contexts/ContentContext';

const iconClass =
  'w-9 h-9 p-2 rounded-full bg-hover hover:bg-gold hover:text-on-accent text-ink transition';

export function SocialLinks() {
  const { cvData } = useContent();
  const { links } = cvData.personal;
  if (!links) return null;

  return (
    <div className="flex gap-3">
      {links.github && (
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
        >
          <svg className={iconClass} viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
          </svg>
        </a>
      )}
      {links.orcid && (
        <a
          href={links.orcid}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="ORCID"
          title="ORCID"
        >
          <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zM7.37 17.53H5.91V7.9h1.46v9.63zm-.73-10.9a.95.95 0 1 1 0-1.91.95.95 0 0 1 0 1.91zm11.9 10.9h-1.46v-.01c-.02 0 0 .01-.02.01h-3.98V7.9h3.66c2.85 0 4.87 1.99 4.87 4.81 0 2.84-2.06 4.82-3.07 4.82zm-2.11-8.3h-1.89v6.97h1.94c2.05 0 3.32-1.36 3.32-3.49 0-2.09-1.32-3.48-3.37-3.48z" />
          </svg>
        </a>
      )}
      {links.zenodo && (
        <a
          href={links.zenodo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Zenodo"
          title="Zenodo"
        >
          <svg className={iconClass} viewBox="0 0 24 24" fill="none">
            <rect
              x="2"
              y="2"
              width="20"
              height="20"
              rx="5"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M8 8h8l-8 8h8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      )}
    </div>
  );
}
