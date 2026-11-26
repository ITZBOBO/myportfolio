import { useState, useEffect } from 'react';
import NavBar from '@/components/NavBar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import GallerySection from '@/components/GallerySection';
import ExperienceSection from '@/components/ExperienceSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import { VisitorDashboardModal } from '@/components/VisitorDashboardModal';
import BoboPetAI from '@/components/BoboPetAI';
import { initVisitorTracking } from '@/lib/visitorTracker';

const Index = () => {
  const [analyticsOpen, setAnalyticsOpen] = useState(false);

  useEffect(() => {
    void initVisitorTracking();

    // Support direct ?analytics=1 URL param
    const params = new URLSearchParams(window.location.search);
    if (params.get('analytics') === '1') {
      setAnalyticsOpen(true);
    }

    // Support Ctrl+Shift+A shortcut to open Visitor Telemetry Dashboard
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setAnalyticsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-clip">
      <NavBar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <GallerySection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
      <BoboPetAI />
      <VisitorDashboardModal
        open={analyticsOpen}
        onOpenChange={setAnalyticsOpen}
      />
    </div>
  );
};

export default Index;
