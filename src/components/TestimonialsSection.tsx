import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, CheckCircle, Trophy } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/gymData';
import { GymConfig } from '../types';

interface TestimonialsSectionProps {
  config: GymConfig;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ config }) => {
  return (
    <section
      id="testimonials"
      aria-label="Member Stories and Testimonials"
      className="relative py-24 sm:py-32 bg-[#0b0c10] border-t border-zinc-800/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-[11px] font-mono font-bold tracking-[0.2em] text-lime-400 uppercase mb-4">
            MEMBER STORIES
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase font-display leading-[1.05] tracking-tight mb-6">
            REAL PEOPLE. REAL WORK. REAL PROGRESS.
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            See how athletes, busy professionals, and everyday fitness enthusiasts in {config.city} transformed their consistency and results with {config.gymName}.
          </p>
        </div>

        {/* 3 Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS_DATA.map((testimonial, idx) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              id={`testimonial-card-${testimonial.id}`}
              className="p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800/80 hover:border-lime-400/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Top Rating & Quote Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, rIdx) => (
                      <Star key={rIdx} className="w-4 h-4 text-lime-400 fill-lime-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-zinc-700 group-hover:text-lime-400/40 transition-colors" />
                </div>

                {/* Quote Text */}
                <p className="text-base text-zinc-200 leading-relaxed italic mb-8">
                  "{testimonial.quote}"
                </p>
              </div>

              {/* Member Profile Footer */}
              <div className="pt-6 border-t border-zinc-800/80 flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={`Verified member ${testimonial.name} at ${config.gymName}`}
                  className="w-12 h-12 rounded-full object-cover border-2 border-lime-400/60"
                  loading="lazy"
                />
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wide flex items-center gap-1.5">
                    {testimonial.name}
                    <CheckCircle className="w-3.5 h-3.5 text-lime-400 shrink-0" />
                  </h4>
                  <p className="text-xs text-zinc-400 font-mono">
                    {testimonial.role}
                  </p>
                  <span className="inline-block mt-1 text-[11px] font-semibold text-lime-400">
                    {testimonial.achievement}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
