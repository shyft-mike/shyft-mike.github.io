import { useCallback, useEffect, useRef, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { navigation, type SectionId } from './navigation';
import { AboutSection } from './sections/AboutSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { HeroSection } from './sections/HeroSection';
import { LabSection } from './sections/LabSection';
import { SkillsSection } from './sections/SkillsSection';
import { WorkSection } from './sections/WorkSection';

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileToggle = useRef<HTMLButtonElement>(null);

  const closeNavigation = useCallback(() => {
    setMobileOpen(false);
    mobileToggle.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        closeNavigation();
      }
    }

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [mobileOpen, closeNavigation]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const section = navigation.find(({ id }) => id === entry.target.id);
            if (section) setActiveSection(section.id);
          }
        }
      },
      { rootMargin: '-15% 0px -65% 0px' },
    );

    for (const { id } of navigation) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  function navigate(id: SectionId) {
    setActiveSection(id);
    if (mobileOpen) closeNavigation();
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    history.replaceState(null, '', `#${id}`);
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Sidebar
        activeSection={activeSection}
        mobileOpen={mobileOpen}
        onNavigate={navigate}
      />
      {mobileOpen && (
        <button
          className="overlay"
          aria-label="Close navigation"
          tabIndex={-1}
          onClick={closeNavigation}
        />
      )}
      <div className="body-area">
        <TopBar
          mobileOpen={mobileOpen}
          toggleRef={mobileToggle}
          onToggleNavigation={
            mobileOpen ? closeNavigation : () => setMobileOpen(true)
          }
        />
        <main id="main">
          <HeroSection onExplore={() => navigate('work')} />
          <WorkSection />
          <ExperienceSection />
          <SkillsSection />
          <LabSection />
          <AboutSection />
        </main>
        <footer>
          <span>© 2026 Michael Ferguson</span>
          <span>
            Built with{' '}
            <a
              href="https://www.materia-ui.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Materia UI
            </a>{' '}
            &amp; React.
          </span>
          <a
            href="#home"
            onClick={(event) => {
              event.preventDefault();
              navigate('home');
            }}
          >
            Back to top
          </a>
        </footer>
      </div>
    </>
  );
}
