import { useState, useEffect, type ComponentType, type ReactNode } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from './components/ui/sonner';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { JourneySection } from './components/JourneySection';
import { ProjectsSection } from './components/ProjectsSection';
import { CommunitySection } from './components/CommunitySection';
import { ContentSection } from './components/ContentSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { sectionRoutes, SITE_URL } from './sections';
import { usePageMeta, HOME_TITLE, HOME_DESCRIPTION } from './usePageMeta';

/** Section components keyed by the id used in sections.ts. */
const sectionComponents: Record<string, ComponentType> = {
  journey: JourneySection,
  projects: ProjectsSection,
  community: CommunitySection,
  content: ContentSection,
  skills: SkillsSection,
  contact: ContactSection,
};

/** A route change should land at the top of the new page, not keep the old offset. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function HomePage({ darkMode }: { darkMode: boolean }) {
  usePageMeta({
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    canonical: `${SITE_URL}/`,
  });

  return (
    <>
      <HeroSection darkMode={darkMode} />
      <JourneySection />
      <ProjectsSection />
      <CommunitySection />
      <ContentSection />
      <SkillsSection />
      <ContactSection />
    </>
  );
}

function SectionPage({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  usePageMeta({ title, description });
  // Offset for the fixed navigation bar so the section heading is not tucked under it.
  return <div className="pt-[73px]">{children}</div>;
}

function AppRoutes({ darkMode }: { darkMode: boolean }) {
  return (
    <Routes>
      <Route path="/" element={<HomePage darkMode={darkMode} />} />
      {sectionRoutes.map((route) => {
        const Section = sectionComponents[route.id];
        return (
          <Route
            key={route.path}
            path={route.path}
            element={
              <SectionPage title={route.title} description={route.description}>
                <Section />
              </SectionPage>
            }
          />
        );
      })}
      {/* Unknown URL: send people to the top of the site rather than a dead end. */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Check for saved dark mode preference
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode === 'true') {
      setDarkMode(true);
    }
  }, []);

  useEffect(() => {
    // Update document class and save preference
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className={`min-h-screen ${darkMode ? 'bg-black' : 'bg-[#F9FAFB]'}`}>
        <Navigation darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <AppRoutes darkMode={darkMode} />
        <Footer isDarkMode={darkMode} />
        <BackToTop />
        <Toaster position="top-center" />
      </div>
    </BrowserRouter>
  );
}
