import React, { useState, useEffect } from 'react';
import { HeaderNav } from './components/HeaderNav';
import { HeroAvatar } from './components/HeroAvatar';
import { MetricsBar } from './components/MetricsBar';
import { MovingProjects } from './components/MovingProjects';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { PackagesSection } from './components/PackagesSection';
import { ExperienceAbout } from './components/ExperienceAbout';
import { ReviewsFAQ } from './components/ReviewsFAQ';
import { DeanFooter } from './components/DeanFooter';
import { OrderChatModal } from './components/OrderChatModal';
import { ProjectDetailView } from './components/ProjectDetailView';
import { FullAdminDashboard } from './components/FullAdminDashboard';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { CountryConfirmModal } from './components/CountryConfirmModal';
import { CountryProvider, useCountry } from './context/CountryContext';
import { MessageSquare } from 'lucide-react';
import { buildWhatsAppUrl } from './data/pricingData';
import { MOVING_PROJECTS, PACKAGES_DATA, PackageItem, ProjectItem } from './data/portfolioData';
import {
  getLiveProjects,
  getLivePackages,
  trackAnalyticsEvent,
  getLiveSiteSettings,
  SiteSettings,
  DEFAULT_SITE_SETTINGS
} from './lib/supabase';

function AppContent() {
  const { country } = useCountry();
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(null);
  const [customSubject, setCustomSubject] = useState<string | undefined>(undefined);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  // URL-driven Admin route: checks /admin, /admin-panel, #admin
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() => {
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    return path.includes('admin') || hash.includes('admin');
  });

  // Dynamic Site Settings (Poori website control)
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);

  // Dynamic Projects and Packages managed in state & synced with Supabase / localStorage
  const [projectsList, setProjectsList] = useState<ProjectItem[]>(() => {
    const saved = localStorage.getItem('talha_custom_projects');
    return saved ? JSON.parse(saved) : MOVING_PROJECTS;
  });

  const [packagesList, setPackagesList] = useState<PackageItem[]>(() => {
    const saved = localStorage.getItem('talha_custom_packages');
    return saved ? JSON.parse(saved) : PACKAGES_DATA;
  });

  // State for active project detail view (matching https://aboutdean.framer.website/projects/shipit)
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  // Track page views and listen to URL popstate for /admin route
  useEffect(() => {
    trackAnalyticsEvent('page_view');

    const handleLocationChange = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      setIsAdminRoute(path.includes('admin') || hash.includes('admin'));
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);

    // Sync with live Supabase database on mount
    getLiveProjects().then((items) => {
      if (items && items.length > 0) {
        setProjectsList(items);
      }
    });

    getLivePackages().then((pkgs) => {
      if (pkgs && pkgs.length > 0) {
        setPackagesList(pkgs);
      }
    });

    getLiveSiteSettings().then((st) => {
      if (st) setSiteSettings(st);
    });

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const navigateToAdmin = () => {
    window.history.pushState(null, '', '/admin');
    setIsAdminRoute(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToSite = () => {
    window.history.pushState(null, '', '/');
    setIsAdminRoute(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenChat = (subject?: string) => {
    setSelectedPackage(null);
    setCustomSubject(subject);
    setIsChatModalOpen(true);
  };

  const handleSelectPackage = (pkg: PackageItem) => {
    setSelectedPackage(pkg);
    setCustomSubject(undefined);
    setIsChatModalOpen(true);
  };

  const handleScrollTo = (sectionId: string) => {
    if (activeProject) {
      setActiveProject(null);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectProject = (project: ProjectItem) => {
    trackAnalyticsEvent('project_click', project.title);
    setActiveProject(project);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // If user navigates to /admin, render Full Admin Dashboard
  if (isAdminRoute) {
    return (
      <FullAdminDashboard
        onBackToSite={navigateToSite}
        onProjectsUpdated={(updated) => setProjectsList(updated)}
        onPackagesUpdated={(updated) => setPackagesList(updated)}
        onSettingsUpdated={(updated) => setSiteSettings(updated)}
      />
    );
  }

  return (
    <div className="relative min-h-screen bg-white text-black font-inter selection:bg-[#00bdf1] selection:text-black overflow-x-hidden">
      {/* Background Subtle Grid Texture */}
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none opacity-40 z-0" />

      {/* Main Content Flow */}
      <div className="relative z-10">
        {/* iPhone Style Floating Frosted Glass Navigation Header */}
        <HeaderNav
          onSelectSection={handleScrollTo}
          onOpenChat={() => handleOpenChat("General Inquiry")}
          onOpenAdmin={navigateToAdmin}
        />

        {/* If a project is selected, render the dedicated Project Case Study View matching aboutdean/projects/shipit */}
        {activeProject ? (
          <ProjectDetailView
            project={activeProject}
            onBack={() => {
              setActiveProject(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectProject={handleSelectProject}
            onOpenOrder={(subj) => handleOpenChat(subj)}
          />
        ) : (
          <>
            {/* Hero Section with animated Avatar and 3-second switching headline */}
            <div className="pt-4 sm:pt-10 pb-4 sm:pb-6 px-3 sm:px-4">
              <HeroAvatar
                onExploreClick={() => handleScrollTo('projects')}
                onContactClick={() => handleScrollTo('packages')}
              />
            </div>

            {/* Key Statistics Bar */}
            <MetricsBar />

            {/* Moving Projects Showcase with ONLY Headline on cards */}
            <MovingProjects
              projects={projectsList}
              onSelectProject={handleSelectProject}
              onViewAll={() => handleSelectProject(projectsList[2] || projectsList[0])}
            />

            {/* Before & After Design Proof – Interactive drag slider (Option 1) */}
            <BeforeAfterSlider />

            {/* Services Showcase matching Screenshot 2 with Floating 3D Blue Laptop & Ticker */}
            <ServicesSection
              onOpenOrder={(serviceTitle) => handleOpenChat(serviceTitle || "Service Inquiry")}
              onOpenVideoModal={() => setIsVideoModalOpen(true)}
            />

            {/* Process Section */}
            <ProcessSection />

            {/* Pricing Packages */}
            <PackagesSection
              onSelectPackage={handleSelectPackage}
            />

            {/* About Talha Zain & Software Stack */}
            <ExperienceAbout />

            {/* Client Reviews & FAQs */}
            <ReviewsFAQ />
          </>
        )}

        {/* Footer with Admin Trigger */}
        <DeanFooter
          onOpenChat={() => handleOpenChat("Footer WhatsApp Order")}
          onOpenAdmin={navigateToAdmin}
        />

        {/* Order / WhatsApp Chat Modal */}
        <OrderChatModal
          isOpen={isChatModalOpen}
          onClose={() => setIsChatModalOpen(false)}
          selectedPackage={selectedPackage}
          customSubject={customSubject}
        />

        {/* Hypermotion Video Preview Modal (Option 1) */}
        <VideoPlayerModal
          isOpen={isVideoModalOpen}
          onClose={() => setIsVideoModalOpen(false)}
          onOrderWhatsApp={(subject) => {
            setIsVideoModalOpen(false);
            handleOpenChat(subject);
          }}
        />

        {/* Mobile Sticky WhatsApp Contact Button */}
        <a
          href={buildWhatsAppUrl(
            `Hello! I'm visiting your portfolio from ${country.flag} ${country.name} (${country.currency}) and would like to discuss a design project.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackAnalyticsEvent('whatsapp_click', `${country.code} - Mobile Sticky WhatsApp`)}
          className="md:hidden fixed bottom-4 right-4 left-4 z-40 py-3.5 px-5 rounded-full bg-black text-white font-host-grotesk font-semibold text-sm shadow-2xl border border-white/15 flex items-center justify-center gap-2.5 active:scale-[0.98] transition-transform"
        >
          <MessageSquare className="w-4 h-4 text-[#00bdf1]" />
          <span>Chat on WhatsApp</span>
          <span className="text-xs text-white/70 font-normal">&middot; +92 340 4725633</span>
        </a>

        {/* First-Visit Country Detection & Confirmation Popup */}
        <CountryConfirmModal />
      </div>
    </div>
  );
}

export function App() {
  return (
    <CountryProvider>
      <AppContent />
    </CountryProvider>
  );
}

export default App;
