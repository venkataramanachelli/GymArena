import React, { useState, useEffect } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { MotivationBanner } from './components/MotivationBanner';
import { PricingSection } from './components/PricingSection';
import { CalculatorWidget } from './components/CalculatorWidget';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { VipPassModal } from './components/VipPassModal';
import { ConfigModal } from './components/ConfigModal';
import { PolicyModal } from './components/PolicyModal';
import { DEFAULT_GYM_CONFIG } from './data/gymData';
import { GymConfig } from './types';
import { Sparkles, Ticket } from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [config, setConfig] = useState<GymConfig>(() => {
    const saved = localStorage.getItem('fitness_track_config');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.gymName === 'Apex Athletic Club' || parsed.gymName === 'NO PAIN NO GAIN') {
          return DEFAULT_GYM_CONFIG;
        }
        return { ...DEFAULT_GYM_CONFIG, ...parsed };
      } catch {
        return DEFAULT_GYM_CONFIG;
      }
    }
    return DEFAULT_GYM_CONFIG;
  });

  const [isVipModalOpen, setIsVipModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<string | undefined>(undefined);
  const [selectedGoal, setSelectedGoal] = useState<string | undefined>(undefined);

  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [policyModal, setPolicyModal] = useState<{ isOpen: boolean; tab: 'privacy' | 'terms' }>({
    isOpen: false,
    tab: 'privacy',
  });

  const handleSaveConfig = (newConfig: GymConfig) => {
    setConfig(newConfig);
    localStorage.setItem('fitness_track_config', JSON.stringify(newConfig));
  };

  const handleOpenBooking = (goal?: string) => {
    setSelectedGoal(goal);
    setSelectedTier(undefined);
    setIsVipModalOpen(true);
  };

  const handleSelectTier = (tierName: string) => {
    setSelectedTier(tierName);
    setSelectedGoal(undefined);
    setIsVipModalOpen(true);
  };

  const handleExploreProgram = (programName: string) => {
    const servicesEl = document.getElementById('services');
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#090a0d] text-zinc-100 font-sans selection:bg-lime-400 selection:text-black">
      {/* Animated Loading Screen */}
      {isLoading && (
        <LoadingScreen
          gymName={config.gymName}
          onFinish={() => setIsLoading(false)}
        />
      )}

      {/* Primary Sticky Header */}
      <Navbar
        config={config}
        onOpenBooking={() => handleOpenBooking()}
        onOpenConfig={() => setIsConfigOpen(true)}
      />

      {/* Main Content Landmarks */}
      <main id="main-content">
        {/* 1. Cinematic Hero */}
        <Hero
          config={config}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* 2. Trust Strip & Pillars */}
        <TrustStrip />

        {/* 3. The Standard / About */}
        <AboutSection
          config={config}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* 4. Services Section */}
        <ServicesSection
          onOpenBookingWithService={(serviceName) => handleOpenBooking(serviceName)}
        />

        {/* 5. Why Choose Us */}
        <WhyChooseUs
          config={config}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* 6. Motivation & Transformation Banner */}
        <MotivationBanner
          config={config}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* 7. Memberships & Pricing */}
        <PricingSection
          config={config}
          onSelectTier={handleSelectTier}
        />

        {/* 8. Interactive Goal & Calorie Calculator */}
        <CalculatorWidget
          config={config}
          onExploreProgram={handleExploreProgram}
        />

        {/* 9. Member Stories & Testimonials */}
        <TestimonialsSection config={config} />

        {/* 10. FAQ Section */}
        <FaqSection />

        {/* 11. Contact & Location Information */}
        <ContactSection config={config} />

        {/* 12. Final CTA Banner */}
        <FinalCta
          config={config}
          onOpenBooking={() => handleOpenBooking()}
        />
      </main>

      {/* Site Footer */}
      <Footer
        config={config}
        onOpenPrivacy={() => setPolicyModal({ isOpen: true, tab: 'privacy' })}
        onOpenTerms={() => setPolicyModal({ isOpen: true, tab: 'terms' })}
      />

      {/* Floating Action Button for Instant Free VIP Pass */}
      <div className="fixed bottom-6 right-6 z-30">
        <button
          onClick={() => handleOpenBooking()}
          id="floating-vip-trigger"
          className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-lime-400 hover:bg-lime-300 text-black font-extrabold text-xs tracking-wider uppercase shadow-[0_0_30px_rgba(163,230,53,0.4)] transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <Ticket className="w-4 h-4 fill-black" />
          <span className="hidden sm:inline">GET FREE 1-DAY PASS</span>
          <span className="sm:hidden">FREE PASS</span>
        </button>
      </div>

      {/* Modals */}
      <VipPassModal
        isOpen={isVipModalOpen}
        onClose={() => setIsVipModalOpen(false)}
        config={config}
        prefilledGoal={selectedGoal}
        prefilledTier={selectedTier}
      />

      <ConfigModal
        isOpen={isConfigOpen}
        onClose={() => setIsConfigOpen(false)}
        config={config}
        onSave={handleSaveConfig}
      />

      <PolicyModal
        isOpen={policyModal.isOpen}
        initialTab={policyModal.tab}
        onClose={() => setPolicyModal({ isOpen: false, tab: 'privacy' })}
        config={config}
      />
    </div>
  );
}
