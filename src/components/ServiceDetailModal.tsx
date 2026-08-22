import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, ChevronRight, Zap, Shield, Dumbbell } from 'lucide-react';
import { ServiceItem } from '../types';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (serviceName: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onBookService,
}) => {
  if (!service) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          id="service-detail-modal"
          className="relative z-10 w-full max-w-2xl bg-[#0e1015] border border-zinc-700/80 rounded-3xl overflow-hidden shadow-2xl text-white my-8"
        >
          {/* Header Image with Gradient */}
          <div className="relative h-60 sm:h-72 w-full overflow-hidden">
            <img
              src={service.image}
              alt={service.alt}
              className="w-full h-full object-cover brightness-75 contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e1015] via-[#0e1015]/60 to-transparent" />
            
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 hover:bg-black text-zinc-300 hover:text-white border border-zinc-700/50 backdrop-blur-md transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Badge */}
            <div className="absolute bottom-4 left-6 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-lime-400 text-black text-xs font-extrabold tracking-wider uppercase font-mono">
                {service.badge}
              </span>
              <span className="px-3 py-1 rounded-full bg-zinc-900/80 border border-zinc-700 text-zinc-300 text-xs font-mono">
                {service.intensity} Focus
              </span>
            </div>
          </div>

          {/* Modal Content */}
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-mono text-lime-400 uppercase tracking-widest mb-1">
                {service.tagline}
              </p>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-display uppercase tracking-tight text-white">
                {service.title}
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 mt-3 leading-relaxed">
                {service.description}
              </p>
            </div>

            {/* Program Inclusions */}
            <div className="space-y-3 pt-4 border-t border-zinc-800">
              <h4 className="text-xs font-bold tracking-[0.2em] font-mono text-zinc-400 uppercase flex items-center gap-2">
                <Shield className="w-4 h-4 text-lime-400" /> WHAT’S INCLUDED IN THIS PROGRAM
              </h4>
              <ul className="space-y-2.5">
                {service.fullDetails.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Target Outcome */}
            <div className="p-4 rounded-2xl bg-zinc-900/70 border border-zinc-800 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-mono text-zinc-500 uppercase block">PRIMARY GOAL OUTCOME</span>
                <span className="text-sm font-bold text-lime-300">{service.targetGoal}</span>
              </div>
              <Dumbbell className="w-6 h-6 text-zinc-600" />
            </div>

            {/* Modal Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                onClick={() => {
                  onClose();
                  onBookService(service.title);
                }}
                className="w-full sm:flex-1 py-3.5 bg-lime-400 hover:bg-lime-300 text-black font-extrabold text-sm uppercase tracking-wider rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-lime-400/20 active:scale-95"
              >
                <span>BOOK PROGRAM CONSULTATION</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-3.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold text-sm uppercase rounded-xl transition-colors"
              >
                CLOSE
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
