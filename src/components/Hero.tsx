import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Flame, Users, Trophy, Clock, Zap, ShieldCheck, Sparkles } from 'lucide-react';
import { GymConfig } from '../types';

interface HeroProps {
  config: GymConfig;
  onOpenBooking: () => void;
  onOpenVideoTour?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ config, onOpenBooking }) => {
  const stats = [
    { value: '5,000+', label: 'Workouts Crushed', icon: Flame, change: '+18% this month' },
    { value: '500+', label: 'Elite Athletes', icon: Users, change: 'Austin, TX' },
    { value: '12+', label: 'Master Coaches', icon: Trophy, change: 'CSCS & NASM' },
    { value: '24/7', label: 'Uncut Access', icon: Clock, change: 'Keyless biometric' },
  ];

  return (
    <section
      id="hero"
      aria-label="Hero Section"
      className="relative min-h-[95vh] lg:min-h-screen flex items-center justify-center pt-28 pb-16 lg:py-0 overflow-hidden bg-[#07080a]"
    >
      {/* Cinematic Background with Dynamic High-Contrast Dramatic Lighting */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop"
          alt={`Elite athletic training at ${config.gymName} in ${config.city}`}
          className="w-full h-full object-cover object-center brightness-[0.32] contrast-[1.3] scale-105"
        />
        {/* Layered cinematic vignettes */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080a] via-[#07080a]/75 to-[#07080a]/40" />
        <div className="absolute inset-0 bg-radial-vignette" />
        {/* Electric Lime & Ember Ambient Light Core */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-lime-400/12 blur-[150px] pointer-events-none rounded-full" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-500/10 blur-[130px] pointer-events-none rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          {/* Live Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900/90 border border-lime-400/30 backdrop-blur-xl mb-6 shadow-[0_0_20px_rgba(163,230,53,0.15)]"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-lime-400"></span>
            </span>
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] text-lime-400 uppercase font-mono">
              THE ULTIMATE IRON ARENA IN {config.city.toUpperCase()}
            </span>
          </motion.div>

          {/* Main H1 Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight text-white uppercase font-display leading-[0.9] text-balance mb-6"
          >
            NO PAIN. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 via-lime-300 to-emerald-400 glow-lime-text">
              NO GAIN.
            </span>
          </motion.h1>

          {/* Hero Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-xl md:text-2xl text-zinc-300 max-w-2xl font-medium leading-relaxed mb-4 text-balance font-sans"
          >
            Zero shortcuts. Pure discipline. <span className="text-white font-bold">{config.gymName}</span> is {config.city}'s premier training sanctuary for strength, conditioning, and unstoppable body transformations.
          </motion.p>

          {/* Athletic Tagline Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-mono text-zinc-400 mb-10"
          >
            <span className="px-2.5 py-1 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-300">
              ⚡ ELEIKO OLYMPIC PLATFORMS
            </span>
            <span className="px-2.5 py-1 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-300">
              ⚡ ARSENAL STRENGTH
            </span>
            <span className="px-2.5 py-1 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-300">
              ⚡ COLD PLUNGE & SAUNA
            </span>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-16"
          >
            <button
              onClick={onOpenBooking}
              id="hero-primary-cta"
              className="w-full sm:w-auto group relative px-8 py-4 bg-lime-400 text-black font-black text-sm sm:text-base tracking-wider rounded-2xl uppercase transition-all duration-300 hover:bg-lime-300 shadow-[0_0_30px_rgba(163,230,53,0.45)] hover:shadow-[0_0_45px_rgba(163,230,53,0.7)] active:scale-95 flex items-center justify-center gap-2.5"
            >
              <Zap className="w-5 h-5 fill-black" />
              <span>CLAIM FREE 1-DAY PASS</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="#pricing"
              id="hero-secondary-cta"
              className="w-full sm:w-auto px-8 py-4 bg-zinc-900/90 hover:bg-zinc-800 text-white font-bold text-sm sm:text-base tracking-wider rounded-2xl uppercase border border-zinc-700/80 backdrop-blur-xl transition-all duration-300 flex items-center justify-center gap-2 hover:border-lime-400/50"
            >
              VIEW MEMBERSHIP TIERS
            </a>
          </motion.div>

          {/* Hero Statistics Bar */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="w-full grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-6 border-t border-zinc-800/80"
          >
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  id={`stat-card-${idx}`}
                  className="glass-panel p-4 sm:p-5 rounded-2xl flex flex-col items-center justify-center text-center group hover:border-lime-400/50 transition-all duration-300"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <Icon className="w-4 h-4 text-lime-400 group-hover:scale-110 transition-transform" />
                    <span className="text-3xl sm:text-4xl font-extrabold text-white font-impact tracking-tight">
                      {stat.value}
                    </span>
                  </div>
                  <span className="text-xs sm:text-sm text-zinc-300 font-bold tracking-wide uppercase font-sans">
                    {stat.label}
                  </span>
                  <span className="text-[10px] font-mono text-lime-400/80 mt-0.5">
                    {stat.change}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
