import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, FileText } from 'lucide-react';
import { GymConfig } from '../types';

interface PolicyModalProps {
  isOpen: boolean;
  initialTab?: 'privacy' | 'terms';
  onClose: () => void;
  config: GymConfig;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({
  isOpen,
  initialTab = 'privacy',
  onClose,
  config,
}) => {
  const [tab, setTab] = useState<'privacy' | 'terms'>(initialTab);

  if (!isOpen) return null;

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
          className="relative z-10 w-full max-w-2xl bg-[#0e1014] border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl text-white my-8 flex flex-col max-h-[85vh]"
        >
          {/* Header */}
          <div className="p-6 bg-zinc-900/80 border-b border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setTab('privacy')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase transition-colors ${
                  tab === 'privacy' ? 'bg-lime-400 text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Privacy Policy
              </button>
              <button
                onClick={() => setTab('terms')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase transition-colors ${
                  tab === 'terms' ? 'bg-lime-400 text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Terms & Conditions
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-4 text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
            {tab === 'privacy' ? (
              <>
                <h4 className="text-base font-bold text-white uppercase font-display">
                  Privacy Policy for {config.gymName}
                </h4>
                <p>
                  At {config.gymName}, we prioritize the privacy and security of our members and website visitors. This privacy document outlines the types of personal information that is collected and recorded by {config.gymName} in {config.city}, {config.state} and how we use it.
                </p>
                <h5 className="font-bold text-white uppercase">1. Information We Collect</h5>
                <p>
                  When you submit a contact enquiry, reserve a VIP 1-Day Pass, or sign up for training consultations, we collect your name, email address, phone number, and primary fitness objectives to deliver tailored coaching services.
                </p>
                <h5 className="font-bold text-white uppercase">2. Use of Information</h5>
                <p>
                  We use your details strictly to facilitate gym access, coordinate personal coaching sessions, verify membership accounts, and communicate important facility announcements. We never sell or lease your personal information to third parties.
                </p>
                <h5 className="font-bold text-white uppercase">3. Biometric & Health Data</h5>
                <p>
                  Any body composition scans or physical assessment records taken on premise at {config.address} remain confidential and accessible only by you and your authorized coaching specialists.
                </p>
              </>
            ) : (
              <>
                <h4 className="text-base font-bold text-white uppercase font-display">
                  Terms & Facility Conditions
                </h4>
                <p>
                  By utilizing the {config.gymName} training facility located at {config.address}, members and guests agree to adhere to all safety protocols, respectful community standards, and equipment maintenance guidelines.
                </p>
                <h5 className="font-bold text-white uppercase">1. Membership & Access</h5>
                <p>
                  All active members are granted facility access in accordance with their designated tier. Keycard and digital access credentials are strictly non-transferable.
                </p>
                <h5 className="font-bold text-white uppercase">2. Facility Etiquette</h5>
                <p>
                  Weights must be returned to designated storage racks after use. Appropriate athletic footwear and clothing are mandatory at all times on the training floor.
                </p>
                <h5 className="font-bold text-white uppercase">3. Cancellation & Guarantee</h5>
                <p>
                  Memberships can be adjusted or paused with 14 days written notice prior to the next billing cycle.
                </p>
              </>
            )}
          </div>

          <div className="p-4 bg-zinc-900/60 border-t border-zinc-800 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold uppercase text-white"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
