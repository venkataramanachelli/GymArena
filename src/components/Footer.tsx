import React, { useState } from 'react';
import { Zap, Instagram, Facebook, Youtube, ShieldCheck, FileText, ArrowUp } from 'lucide-react';
import { GymConfig } from '../types';

interface FooterProps {
  config: GymConfig;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export const Footer: React.FC<FooterProps> = ({ config, onOpenPrivacy, onOpenTerms }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="main-footer"
      aria-label="Site Footer"
      className="bg-[#050608] text-zinc-400 text-sm border-t border-zinc-900 pt-16 pb-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-14 border-b border-zinc-900">
          {/* Brand Info (Span 2 Cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                <Zap className="w-4 h-4 text-lime-400 fill-lime-400" />
              </div>
              <span className="font-extrabold text-lg text-white font-display uppercase tracking-wider">
                {config.gymName}
              </span>
            </div>

            <p className="text-xs font-mono font-bold tracking-[0.25em] text-lime-400 uppercase">
              {config.tagline}
            </p>

            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              A premium fitness destination in {config.city}, {config.state} built for people who are ready to train with purpose and become stronger every day.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-lime-400 hover:border-lime-400/40 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-lime-400 hover:border-lime-400/40 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-lime-400 hover:border-lime-400/40 transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-white">
              COMPANY
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#hero" className="hover:text-white transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">About & Standard</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">Services</a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white transition-colors">Pricing & Plans</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          {/* Training Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-white">
              TRAINING
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#services" className="hover:text-white transition-colors">Personal Training</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">Strength Training</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">Muscle Building</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">Weight Loss & Shred</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">Functional Fitness</a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-white">
              CONTACT
            </h4>
            <div className="space-y-2 text-xs text-zinc-400">
              <p className="text-zinc-300 font-medium">{config.address}</p>
              <p>
                <a href={`tel:${config.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-lime-400 transition-colors">
                  {config.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${config.email}`} className="hover:text-lime-400 transition-colors">
                  {config.email}
                </a>
              </p>
              <p className="text-[11px] font-mono text-zinc-500 pt-1">
                Mon-Sat: {config.openingHoursWeekdays} <br />
                Sun: {config.openingHoursSunday}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-zinc-500 font-mono">
            © 2026 {config.gymName}. All Rights Reserved.
          </p>

          <div className="flex items-center gap-6 text-zinc-400">
            <button
              onClick={onOpenPrivacy}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={onOpenTerms}
              className="hover:text-white transition-colors"
            >
              Terms & Conditions
            </button>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 transition-colors"
              title="Back to Top"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
