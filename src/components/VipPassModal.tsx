import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, Zap, Sparkles, Calendar, User, Mail, Phone, Download, QrCode } from 'lucide-react';
import confetti from 'canvas-confetti';
import { GymConfig } from '../types';

interface VipPassModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: GymConfig;
  prefilledGoal?: string;
  prefilledTier?: string;
}

export const VipPassModal: React.FC<VipPassModalProps> = ({
  isOpen,
  onClose,
  config,
  prefilledGoal,
  prefilledTier,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [visitDate, setVisitDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [goal, setGoal] = useState(prefilledGoal || 'Strength & Conditioning');
  const [isGenerated, setIsGenerated] = useState(false);
  const [passId, setPassId] = useState('');

  if (!isOpen) return null;

  const handleGeneratePass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const generatedId = `APX-${Math.floor(100000 + Math.random() * 900000)}`;
    setPassId(generatedId);
    setIsGenerated(true);

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#a3e635', '#ffffff', '#22c55e'],
      });
    } catch {
      // ignore
    }
  };

  const handleReset = () => {
    setIsGenerated(false);
    onClose();
  };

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
          id="vip-pass-modal"
          className="relative z-10 w-full max-w-lg bg-[#0e1014] border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl text-white my-8"
        >
          {/* Header */}
          <div className="p-6 sm:p-8 bg-gradient-to-b from-zinc-900 to-transparent border-b border-zinc-800/80 relative">
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-5 right-5 p-2 rounded-full bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-400/10 border border-lime-400/30 text-lime-400 text-[10px] font-mono font-bold tracking-widest uppercase mb-3">
              <Zap className="w-3 h-3 fill-lime-400" /> COMPLIMENTARY 1-DAY PASS
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold font-display uppercase tracking-tight text-white">
              {prefilledTier ? `JOIN ${prefilledTier}` : 'START YOUR JOURNEY'}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Experience the full standard of {config.gymName} in {config.city}.
            </p>
          </div>

          {/* Body */}
          <div className="p-6 sm:p-8">
            {isGenerated ? (
              <div className="space-y-6 text-center">
                {/* Digital Pass Card */}
                <div className="p-6 rounded-2xl bg-zinc-950 border border-lime-400/50 shadow-[0_0_30px_rgba(163,230,53,0.15)] relative overflow-hidden text-left">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-lime-400/10 rounded-full blur-xl" />

                  <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                    <div className="flex items-center gap-2">
                      <Zap className="w-5 h-5 text-lime-400 fill-lime-400" />
                      <span className="font-extrabold text-sm tracking-wider uppercase font-display">
                        {config.gymName}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono bg-lime-400 text-black px-2.5 py-0.5 rounded font-bold">
                      VIP PASS
                    </span>
                  </div>

                  <div className="py-4 space-y-2 text-xs">
                    <div>
                      <span className="text-zinc-500 font-mono text-[10px] block uppercase">GUEST ATHLETE</span>
                      <span className="text-sm font-bold text-white uppercase">{name}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <div>
                        <span className="text-zinc-500 font-mono text-[10px] block uppercase">RESERVATION DATE</span>
                        <span className="font-mono text-lime-400 font-semibold">{visitDate}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 font-mono text-[10px] block uppercase">PASS ID</span>
                        <span className="font-mono text-zinc-300 font-bold">{passId}</span>
                      </div>
                    </div>
                  </div>

                  {/* Simulated QR / Barcode Strip */}
                  <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[9px] font-mono text-zinc-500">SHOW THIS CODE AT FRONT DESK</span>
                      <span className="text-[10px] font-mono text-zinc-400">{config.address}</span>
                    </div>
                    <QrCode className="w-8 h-8 text-lime-400" />
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-lime-400/10 border border-lime-400/20 text-xs text-lime-300 text-left flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 shrink-0 text-lime-400 mt-0.5" />
                  <span>A confirmation SMS and pass receipt have been sent to <strong>{email}</strong>. Bring a photo ID and training gear!</span>
                </div>

                <button
                  onClick={handleReset}
                  className="w-full py-3.5 bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors"
                >
                  DONE
                </button>
              </div>
            ) : (
              <form onSubmit={handleGeneratePass} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-1.5">
                    Your Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="Jordan Taylor"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-lime-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-1.5">
                      Email *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        placeholder="jordan@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-lime-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-1.5">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        placeholder="+91 86396 66678"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-lime-400"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-1.5">
                      Date of Visit
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="date"
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-lime-400 [color-scheme:dark]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-1.5">
                      Primary Interest / Goal
                    </label>
                    <select
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-lime-400"
                    >
                      <option value="Personal Training (₹2,000/mo)">Personal Training (₹2,000/mo)</option>
                      <option value="3 Months Transformation Coaching">3 Months Transformation Coaching</option>
                      <option value="Gym Floor Membership">Gym Floor Membership</option>
                      <option value="Strength & Conditioning">Strength & Conditioning</option>
                      <option value="Muscle Building">Muscle Building</option>
                      <option value="Weight Loss & Fat Loss">Weight Loss & Fat Loss</option>
                      <option value="Functional Longevity">Functional Longevity</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  id="btn-claim-vip-pass"
                  className="w-full mt-4 py-4 bg-lime-400 hover:bg-lime-300 text-black font-extrabold text-sm uppercase tracking-wider rounded-xl transition-all duration-200 shadow-lg shadow-lime-400/20 active:scale-95 flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>CLAIM FREE 1-DAY PASS</span>
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
