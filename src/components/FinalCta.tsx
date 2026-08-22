import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Zap } from 'lucide-react';
import { GymConfig } from '../types';

interface FinalCtaProps {
  config: GymConfig;
  onOpenBooking: () => void;
}

export const FinalCta: React.FC<FinalCtaProps> = ({ config, onOpenBooking }) => {
  return (
    <section
      id="final-cta-section"
      aria-label="Call to Action"
      className="relative py-28 sm:py-36 bg-[#08090c] border-t border-zinc-800/80 overflow-hidden text-center"
    >
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-lime-500/10 blur-[150px] pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900 border border-lime-400/30 text-[11px] font-mono font-bold tracking-[0.2em] text-lime-400 uppercase mb-6 shadow-lg shadow-lime-400/10">
          <Zap className="w-3.5 h-3.5 fill-lime-400" /> SACRIFICE TODAY. CONQUER TOMORROW.
        </div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-zinc-400 uppercase font-display tracking-tight mb-2"
        >
          STOP MAKING EXCUSES.
        </motion.h2>

        {/* Large Text */}
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white uppercase font-display tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-lime-400 mb-6 leading-none"
        >
          JOIN THE ARENA.
        </motion.h3>

        {/* Supporting Text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base sm:text-xl text-zinc-300 max-w-xl mx-auto font-medium leading-relaxed mb-10 font-sans"
        >
          Your dream physique and highest athletic potential are waiting on the other side of hard work. Claim your 1-Day VIP Pass to <span className="text-white font-bold">{config.gymName}</span> now.
        </motion.p>

        {/* Big Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <button
            onClick={onOpenBooking}
            id="final-cta-btn"
            className="group px-10 py-5 bg-lime-400 hover:bg-lime-300 text-black font-black text-base sm:text-lg tracking-wider rounded-2xl uppercase transition-all duration-300 flex items-center justify-center gap-3 mx-auto shadow-[0_0_45px_rgba(163,230,53,0.5)] active:scale-95 animate-shimmer"
          >
            <span>CLAIM FREE 1-DAY PASS NOW</span>
            <ChevronRight className="w-6 h-6 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
