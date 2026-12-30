'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useContent } from '@/contexts/ContentContext';
import { Name } from './Name';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  const { commonText } = useContent();
  const { t } = useLanguage();

  return (
    <footer className="border-t border-line bg-surface-2 px-4 py-8 text-ink sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SocialLinks />
          <div className="text-left text-sm text-muted sm:text-right">
            <p>{t(commonText.builtWith)}</p>
            <p>
              © 2026 <Name surname="text-[0.8em]" />. {t(commonText.rights)}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
