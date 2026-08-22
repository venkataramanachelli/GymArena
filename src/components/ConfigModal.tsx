import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, RefreshCw, Sparkles, Building2, MapPin, DollarSign } from 'lucide-react';
import { GymConfig } from '../types';
import { DEFAULT_GYM_CONFIG } from '../data/gymData';

interface ConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: GymConfig;
  onSave: (newConfig: GymConfig) => void;
}

export const ConfigModal: React.FC<ConfigModalProps> = ({
  isOpen,
  onClose,
  config,
  onSave,
}) => {
  const [formData, setFormData] = useState<GymConfig>(config);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  const handleReset = () => {
    setFormData(DEFAULT_GYM_CONFIG);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative z-10 w-full max-w-xl bg-[#0e1014] border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl text-white my-8"
        >
          <div className="p-6 sm:p-8 bg-zinc-900/80 border-b border-zinc-800 flex items-center justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-lime-400/10 text-lime-400 text-[10px] font-mono font-bold uppercase tracking-wider mb-1">
                <Sparkles className="w-3 h-3" /> Live Gym Customizer
              </div>
              <h3 className="text-xl font-bold font-display uppercase text-white">
                Customize Placeholders & Details
              </h3>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSave} className="p-6 sm:p-8 space-y-4 max-h-[70vh] overflow-y-auto">
            <div>
              <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-1">
                Gym Name
              </label>
              <input
                type="text"
                value={formData.gymName}
                onChange={(e) => setFormData({ ...formData, gymName: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-lime-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-1">
                  City
                </label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-lime-400"
                />
              </div>
              <div>
                <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-1">
                  State / Region
                </label>
                <input
                  type="text"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-lime-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-1">
                Street Address
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-lime-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-1">
                  Phone
                </label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-lime-400"
                />
              </div>
              <div>
                <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-lime-400"
                />
              </div>
            </div>

            {/* Pricing Config */}
            <div className="pt-2 border-t border-zinc-800">
              <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-2">
                Membership Pricing & Currency
              </label>
              <div className="grid grid-cols-4 gap-2 mb-3">
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 block mb-1">CURRENCY</span>
                  <input
                    type="text"
                    value={formData.currencySymbol}
                    onChange={(e) => setFormData({ ...formData, currencySymbol: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-white text-center focus:border-lime-400"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 block mb-1">1 MONTH</span>
                  <input
                    type="number"
                    value={formData.priceStarter}
                    onChange={(e) => setFormData({ ...formData, priceStarter: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-white text-center focus:border-lime-400"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 block mb-1">6 MONTHS</span>
                  <input
                    type="number"
                    value={formData.pricePerformance}
                    onChange={(e) => setFormData({ ...formData, pricePerformance: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-white text-center focus:border-lime-400"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 block mb-1">1 YEAR</span>
                  <input
                    type="number"
                    value={formData.priceElite}
                    onChange={(e) => setFormData({ ...formData, priceElite: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-white text-center focus:border-lime-400"
                  />
                </div>
              </div>

              <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-2">
                Personal Trainer Fees
              </label>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 block mb-1">TRAINER (1 MONTH)</span>
                  <input
                    type="number"
                    value={formData.trainerFeeMonthly || 2000}
                    onChange={(e) => setFormData({ ...formData, trainerFeeMonthly: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-white text-center focus:border-lime-400"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 block mb-1">TRAINER (3 MONTHS / MO)</span>
                  <input
                    type="number"
                    value={formData.trainerFee3Months || 2000}
                    onChange={(e) => setFormData({ ...formData, trainerFee3Months: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-white text-center focus:border-lime-400"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4">
              <button
                type="button"
                onClick={handleReset}
                className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white font-mono"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Reset Defaults
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl bg-zinc-800 text-xs font-bold text-zinc-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-lime-400 text-black font-extrabold text-xs uppercase flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" /> Apply Live
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
