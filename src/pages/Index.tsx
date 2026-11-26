import { useState, useEffect, lazy, Suspense } from 'react';
import NavBar from '@/components/NavBar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import ExperienceSection from '@/components/ExperienceSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import BoboPetAI from '@/components/BoboPetAI';
import { initVisitorTracking } from '@/lib/visitorTracker';

// Code-split heavy below-the-fold & modal modules for fast initial load
const GallerySection = lazy(() => import('@/components/GallerySection'));
const VisitorDashboardModal = lazy(() =>
  import('@/components/VisitorDashboardModal').then((m) => ({
    default: m.VisitorDashboardModal,
  }))
);
const CommandPalette = lazy(() =>
  import('@/components/CommandPalette').then((m) => ({
    default: m.CommandPalette,
  }))
);

const Index = () => {
  const [analyticsOpen, setAnalyticsOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    void initVisitorTracking();

    const params = new URLSearchParams(window.location.search);
    if (params.get('analytics') === '1') {
      setAnalyticsOpen(true);
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setAnalyticsOpen((prev) => !prev);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-clip">
      <NavBar onOpenCommand={() => setCommandOpen(true)} />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <Suspense
          fallback={
            <section id="gallery" className="py-20 lg:py-24">
              <div className="container mx-auto h-64 rounded-2xl bg-white/[0.02] border border-white/[0.06] animate-pulse" />
            </section>
          }
        >
          <GallerySection />
        </Suspense>
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
      <BoboPetAI />

      {analyticsOpen && (
        <Suspense fallback={null}>
          <VisitorDashboardModal
            open={analyticsOpen}
            onOpenChange={setAnalyticsOpen}
          />
        </Suspense>
      )}

      {commandOpen && (
        <Suspense fallback={null}>
          <CommandPalette
            open={commandOpen}
            onOpenChange={setCommandOpen}
            onOpenAnalytics={() => setAnalyticsOpen(true)}
            onOpenBoboAI={() => window.dispatchEvent(new Event('open-bobo-ai'))}
          />
        </Suspense>
      )}
    </div>
  );
};

export default Index;
