import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { GymConfig } from '../types';

interface ContactSectionProps {
  config: GymConfig;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ config }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    goal: 'Build Muscle',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const goalOptions = [
    'Build Muscle',
    'Lose Weight',
    'Improve Fitness',
    'Strength Training',
    'Personal Training',
    'General Fitness',
    'Other',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim()) {
      setErrorMsg('Please enter your full name and email address.');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1000);
  };

  return (
    <section
      id="contact"
      aria-label="Contact and Location Details"
      className="relative py-24 sm:py-32 bg-[#0b0c10] border-t border-zinc-800/80 overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-lime-500/5 blur-[140px] pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-[11px] font-mono font-bold tracking-[0.2em] text-lime-400 uppercase mb-4">
            START YOUR JOURNEY
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase font-display leading-[1.05] tracking-tight mb-6">
            READY TO GET STRONGER?
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed">
            Tell us what you're working toward. Whether you're starting from zero or chasing your next personal best, our team is ready to help you take the next step.
          </p>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-zinc-900/50 border border-zinc-800 shadow-2xl backdrop-blur-md">
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-2xl bg-lime-400/20 text-lime-400 flex items-center justify-center mx-auto border border-lime-400/40">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-white uppercase font-display">
                    ENQUIRY RECEIVED
                  </h3>
                  <p className="text-sm text-zinc-300 max-w-md mx-auto">
                    Thank you, <strong className="text-lime-400">{formData.fullName}</strong>! One of our head performance coaches in {config.city} will reach out to you within 2 business hours.
                  </p>
                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      setFormData({ fullName: '', phone: '', email: '', goal: 'Build Muscle', message: '' });
                    }}
                    className="mt-6 px-6 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold uppercase tracking-wider text-zinc-200"
                  >
                    SEND ANOTHER MESSAGE
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" id="gym-contact-form">
                  {errorMsg && (
                    <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Alex Hunter"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl bg-zinc-950/80 border border-zinc-800 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-lime-400 transition-colors"
                      />
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        placeholder="+1 (512) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl bg-zinc-950/80 border border-zinc-800 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-lime-400 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Email Address */}
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-zinc-950/80 border border-zinc-800 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-lime-400 transition-colors"
                    />
                  </div>

                  {/* Your Goal */}
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-2">
                      Your Goal
                    </label>
                    <select
                      value={formData.goal}
                      onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-zinc-950/80 border border-zinc-800 text-sm text-white focus:outline-none focus:border-lime-400 transition-colors"
                    >
                      {goalOptions.map((goal) => (
                        <option key={goal} value={goal} className="bg-zinc-900 text-white">
                          {goal}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-2">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your fitness background, schedule, or specific goals..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-zinc-950/80 border border-zinc-800 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-lime-400 transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    id="submit-enquiry-btn"
                    className="w-full py-4 px-6 bg-lime-400 hover:bg-lime-300 text-black font-extrabold text-sm uppercase tracking-wider rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-lime-400/20 active:scale-95 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="animate-pulse">SENDING YOUR ENQUIRY...</span>
                    ) : (
                      <>
                        <span>SEND ENQUIRY</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Contact Information Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            {/* Visit Us */}
            <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700 transition-colors flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-zinc-800/80 border border-zinc-700/60 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-lime-400" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest block mb-1">
                  VISIT US
                </span>
                <p className="text-sm sm:text-base font-semibold text-white">
                  {config.address}
                </p>
                <span className="text-xs text-lime-400 font-mono mt-1 inline-block">
                  Validated Floor Parking Available
                </span>
              </div>
            </div>

            {/* Call Us */}
            <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700 transition-colors flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-zinc-800/80 border border-zinc-700/60 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-lime-400" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest block mb-1">
                  CALL US
                </span>
                <a
                  href={`tel:${config.phone.replace(/[^0-9+]/g, '')}`}
                  className="text-sm sm:text-base font-semibold text-white hover:text-lime-400 transition-colors"
                >
                  {config.phone}
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700 transition-colors flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-zinc-800/80 border border-zinc-700/60 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-lime-400" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest block mb-1">
                  EMAIL
                </span>
                <a
                  href={`mailto:${config.email}`}
                  className="text-sm sm:text-base font-semibold text-white hover:text-lime-400 transition-colors"
                >
                  {config.email}
                </a>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700 transition-colors flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-zinc-800/80 border border-zinc-700/60 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-lime-400" />
              </div>
              <div className="w-full">
                <span className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest block mb-1">
                  OPENING HOURS
                </span>
                <div className="space-y-1.5 text-xs sm:text-sm">
                  <div className="flex justify-between text-zinc-300">
                    <span>Monday – Saturday</span>
                    <span className="font-semibold text-white font-mono">{config.openingHoursWeekdays}</span>
                  </div>
                  <div className="flex justify-between text-zinc-300">
                    <span>Sunday</span>
                    <span className="font-semibold text-white font-mono">{config.openingHoursSunday}</span>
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
