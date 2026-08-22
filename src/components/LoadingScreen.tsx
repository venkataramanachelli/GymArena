import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap } from 'lucide-react';

interface LoadingScreenProps {
  gymName: string;
  onFinish: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ gymName, onFinish }) => {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsLoaded(true);
            setTimeout(onFinish, 600);
          }, 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 18) + 12;
      });
    }, 90);

    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          id="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07080a] text-white px-6 select-none"
        >
          {/* Background Ambient Glow */}
          <div className="absolute w-96 h-96 bg-lime-500/10 rounded-full blur-3xl pointer-events-none -top-10 -left-10" />
          <div className="absolute w-80 h-80 bg-lime-400/5 rounded-full blur-3xl pointer-events-none -bottom-10 -right-10" />

          <div className="relative z-10 flex flex-col items-center max-w-sm w-full text-center">
            {/* Logo Emblem */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 shadow-2xl relative group"
            >
              <div className="absolute inset-0 bg-lime-400/20 rounded-2xl blur-md" />
              <Zap className="w-7 h-7 text-lime-400 relative z-10 fill-lime-400" />
            </motion.div>

            {/* Gym Name Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="text-2xl sm:text-3xl font-extrabold tracking-wider text-white uppercase font-display"
            >
              {gymName}
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-xs sm:text-sm font-bold tracking-[0.25em] text-lime-400 mt-2 uppercase font-mono"
            >
              SACRIFICE TODAY. CONQUER TOMORROW.
            </motion.p>

            {/* Progress Bar Container */}
            <div className="w-full mt-10 space-y-2">
              <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden p-0.5 border border-zinc-800">
                <motion.div
                  className="h-full bg-gradient-to-r from-lime-500 via-lime-400 to-emerald-300 rounded-full shadow-[0_0_15px_rgba(163,230,53,0.9)]"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ ease: 'easeOut', duration: 0.1 }}
                />
              </div>

              <div className="flex justify-between items-center text-[10px] text-zinc-400 font-mono tracking-widest uppercase">
                <span>{progress < 40 ? 'INITIALIZING ARENA' : progress < 80 ? 'POWERING OLYMPIC PLATFORMS' : 'ELITE ACCESS GRANTED'}</span>
                <span className="text-lime-400 font-bold">{Math.min(progress, 100)}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
