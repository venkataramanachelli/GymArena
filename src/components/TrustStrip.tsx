import React from 'react';
import { motion } from 'motion/react';
import { Award, Dumbbell, Target, Users, Zap, ShieldAlert, Sparkles, Flame } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  const highlights = [
    { num: '01', title: 'Relentless Coaching', desc: 'CSCS & Master Strength Specialists', icon: Award },
    { num: '02', title: 'World-Class Iron', desc: 'Eleiko, Arsenal & Prime Systems', icon: Dumbbell },
    { num: '03', title: 'Zero Compromise Tracking', desc: 'InBody 570 & Metric Periodization', icon: Target },
    { num: '04', title: 'Unbreakable Community', desc: 'Ego-Free High Performance Tribe', icon: Users },
  ];

  const marqueePhrases = [
    'NO PAIN NO GAIN',
    'RELENTLESS EFFORT',
    'ZERO EXCUSES',
    '24/7 BIOMETRIC ACCESS',
    'ELEIKO PLATFORMS',
    'COLD PLUNGE & SAUNA',
    'FORGE YOUR PHYSIQUE',
    'AUSTIN, TEXAS',
  ];

  return (
    <section
      id="trust-strip"
      aria-label="Brand Pillars"
      className="relative z-20 py-8 bg-[#090b0e] border-y border-zinc-800/80 overflow-hidden"
    >
      {/* Infinite Marquee Ticker */}
      <div className="border-b border-zinc-800/60 pb-6 mb-8 overflow-hidden whitespace-nowrap relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#090b0e] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#090b0e] to-transparent z-10 pointer-events-none" />
        
        <div className="animate-marquee flex items-center gap-8">
          {[...marqueePhrases, ...marqueePhrases].map((phrase, idx) => (
            <div key={idx} className="flex items-center gap-6 shrink-0">
              <span className="text-sm sm:text-base font-black font-impact tracking-widest text-zinc-300 uppercase">
                {phrase}
              </span>
              <Flame className="w-4 h-4 text-lime-400 fill-lime-400 shrink-0" />
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 4 Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                id={`trust-highlight-${item.num}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-lime-400/40 transition-all duration-300 group hover:bg-zinc-900 shadow-md"
              >
                <div className="w-12 h-12 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center shrink-0 group-hover:border-lime-400/80 group-hover:scale-105 transition-all">
                  <Icon className="w-6 h-6 text-lime-400" />
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold text-lime-400 bg-lime-400/10 px-1.5 py-0.5 rounded">
                      {item.num}
                    </span>
                    <span className="text-sm font-extrabold text-white group-hover:text-lime-300 transition-colors uppercase font-display">
                      {item.title}
                    </span>
                  </div>
                  <span className="text-xs text-zinc-400 font-medium mt-0.5">
                    {item.desc}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
