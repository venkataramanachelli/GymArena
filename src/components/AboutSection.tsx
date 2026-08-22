import React from 'react';
import { motion } from 'motion/react';
import { Target, Zap, Shield, ArrowRight, CheckCircle2 } from 'lucide-react';
import { GymConfig } from '../types';
import { PHILOSOPHY_CARDS } from '../data/gymData';

interface AboutSectionProps {
  config: GymConfig;
  onOpenBooking: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ config, onOpenBooking }) => {
  const icons = [Target, Zap, Shield];

  return (
    <section
      id="about"
      aria-label="About The Standard"
      className="relative py-24 sm:py-32 bg-[#090a0d] overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-lime-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-[11px] font-mono font-bold tracking-[0.2em] text-lime-400 uppercase mb-4">
            ⚡ THE NO PAIN NO GAIN DOCTRINE
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase font-display leading-[1.05] tracking-tight mb-6">
            WHERE SWEAT FORGES SUPREMACY.
          </h2>
          <div className="space-y-4 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            <p>
              <strong className="text-white font-bold">{config.gymName}</strong> was forged for those who refuse mediocrity. We combine heavy competition-grade iron, biomechanically superior machinery, elite CSCS coaches, and an electric atmosphere designed for maximum physical transformation.
            </p>
            <p className="text-zinc-400 text-sm sm:text-base">
              Pain is temporary. Quitting lasts forever. Whether you are aiming to pack on lean muscle mass, shatter personal deadlift records, shed stubborn body fat, or build athletic conditioning, we provide the ultimate training arena to claim your gains.
            </p>
          </div>
        </div>

        {/* 3 Philosophy Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {PHILOSOPHY_CARDS.map((card, idx) => {
            const Icon = icons[idx] || Target;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                id={`philosophy-card-${idx}`}
                className="group relative glass-panel p-8 rounded-3xl border border-zinc-800/80 hover:border-lime-400/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar with Number and Icon */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-xs font-mono font-bold text-zinc-500 tracking-widest uppercase">
                      PILLAR {card.id}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-700/80 flex items-center justify-center group-hover:bg-lime-400 group-hover:border-lime-400 transition-all duration-300">
                      <Icon className="w-6 h-6 text-lime-400 group-hover:text-black transition-colors" />
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-white uppercase font-display mb-4 tracking-wide group-hover:text-lime-300 transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-zinc-800/80 flex items-center justify-between text-xs">
                  <span className="font-mono text-zinc-500">{card.tag}</span>
                  <span className="font-semibold text-lime-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {card.metric}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA & Facility Badges */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 sm:p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-xl bg-lime-400/10 border border-lime-400/30 flex items-center justify-center shrink-0">
              <Zap className="w-6 h-6 text-lime-400" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white uppercase font-display">Experience The Facility In Person</h4>
              <p className="text-xs sm:text-sm text-zinc-400">Claim a complimentary 1-Day VIP Pass to train on our competition-grade floor.</p>
            </div>
          </div>

          <button
            onClick={onOpenBooking}
            id="about-cta-button"
            className="group px-6 py-3.5 bg-lime-400 hover:bg-lime-300 text-black font-extrabold text-xs sm:text-sm tracking-wider rounded-xl uppercase transition-all duration-200 flex items-center gap-2 shrink-0 shadow-lg shadow-lime-400/10 active:scale-95"
          >
            <span>DISCOVER OUR APPROACH</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};
