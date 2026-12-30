'use client';

import { Fragment, ReactNode, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ContentProvider, useContent } from '@/contexts/ContentContext';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { SECTION_ORDER } from '@/lib/audience';
import type { SiteContent } from '@/lib/content';
import type { SectionId } from '@/lib/types';
import { AgenticSection } from './AgenticSection';
import { EducationSection } from './EducationSection';
import { EngagementsSection } from './EngagementsSection';
import { EthicsSection } from './EthicsSection';
import { ExperienceSection } from './ExperienceSection';
import { Footer } from './Footer';
import { Header } from './Header';
import { HighlightsSection } from './HighlightsSection';
import { Name } from './Name';
import { OpenSourceSection } from './OpenSourceSection';
import { PhotonicsSection, ProductSection } from './PhotonicsSection';
import { ProjectsSection } from './ProjectsSection';
import { PublicationsSection } from './PublicationsSection';
import { ResearchSection } from './ResearchSection';
import { Sidebar, storedFold } from './Sidebar';
import { SkillsSection } from './SkillsSection';
import { TeachingSection } from './TeachingSection';
import { TestimonialsSection } from './TestimonialsSection';

const SECTIONS: Record<SectionId, () => ReactNode> = {
  highlights: () => <HighlightsSection />,
  photonics: () => <PhotonicsSection />,
  product: () => <ProductSection />,
  agentic: () => <AgenticSection />,
  tools: () => <ProjectsSection />,
  open: () => <OpenSourceSection />,
  research: () => <ResearchSection />,
  ethics: () => <EthicsSection />,
  experience: () => <ExperienceSection />,
  publications: () => <PublicationsSection />,
  teaching: () => <TeachingSection />,
  education: () => <EducationSection />,
  skills: () => <SkillsSection />,
  engagements: () => <EngagementsSection />,
  testimonials: () => <TestimonialsSection />,
};

/** Before hydration: the backdrop and the name only, in no particular language. */
function Splash() {
  const { cvData, noscriptText } = useContent();
  const pdf = cvData.personal.cvPdfs?.[0];
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface-2 px-4 text-ink">
      <p className="text-3xl font-bold sm:text-4xl">
        <Name />
      </p>
      <div className="mt-6 h-0.5 w-24 animate-pulse rounded bg-gold" aria-hidden />
      <noscript>
        <p className="mt-8 max-w-md text-center text-ink-soft">
          {noscriptText.message.fr}
          {pdf && (
            <>
              {' '}
              {noscriptText.pdf.fr}{' '}
              <a className="text-gold underline" href={pdf.files.fr}>
                {pdf.label.fr}
              </a>
            </>
          )}
        </p>
      </noscript>
    </div>
  );
}

function Content() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [folded, setFolded] = useState(storedFold);

  const navigable: SectionId[] = SECTION_ORDER.filter((id) => id !== 'highlights');

  return (
    // Folded column (wide layout): the slim bar sits on top, so sections keep a top margin under it.
    <div
      className={`min-h-screen bg-surface ${folded ? 'lg:[&_section]:scroll-mt-14' : 'lg:flex'}`}
    >
      <Sidebar
        sections={navigable}
        open={menuOpen}
        onOpenChange={setMenuOpen}
        folded={folded}
        onFoldedChange={setFolded}
      />
      {/* Inert while the drawer is open (narrow screens), as behind a dialog. */}
      <div inert={menuOpen} className="flex min-h-screen min-w-0 flex-1 flex-col">
        <Header />
        <main className="flex-1 [&>section:nth-of-type(even)]:bg-surface-2">
          {SECTION_ORDER.map((id) => (
            <Fragment key={id}>{SECTIONS[id]()}</Fragment>
          ))}
        </main>
        <Footer />
      </div>
    </div>
  );
}

function Body() {
  // Language, theme and the folded column are read from the browser: the splash until hydration.
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- marks hydration, once
  useEffect(() => setMounted(true), []);
  return mounted ? <Content /> : <Splash />;
}

export function Site({ content }: { content: SiteContent }) {
  return (
    <MotionConfig reducedMotion="user">
      <ContentProvider value={content}>
        <LanguageProvider available={content.languages}>
          <Body />
        </LanguageProvider>
      </ContentProvider>
    </MotionConfig>
  );
}
