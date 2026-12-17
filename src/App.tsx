import { useState } from 'react';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactAndFooter } from './components/ContactAndFooter';
import { FounderAndFaqSection } from './components/FounderAndFaqSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesAndProcessSection } from './components/ServicesAndProcessSection';
import { WebsiteDeveloperSection } from './components/WebsiteDeveloperSection';
import type { CaseStudy } from './data/portfolioData';

export default function App() {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [modalInitialTab, setModalInitialTab] = useState<
    'overview' | 'simulator'
  >('overview');

  const handleOpenStudy = (
    study: CaseStudy,
    initialTab: 'overview' | 'simulator' = 'overview'
  ) => {
    setSelectedStudy(study);
    setModalInitialTab(initialTab);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0D100F] text-[#F4F2EC]">
      <Navbar />
      <main>
        <HeroSection />
        <CaseStudiesSection onSelectStudy={handleOpenStudy} />
        <WebsiteDeveloperSection onSelectProject={handleOpenStudy} />
        <ServicesAndProcessSection />
        <ReviewsSection />
        <FounderAndFaqSection />
        <ContactAndFooter />
      </main>
      <CaseStudyModal
        study={selectedStudy}
        initialTab={modalInitialTab}
        onClose={() => setSelectedStudy(null)}
      />
    </div>
  );
}
