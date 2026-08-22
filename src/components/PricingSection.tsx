import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Zap, Sparkles, ArrowRight } from 'lucide-react';
import { GymConfig, PricingTier } from '../types';

interface PricingSectionProps {
  config: GymConfig;
  onSelectTier: (tierName: string, price: number) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ config, onSelectTier }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  const discountMultiplier = billingCycle === 'annual' ? 0.8 : 1;

  const tiers: PricingTier[] = [
    {
      id: 'starter',
      name: 'STARTER',
      monthlyPrice: Math.round(config.priceStarter * discountMultiplier),
      annualPrice: Math.round(config.priceStarter * 12 * 0.8),
      description: 'Perfect for those who want access to a premium training environment.',
      features: [
        'Full gym access',
        'Modern equipment',
        'Locker facilities',
        'Basic fitness assessment',
        'Community access',
      ],
      ctaText: 'GET STARTED',
    },
    {
      id: 'performance',
      name: 'PERFORMANCE',
      popular: true,
      badge: 'MOST POPULAR',
      monthlyPrice: Math.round(config.pricePerformance * discountMultiplier),
      annualPrice: Math.round(config.pricePerformance * 12 * 0.8),
      description: 'For members who want a more structured and results-focused experience.',
      features: [
        'Everything in Starter',
        'Structured training guidance',
        'Progress tracking',
        'Fitness assessment',
        'Group training access',
        'Trainer support',
      ],
      ctaText: 'CHOOSE PERFORMANCE',
    },
    {
      id: 'elite',
      name: 'ELITE',
      monthlyPrice: Math.round(config.priceElite * discountMultiplier),
      annualPrice: Math.round(config.priceElite * 12 * 0.8),
      description: 'For people who want personalized coaching and maximum accountability.',
      features: [
        'Everything in Performance',
        'Personal training sessions',
        'Personalized workout plan',
        'Nutrition guidance',
        'Priority trainer support',
        'Regular progress reviews',
      ],
      ctaText: 'GO ELITE',
    },
  ];

  return (
    <section
      id="pricing"
      aria-label="Membership Pricing Options"
      className="relative py-24 sm:py-32 bg-[#090a0d] border-t border-zinc-800/80 overflow-hidden"
    >
      {/* Background glow behind popular card */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-lime-500/5 blur-[160px] pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-[11px] font-mono font-bold tracking-[0.2em] text-lime-400 uppercase mb-4">
            MEMBERSHIPS
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase font-display leading-[1.05] tracking-tight mb-6">
            CHOOSE YOUR LEVEL. COMMIT TO YOURSELF.
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed max-w-2xl mx-auto">
            Simple membership options designed to give you the flexibility, support, and training environment you need to stay consistent.
          </p>

          {/* Billing Cycle Switch */}
          <div className="mt-8 inline-flex items-center p-1.5 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-inner">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                billingCycle === 'monthly'
                  ? 'bg-zinc-800 text-white shadow'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all duration-200 ${
                billingCycle === 'annual'
                  ? 'bg-lime-400 text-black shadow-lg shadow-lime-400/20'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <span>Annual (Save 20%)</span>
              <Sparkles className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-14">
          {tiers.map((tier, idx) => {
            const isPopular = tier.popular;
            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                id={`pricing-card-${tier.id}`}
                className={`relative rounded-3xl p-8 sm:p-9 flex flex-col justify-between transition-all duration-300 ${
                  isPopular
                    ? 'bg-gradient-to-b from-[#13171f] to-[#0c0e12] border-2 border-lime-400 shadow-[0_0_45px_rgba(163,230,53,0.15)] lg:-translate-y-2'
                    : 'bg-zinc-900/50 border border-zinc-800/90 hover:border-zinc-700'
                }`}
              >
                {/* Popular Neon Badge */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 rounded-full bg-lime-400 text-black text-[11px] font-extrabold tracking-widest uppercase font-mono shadow-md flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 fill-black" /> {tier.badge}
                    </span>
                  </div>
                )}

                <div>
                  {/* Tier Title */}
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-extrabold text-white uppercase font-display tracking-wide">
                      {tier.name}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-400 min-h-[40px] leading-relaxed mb-6">
                    {tier.description}
                  </p>

                  {/* Price Tag */}
                  <div className="mb-8 p-4 rounded-2xl bg-zinc-950/60 border border-zinc-800/80">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl sm:text-5xl font-extrabold text-white font-impact tracking-tight">
                        {config.currencySymbol}{tier.monthlyPrice}
                      </span>
                      <span className="text-xs sm:text-sm font-mono text-zinc-400 uppercase">
                        / MONTH
                      </span>
                    </div>
                    {billingCycle === 'annual' && (
                      <span className="text-[11px] font-mono text-lime-400 block mt-1">
                        Billed annually ({config.currencySymbol}{tier.annualPrice}/yr)
                      </span>
                    )}
                  </div>

                  {/* Feature Inclusions */}
                  <div className="space-y-3 mb-8">
                    <span className="text-xs font-mono text-zinc-400 tracking-wider uppercase block">
                      MEMBERSHIP INCLUDES:
                    </span>
                    <ul className="space-y-3">
                      {tier.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-center gap-3 text-xs sm:text-sm text-zinc-300">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                            isPopular ? 'bg-lime-400/20 text-lime-400' : 'bg-zinc-800 text-zinc-400'
                          }`}>
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card CTA */}
                <button
                  onClick={() => onSelectTier(tier.name, tier.monthlyPrice)}
                  id={`btn-select-tier-${tier.id}`}
                  className={`w-full py-4 px-6 rounded-xl font-extrabold text-xs sm:text-sm tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-2 active:scale-95 ${
                    isPopular
                      ? 'bg-lime-400 hover:bg-lime-300 text-black shadow-lg shadow-lime-400/25'
                      : 'bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700'
                  }`}
                >
                  <span>{tier.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Reassurance Note */}
        <div className="max-w-2xl mx-auto text-center p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/60">
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-mono">
            No complicated memberships. No unnecessary extras. Just the tools, environment, and support you need to train consistently.
          </p>
        </div>
      </div>
    </section>
  );
};
