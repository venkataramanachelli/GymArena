import React from 'react';
import { motion } from 'motion/react';
import { Dumbbell, UserCheck, BarChart3, Users2, CheckCircle2, ShieldCheck, Flame } from 'lucide-react';
import { GymConfig } from '../types';
import { WHY_CHOOSE_US_POINTS } from '../data/gymData';

interface WhyChooseUsProps {
  config: GymConfig;
  onOpenBooking: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ config, onOpenBooking }) => {
  const icons = [Dumbbell, UserCheck, BarChart3, Users2];

  return (
    <section
      id="why-us"
      aria-label={`Why Choose ${config.gymName}`}
      className="relative py-24 sm:py-32 bg-[#090a0d] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-[11px] font-mono font-bold tracking-[0.2em] text-lime-400 uppercase mb-4">
            WHY {config.gymName}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase font-display leading-[1.05] tracking-tight">
            YOUR GOALS DESERVE A BETTER STANDARD.
          </h2>
        </div>

        {/* Striking Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: 4 Feature Points */}
          <div className="lg:col-span-7 space-y-6">
            {WHY_CHOOSE_US_POINTS.map((point, idx) => {
              const Icon = icons[idx] || Dumbbell;
              return (
                <motion.div
                  key={point.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  id={`why-point-${point.id}`}
                  className="p-6 sm:p-7 rounded-3xl bg-zinc-900/40 border border-zinc-800/80 hover:border-lime-400/40 transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-700/80 flex items-center justify-center shrink-0 group-hover:border-lime-400 group-hover:bg-lime-400/10 transition-colors">
                      <Icon className="w-6 h-6 text-lime-400" />
                    </div>

                    <div className="flex-1">
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white uppercase font-display mb-2 group-hover:text-lime-300 transition-colors">
                        {point.title}
                      </h3>
                      <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-4">
                        {point.description}
                      </p>

                      {/* Micro Specs */}
                      <div className="flex flex-wrap gap-2 pt-1">
                        {point.specs.map((spec, sIdx) => (
                          <span
                            key={sIdx}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-zinc-950/70 border border-zinc-800 text-xs text-zinc-300 font-mono"
                          >
                            <CheckCircle2 className="w-3 h-3 text-lime-400" /> {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: High Performance Visual & Badge */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-zinc-800/80 shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1000&auto=format&fit=crop"
                alt={`Premium gym atmosphere and community at ${config.gymName} in ${config.city}`}
                loading="lazy"
                className="w-full h-[520px] object-cover object-center brightness-90 contrast-110 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              {/* Floating Floating Stat Box */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl glass-panel border border-zinc-700/80 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-lime-400 text-black flex items-center justify-center font-bold">
                    <Flame className="w-5 h-5 fill-black" />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-white uppercase font-display">100% Focused Culture</h4>
                    <p className="text-xs text-zinc-400">Zero wait times on prime lifting racks</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-3 border-t border-zinc-700/50 text-xs font-mono">
                  <div>
                    <span className="text-zinc-500 block">FLOOR SPACE</span>
                    <span className="text-white font-bold">14,000 SQ FT</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">TRAINER RATIO</span>
                    <span className="text-lime-400 font-bold">1 : 8 CAP</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
