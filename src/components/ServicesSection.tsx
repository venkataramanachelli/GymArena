import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronRight, ArrowUpRight, Dumbbell, Shield, Flame, Activity } from 'lucide-react';
import { SERVICES_DATA } from '../data/gymData';
import { ServiceItem } from '../types';
import { ServiceDetailModal } from './ServiceDetailModal';

interface ServicesSectionProps {
  onOpenBookingWithService: (serviceName?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenBookingWithService }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section
      id="services"
      aria-label="Services and Training Programs"
      className="relative py-24 sm:py-32 bg-[#0b0c10] border-t border-zinc-800/80 overflow-hidden"
    >
      {/* Dynamic Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-lime-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-[11px] font-mono font-bold tracking-[0.2em] text-lime-400 uppercase mb-4">
            WHAT WE DO
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase font-display leading-[1.05] tracking-tight mb-6">
            TRAINING BUILT AROUND YOUR GOALS.
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            From strength and muscle building to fat loss and personal coaching, our programs are designed to meet you where you are and take you where you want to go.
          </p>
        </div>

        {/* 6 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES_DATA.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              id={`service-card-${service.id}`}
              className="group relative rounded-3xl bg-zinc-900/60 border border-zinc-800/90 hover:border-lime-400/50 transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Image Container with Zoom Effect */}
                <div className="relative h-56 sm:h-64 w-full overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center brightness-85 contrast-110 group-hover:scale-108 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                  
                  {/* Category Chip */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-zinc-900/90 border border-zinc-700/80 backdrop-blur-md text-lime-400 text-[11px] font-mono font-bold tracking-wider uppercase">
                      {service.badge}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7">
                  <span className="text-xs font-mono text-zinc-400 tracking-wider uppercase mb-1 block">
                    {service.tagline}
                  </span>
                  <h3 className="text-2xl font-extrabold text-white uppercase font-display mb-3 group-hover:text-lime-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-zinc-300 line-clamp-3 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Card Footer Action */}
              <div className="px-6 pb-6 pt-2">
                <button
                  onClick={() => setSelectedService(service)}
                  id={`cta-service-${service.id}`}
                  className="w-full py-3.5 px-4 rounded-xl bg-zinc-800/80 hover:bg-lime-400 text-zinc-200 hover:text-black font-bold text-xs tracking-wider uppercase transition-all duration-200 flex items-center justify-between group/btn border border-zinc-700/60 hover:border-lime-400 shadow-sm"
                >
                  <span>{service.ctaText}</span>
                  <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={(name) => onOpenBookingWithService(name)}
      />
    </section>
  );
};
