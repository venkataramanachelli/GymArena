import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Zap, Sparkles, ArrowRight, ShieldCheck, Flame, UserCheck, Trophy, Dumbbell } from 'lucide-react';
import { GymConfig } from '../types';

interface PricingSectionProps {
  config: GymConfig;
  onSelectTier: (tierName: string, price: number) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ config, onSelectTier }) => {
  const [activeCategory, setActiveCategory] = useState<'membership' | 'trainer'>('membership');

  const price1Mo = config.priceStarter || 2000;
  const price6Mo = config.pricePerformance || 6500;
  const price1Yr = config.priceElite || 10000;
  const trainerMonthly = config.trainerFeeMonthly || 2000;
  const trainer3MoMonthly = config.trainerFee3Months || 2000;
  const trainer3MoTotal = trainer3MoMonthly * 3;

  // Monthly equivalents
  const monthlyEquiv6Mo = Math.round(price6Mo / 6);
  const monthlyEquiv1Yr = Math.round(price1Yr / 12);

  // Savings
  const savings6Mo = (price1Mo * 6) - price6Mo;
  const savings1Yr = (price1Mo * 12) - price1Yr;

  const membershipPlans = [
    {
      id: '1-month',
      name: '1 MONTH PLAN',
      duration: '30 Days Access',
      badge: 'STARTER PASS',
      isPopular: false,
      totalPrice: price1Mo,
      monthlyBreakdown: `${config.currencySymbol}${price1Mo.toLocaleString()} / month`,
      description: 'Ideal for beginners and trial athletes looking for complete facility and strength floor access.',
      features: [
        'Full 30-Day Gym & Floor Access',
        'All Strength, Cardio & Turf Zones',
        'Locker & Shower Amenities Included',
        'Initial Fitness & Body Composition Screen',
        'Mobile Workout Log & Attendance Tracker',
        'Access to Certified Floor Trainers',
      ],
      ctaText: 'CHOOSE 1 MONTH',
      savingsText: null,
    },
    {
      id: '6-months',
      name: '6 MONTHS PACKAGE',
      duration: '180 Days Access',
      badge: 'MOST POPULAR • BEST VALUE',
      isPopular: true,
      totalPrice: price6Mo,
      monthlyBreakdown: `Only ${config.currencySymbol}${monthlyEquiv6Mo.toLocaleString()} / month`,
      description: 'Our most popular transformation package designed for athletes committed to consistent results.',
      features: [
        'Everything in 1 Month Plan',
        'Full 6 Months Unrestricted Access',
        '2 Free 1-on-1 Personal Training Sessions',
        'Monthly InBody 570 Composition Scans',
        'Customized Diet & Strength Workout Chart',
        'Steam Bath & Recovery Zone Access',
        'Priority Locker Allocation',
      ],
      ctaText: 'GET 6 MONTHS PASS',
      savingsText: savings6Mo > 0 ? `SAVE ${config.currencySymbol}${savings6Mo.toLocaleString()} vs Monthly` : 'Best Value Pack',
    },
    {
      id: '1-year',
      name: '1 YEAR VIP PLAN',
      duration: '365 Days Access',
      badge: 'MAXIMUM SAVINGS • VIP ACCESS',
      isPopular: false,
      totalPrice: price1Yr,
      monthlyBreakdown: `Only ${config.currencySymbol}${monthlyEquiv1Yr.toLocaleString()} / month`,
      description: 'The ultimate all-inclusive annual membership for serious athletes with top-tier coaching and perks.',
      features: [
        'Unrestricted 365 Days All-Access Pass',
        '6 Free Personal Training Sessions',
        'Unlimited InBody Composition Tracking',
        'Personalized Macro & Supplement Protocol',
        '30-Day Emergency Membership Freeze Option',
        'Complimentary Fitness Track Shaker & Merch',
        'VIP Event & Workshop Invitations',
      ],
      ctaText: 'CLAIM 1 YEAR VIP',
      savingsText: savings1Yr > 0 ? `SAVE ${config.currencySymbol}${savings1Yr.toLocaleString()} vs Monthly` : 'Maximum ROI',
    },
  ];

  const trainerPlans = [
    {
      id: 'trainer-1-month',
      name: '1 MONTH PERSONAL TRAINER',
      duration: '30-Day Dedicated Coaching',
      badge: 'MONTHLY COACHING',
      isPopular: false,
      totalPrice: trainerMonthly,
      monthlyBreakdown: `${config.currencySymbol}${trainerMonthly.toLocaleString()} / month`,
      description: 'Dedicated 1-on-1 personal coaching on the floor. Perfect for correcting lifting form, breaking through plateaus, and kickstarting progress.',
      features: [
        'Dedicated 1-on-1 Certified Master Coach',
        'Daily Real-Time Form & Posture Correction',
        'Personalized Muscle & Strength Protocol',
        'Custom Nutrition & Daily Diet Plan',
        'Bi-Weekly InBody Body Composition Screen',
        'Direct WhatsApp Chat Support with Trainer',
      ],
      ctaText: 'BOOK 1 MONTH TRAINER',
      savingsText: '₹2,000 / Month Fee',
    },
    {
      id: 'trainer-3-months',
      name: '3 MONTHS TRANSFORMATION COACHING',
      duration: '90-Day Complete Transformation',
      badge: 'TOP RESULTS • 90-DAY PROTOCOL',
      isPopular: true,
      totalPrice: trainer3MoTotal,
      monthlyBreakdown: `${config.currencySymbol}${trainer3MoMonthly.toLocaleString()} / month (${config.currencySymbol}${trainer3MoTotal.toLocaleString()} total)`,
      description: 'Our flagship 90-day 1-on-1 transformation blueprint. Complete physical overhaul with progressive overload phases, strict diet calibration, and daily accountability.',
      features: [
        'Dedicated 1-on-1 Master Trainer for 90 Days',
        'Phase 1: Foundation & Biomechanical Fixes',
        'Phase 2: Progressive Hypertrophy & Power Surge',
        'Phase 3: Peak Conditioning & Definition',
        'Weekly InBody 570 Scans & Calorie Adjustments',
        '24/7 WhatsApp VIP Accountability & Guidance',
      ],
      ctaText: 'BOOK 3 MONTHS COACHING',
      savingsText: '₹2,000 / Month Plan',
    },
  ];

  return (
    <section
      id="pricing"
      aria-label="Membership Pricing and Personal Trainer Fees"
      className="relative py-24 sm:py-32 bg-[#08090c] border-t border-zinc-800/80 overflow-hidden"
    >
      {/* Dynamic Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[450px] bg-lime-500/8 blur-[160px] pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-900 border border-lime-400/30 text-[11px] font-mono font-bold tracking-[0.2em] text-lime-400 uppercase mb-4 shadow-sm">
            ⚡ PRICING & TRAINER FEES
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase font-display leading-[1.05] tracking-tight mb-6">
            TRANSPARENT PRICING. <br className="hidden sm:inline" />
            <span className="text-lime-400 glow-lime-text">UNSTOPPABLE RESULTS.</span>
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed max-w-2xl mx-auto mb-8">
            Choose between our all-access gym memberships or dedicated 1-on-1 personal trainer coaching programs in Kommadi, Visakhapatnam.
          </p>

          {/* Pricing Category Toggle Pills */}
          <div className="inline-flex p-1.5 rounded-2xl bg-zinc-900/90 border border-zinc-800 backdrop-blur-xl shadow-lg">
            <button
              onClick={() => setActiveCategory('membership')}
              id="tab-gym-memberships"
              className={`px-5 py-2.5 rounded-xl font-mono text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-2 ${
                activeCategory === 'membership'
                  ? 'bg-lime-400 text-black shadow-[0_0_20px_rgba(163,230,53,0.3)]'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Dumbbell className="w-4 h-4" />
              <span>Gym Memberships</span>
            </button>
            <button
              onClick={() => setActiveCategory('trainer')}
              id="tab-trainer-fees"
              className={`px-5 py-2.5 rounded-xl font-mono text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-2 ${
                activeCategory === 'trainer'
                  ? 'bg-lime-400 text-black shadow-[0_0_20px_rgba(163,230,53,0.3)]'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Trainer Fee (₹2,000/mo)</span>
            </button>
          </div>
        </div>

        {/* Dynamic Category Content */}
        {activeCategory === 'membership' ? (
          <div>
            {/* 3 Membership Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-14">
              {membershipPlans.map((tier, idx) => {
                const isPopular = tier.isPopular;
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
                        ? 'bg-gradient-to-b from-[#131920] to-[#0c0e12] border-2 border-lime-400 shadow-[0_0_45px_rgba(163,230,53,0.18)] lg:-translate-y-3'
                        : 'bg-zinc-900/60 border border-zinc-800/90 hover:border-zinc-700 backdrop-blur-md'
                    }`}
                  >
                    {/* Popular Neon Badge */}
                    {tier.badge && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap">
                        <span className={`px-4 py-1 rounded-full text-[11px] font-extrabold tracking-wider uppercase font-mono shadow-md flex items-center gap-1 ${
                          isPopular
                            ? 'bg-lime-400 text-black shadow-lime-400/20'
                            : 'bg-zinc-800 text-zinc-300 border border-zinc-700'
                        }`}>
                          <Zap className={`w-3.5 h-3.5 ${isPopular ? 'fill-black text-black' : 'text-lime-400'}`} />
                          {tier.badge}
                        </span>
                      </div>
                    )}

                    <div>
                      {/* Tier Title & Duration */}
                      <div className="flex items-start justify-between mb-3 mt-2">
                        <div>
                          <h3 className="text-2xl sm:text-3xl font-black text-white uppercase font-display tracking-tight">
                            {tier.name}
                          </h3>
                          <span className="text-xs font-mono text-lime-400 font-bold tracking-wider uppercase block mt-0.5">
                            {tier.duration}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-zinc-400 min-h-[44px] leading-relaxed mb-6">
                        {tier.description}
                      </p>

                      {/* Price Tag Display */}
                      <div className="mb-8 p-5 rounded-2xl bg-zinc-950/80 border border-zinc-800/90">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-4xl sm:text-5xl font-black text-white font-impact tracking-tight">
                            {config.currencySymbol}{tier.totalPrice.toLocaleString()}
                          </span>
                          <span className="text-xs sm:text-sm font-mono text-zinc-400 uppercase">
                            TOTAL
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-zinc-800/80">
                          <span className="text-xs font-mono text-lime-400 font-semibold">
                            {tier.monthlyBreakdown}
                          </span>
                          {tier.savingsText && (
                            <span className="text-[10px] font-mono font-bold bg-lime-400/10 text-lime-300 border border-lime-400/30 px-2 py-0.5 rounded">
                              {tier.savingsText}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Feature Inclusions */}
                      <div className="space-y-3 mb-8">
                        <span className="text-xs font-mono text-zinc-400 tracking-wider uppercase block font-semibold">
                          PACKAGE INCLUDES:
                        </span>
                        <ul className="space-y-3">
                          {tier.features.map((feature, fIdx) => (
                            <li key={fIdx} className="flex items-center gap-3 text-xs sm:text-sm text-zinc-300">
                              <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                                isPopular ? 'bg-lime-400/20 text-lime-400' : 'bg-zinc-800 text-lime-400'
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
                      onClick={() => onSelectTier(tier.name, tier.totalPrice)}
                      id={`btn-select-tier-${tier.id}`}
                      className={`w-full py-4 px-6 rounded-xl font-black text-xs sm:text-sm tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-2 active:scale-95 ${
                        isPopular
                          ? 'bg-lime-400 hover:bg-lime-300 text-black shadow-lg shadow-lime-400/30 hover:shadow-lime-400/50'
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

            {/* Quick Personal Trainer Fee Callout Banner */}
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-zinc-900 via-zinc-900/90 to-zinc-950 border border-lime-400/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl mb-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-lime-400/10 border border-lime-400/30 flex items-center justify-center shrink-0 text-lime-400">
                  <UserCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-lime-400/10 text-lime-400 font-mono text-[10px] font-bold uppercase mb-1">
                    ⚡ 1-ON-1 PERSONAL COACHING
                  </div>
                  <h4 className="text-xl font-extrabold text-white uppercase font-display">
                    Need Dedicated 1-on-1 Trainer Guidance?
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-300 mt-0.5">
                    Personal Trainer Fee is only <span className="text-lime-400 font-bold font-mono">₹2,000 / month</span> (and structured 3-month coaching available).
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveCategory('trainer')}
                className="px-6 py-3.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-black font-extrabold text-xs tracking-wider uppercase whitespace-nowrap shadow-md transition-all shrink-0"
              >
                VIEW TRAINER FEES
              </button>
            </div>
          </div>
        ) : (
          /* Personal Trainer Fees Tab (1 Month & 3 Months @ ₹2000) */
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto mb-14">
              {trainerPlans.map((plan, idx) => {
                const isPopular = plan.isPopular;
                return (
                  <motion.div
                    key={plan.id}
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    id={`trainer-card-${plan.id}`}
                    className={`relative rounded-3xl p-8 sm:p-9 flex flex-col justify-between transition-all duration-300 ${
                      isPopular
                        ? 'bg-gradient-to-b from-[#131920] to-[#0c0e12] border-2 border-lime-400 shadow-[0_0_45px_rgba(163,230,53,0.18)]'
                        : 'bg-zinc-900/70 border border-zinc-800 hover:border-zinc-700 backdrop-blur-md'
                    }`}
                  >
                    {/* Badge */}
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap">
                      <span className={`px-4 py-1 rounded-full text-[11px] font-extrabold tracking-wider uppercase font-mono shadow-md flex items-center gap-1.5 ${
                        isPopular
                          ? 'bg-lime-400 text-black shadow-lime-400/20'
                          : 'bg-zinc-800 text-zinc-200 border border-zinc-700'
                      }`}>
                        <Sparkles className="w-3.5 h-3.5" />
                        {plan.badge}
                      </span>
                    </div>

                    <div>
                      {/* Header */}
                      <div className="mb-4 mt-2">
                        <h3 className="text-2xl sm:text-3xl font-black text-white uppercase font-display tracking-tight">
                          {plan.name}
                        </h3>
                        <span className="text-xs font-mono text-lime-400 font-bold tracking-wider uppercase block mt-1">
                          {plan.duration}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
                        {plan.description}
                      </p>

                      {/* Pricing Tag */}
                      <div className="mb-8 p-5 rounded-2xl bg-zinc-950/80 border border-zinc-800/90">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-4xl sm:text-5xl font-black text-white font-impact tracking-tight">
                            {config.currencySymbol}{plan.totalPrice.toLocaleString()}
                          </span>
                          <span className="text-xs sm:text-sm font-mono text-zinc-400 uppercase">
                            {plan.id === 'trainer-1-month' ? '/ MONTH' : 'TOTAL (3 MOS)'}
                          </span>
                        </div>

                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-zinc-800/80">
                          <span className="text-xs font-mono text-lime-400 font-semibold">
                            {plan.monthlyBreakdown}
                          </span>
                          <span className="text-[10px] font-mono font-bold bg-lime-400/10 text-lime-300 border border-lime-400/30 px-2 py-0.5 rounded">
                            {plan.savingsText}
                          </span>
                        </div>
                      </div>

                      {/* Features */}
                      <div className="space-y-3 mb-8">
                        <span className="text-xs font-mono text-zinc-400 tracking-wider uppercase block font-semibold">
                          COACHING INCLUDES:
                        </span>
                        <ul className="space-y-3">
                          {plan.features.map((feature, fIdx) => (
                            <li key={fIdx} className="flex items-center gap-3 text-xs sm:text-sm text-zinc-300">
                              <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                                isPopular ? 'bg-lime-400/20 text-lime-400' : 'bg-zinc-800 text-lime-400'
                              }`}>
                                <Check className="w-3.5 h-3.5" />
                              </div>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* CTA */}
                    <button
                      onClick={() => onSelectTier(plan.name, plan.totalPrice)}
                      id={`btn-select-trainer-${plan.id}`}
                      className={`w-full py-4 px-6 rounded-xl font-black text-xs sm:text-sm tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-2 active:scale-95 ${
                        isPopular
                          ? 'bg-lime-400 hover:bg-lime-300 text-black shadow-lg shadow-lime-400/30 hover:shadow-lime-400/50'
                          : 'bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700'
                      }`}
                    >
                      <span>{plan.ctaText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* Reassurance Note */}
        <div className="max-w-2xl mx-auto text-center p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80">
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-mono">
            ⚡ All memberships and personal training packages include complimentary biometric body analysis, personalized workout planning, and full floor support.
          </p>
        </div>
      </div>
    </section>
  );
};


