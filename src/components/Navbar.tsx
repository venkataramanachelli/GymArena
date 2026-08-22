import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Zap, ChevronRight, Phone, MapPin, Sparkles } from 'lucide-react';
import { GymConfig } from '../types';

interface NavbarProps {
  config: GymConfig;
  onOpenBooking: () => void;
  onOpenConfig: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ config, onOpenBooking, onOpenConfig }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'The Doctrine', href: '#about' },
    { label: 'Programs', href: '#services' },
    { label: 'Why NPNG', href: '#why-us' },
    { label: 'Memberships', href: '#pricing' },
    { label: 'Calculator', href: '#fitness-calculator' },
    { label: 'Transformations', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Location', href: '#contact' },
  ];

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#07080a]/95 backdrop-blur-2xl border-b border-zinc-800/80 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
            : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent py-4'
        }`}
      >
        {/* Top Micro-Bar for Status */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-2 flex items-center justify-between text-[10px] font-mono text-zinc-400 border-b border-white/5 pb-1.5 hidden md:flex">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-lime-400"></span>
            </span>
            <span className="text-zinc-300 font-semibold uppercase tracking-wider">
              FACILITY STATUS: 24/7 UNRESTRICTED ACCESS ACTIVE
            </span>
          </div>
          <div className="flex items-center gap-4 text-zinc-400">
            <span className="flex items-center gap-1 text-zinc-300">
              <MapPin className="w-3 h-3 text-lime-400" /> {config.address}
            </span>
            <span className="text-zinc-600">|</span>
            <span className="flex items-center gap-1 text-lime-400 font-bold">
              <Phone className="w-3 h-3 text-lime-400" /> {config.phone}
            </span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            id="brand-logo"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-lime-400/40 flex items-center justify-center group-hover:border-lime-400 transition-all shadow-[0_0_20px_rgba(163,230,53,0.25)]">
              <Zap className="w-5 h-5 text-lime-400 fill-lime-400 group-hover:scale-110 transition-transform" />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-lg sm:text-xl tracking-tight text-white font-display uppercase group-hover:text-lime-300 transition-colors flex items-center gap-1.5">
                <span>{config.gymName}</span>
                <span className="text-[10px] font-mono font-bold bg-lime-400 text-black px-1.5 py-0.5 rounded tracking-tighter hidden sm:inline-block">CLUB</span>
              </span>
              <span className="text-[9px] text-zinc-400 tracking-[0.25em] font-mono uppercase font-bold">
                {config.city} • NO LIMITS
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 bg-zinc-900/60 p-1 rounded-xl border border-zinc-800/80 backdrop-blur-md">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-1 text-xs font-semibold text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-lg transition-all duration-150 uppercase tracking-wider"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA & Actions */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Quick customization helper */}
            <button
              onClick={onOpenConfig}
              title="Edit Gym Brand Info (Name, City, Pricing)"
              className="p-2.5 rounded-xl text-zinc-400 hover:text-lime-400 hover:bg-zinc-850 border border-zinc-800 transition-colors"
              id="nav-config-trigger"
            >
              <Sparkles className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenBooking}
              id="nav-primary-cta"
              className="relative group overflow-hidden rounded-xl bg-lime-400 px-5 py-2.5 text-xs font-black tracking-wider text-black uppercase transition-all duration-200 hover:bg-lime-300 shadow-[0_0_20px_rgba(163,230,53,0.35)] hover:shadow-[0_0_30px_rgba(163,230,53,0.6)] active:scale-95 animate-shimmer"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                CLAIM FREE PASS
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 sm:hidden">
            <button
              onClick={onOpenBooking}
              className="text-[11px] font-black bg-lime-400 text-black px-3 py-1.5 rounded-lg uppercase shadow-md shadow-lime-400/20"
            >
              FREE PASS
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle"
              aria-label="Toggle Navigation Menu"
              className="p-2 rounded-xl text-zinc-300 hover:text-white bg-zinc-900 border border-zinc-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Animated Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            id="mobile-nav-drawer"
            className="fixed inset-x-0 top-[60px] z-30 bg-[#0c0e12]/98 backdrop-blur-2xl border-b border-zinc-800/90 shadow-2xl p-6 sm:hidden"
          >
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2 text-base font-semibold text-zinc-200 hover:text-lime-400 border-b border-zinc-800/50"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-zinc-600" />
                </a>
              ))}

              <div className="pt-4 space-y-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full bg-lime-400 text-black py-3 rounded-xl font-bold tracking-wider uppercase text-center text-sm shadow-lg shadow-lime-400/20"
                >
                  START YOUR JOURNEY
                </button>

                <div className="flex items-center justify-between text-xs text-zinc-400 pt-2 font-mono">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-lime-400" /> {config.city}, {config.state}
                  </span>
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-lime-400" /> {config.phone}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
