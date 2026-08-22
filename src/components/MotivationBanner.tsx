import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Flame } from 'lucide-react';
import { GymConfig } from '../types';

interface MotivationBannerProps {
  config: GymConfig;
  onOpenBooking: () => void;
}

export const MotivationBanner: React.FC<MotivationBannerProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="transformation-banner"
      aria-label="Transformation and Motivation"
      className="relative py-28 sm:py-36 bg-[#07080a] overflow-hidden"
    >
      {/* Background Image with Cinematic Grading */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2000&auto=format&fit=crop"
          alt="Athletes pushing their physical limits in modern gym"
          loading="lazy"
          className="w-full h-full object-cover object-center brightness-35 contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07080a] via-[#07080a]/80 to-[#07080a]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080a] via-transparent to-[#07080a]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
        <div className="max-w-3xl">
          {/* Accent Line */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-lime-400/10 border border-lime-400/30 text-lime-400 text-xs font-mono font-bold tracking-widest uppercase mb-6">
            <Flame className="w-3.5 h-3.5 fill-lime-400" /> FORGED IN DISCIPLINE
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white uppercase font-display leading-[0.92] tracking-tight mb-6"
          >
            NO PAIN. <br />
            <span className="text-lime-400 glow-lime-text">NO GAIN.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg sm:text-2xl text-zinc-300 font-medium leading-relaxed max-w-2xl mb-10 font-sans"
          >
            The pain of discipline is temporary. The regret of never trying is permanent. Walk into the iron arena and conquer your limits.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <button
              onClick={onOpenBooking}
              id="motivation-cta-btn"
              className="group px-8 py-4 bg-lime-400 hover:bg-lime-300 text-black font-black text-sm sm:text-base tracking-wider rounded-2xl uppercase transition-all duration-300 flex items-center justify-center sm:justify-start gap-2.5 shadow-[0_0_35px_rgba(163,230,53,0.4)] active:scale-95 mx-auto sm:mx-0 animate-shimmer"
            >
              <span>CLAIM YOUR 1-DAY PASS</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
