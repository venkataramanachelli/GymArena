import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, Flame, Dumbbell, Zap, ArrowRight } from 'lucide-react';
import { GymConfig } from '../types';

interface CalculatorWidgetProps {
  config: GymConfig;
  onExploreProgram: (programName: string) => void;
}

export const CalculatorWidget: React.FC<CalculatorWidgetProps> = ({ config, onExploreProgram }) => {
  const [goal, setGoal] = useState<'hypertrophy' | 'fatloss' | 'strength'>('strength');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [weight, setWeight] = useState<number>(175);
  const [activityDays, setActivityDays] = useState<number>(4);

  // Simple athletic estimation
  const bmr = gender === 'male' ? 10 * (weight * 0.453) + 6.25 * 178 - 5 * 28 + 5 : 10 * (weight * 0.453) + 6.25 * 165 - 5 * 28 - 161;
  const activityMultiplier = 1.2 + activityDays * 0.08;
  const tdee = Math.round(bmr * activityMultiplier);

  let targetCalories = tdee;
  let recommendedProgram = 'Strength & Conditioning';
  let targetProtein = Math.round(weight * 0.9);

  if (goal === 'hypertrophy') {
    targetCalories = tdee + 300;
    recommendedProgram = 'Muscle Building';
    targetProtein = Math.round(weight * 1.0);
  } else if (goal === 'fatloss') {
    targetCalories = tdee - 450;
    recommendedProgram = 'Weight Loss & Transformation';
    targetProtein = Math.round(weight * 1.1);
  }

  return (
    <section
      id="fitness-calculator"
      aria-label="Interactive Training & Calorie Planner"
      className="relative py-20 bg-[#090a0d] border-t border-zinc-800/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-zinc-900/40 border border-zinc-800 backdrop-blur-xl relative">
          <div className="max-w-2xl mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-[10px] font-mono font-bold tracking-[0.2em] text-lime-400 uppercase mb-3">
              <Calculator className="w-3.5 h-3.5" /> ATHLETIC BLUEPRINT CALCULATOR
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white uppercase font-display">
              CALIBRATE YOUR TARGET INTAKE & PROGRAM
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2">
              Get an instant baseline of your estimated training targets and discover the optimal coaching protocol for your objective.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Input Controls */}
            <div className="lg:col-span-7 space-y-6">
              {/* Goal Select */}
              <div>
                <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-2">
                  Primary Objective
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { key: 'strength', label: 'Max Strength', icon: Dumbbell },
                    { key: 'hypertrophy', label: 'Build Muscle', icon: Zap },
                    { key: 'fatloss', label: 'Shred & Fat Loss', icon: Flame },
                  ].map((item) => (
                    <button
                      key={item.key}
                      onClick={() => setGoal(item.key as any)}
                      className={`p-3 rounded-xl border text-xs font-bold uppercase flex flex-col items-center gap-1.5 transition-colors ${
                        goal === item.key
                          ? 'bg-lime-400 text-black border-lime-400 shadow-md'
                          : 'bg-zinc-950/80 text-zinc-300 border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      <item.icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Weight Slider */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-2">
                  <span className="text-zinc-400 uppercase">Current Bodyweight</span>
                  <span className="text-lime-400 font-bold">{weight} LBS</span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={300}
                  step={1}
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full accent-lime-400 bg-zinc-800 h-2 rounded-lg cursor-pointer"
                />
              </div>

              {/* Training Days */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-2">
                  <span className="text-zinc-400 uppercase">Target Workouts Per Week</span>
                  <span className="text-lime-400 font-bold">{activityDays} SESSIONS / WK</span>
                </div>
                <div className="flex gap-2">
                  {[2, 3, 4, 5, 6].map((days) => (
                    <button
                      key={days}
                      onClick={() => setActivityDays(days)}
                      className={`flex-1 py-2 rounded-xl text-xs font-mono font-bold transition-colors ${
                        activityDays === days
                          ? 'bg-zinc-100 text-black'
                          : 'bg-zinc-950 text-zinc-400 border border-zinc-800'
                      }`}
                    >
                      {days}d
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Calculated Output Box */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-zinc-950 border border-zinc-800 text-center sm:text-left space-y-4">
              <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase block">
                RECOMMENDED DAILY TARGET
              </span>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800">
                  <span className="text-[10px] font-mono text-zinc-400 block">EST. CALORIES</span>
                  <span className="text-2xl font-black text-white font-impact">{targetCalories} <span className="text-xs font-mono text-lime-400">KCAL</span></span>
                </div>
                <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800">
                  <span className="text-[10px] font-mono text-zinc-400 block">TARGET PROTEIN</span>
                  <span className="text-2xl font-black text-white font-impact">{targetProtein}g <span className="text-xs font-mono text-lime-400">/ DAY</span></span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-lime-400/10 border border-lime-400/30 text-left">
                <span className="text-[10px] font-mono text-lime-400 uppercase font-bold block mb-1">
                  OPTIMAL PROGRAM MATCH
                </span>
                <span className="text-base font-extrabold text-white uppercase font-display block">
                  {recommendedProgram}
                </span>
              </div>

              <button
                onClick={() => onExploreProgram(recommendedProgram)}
                className="w-full py-3 bg-lime-400 hover:bg-lime-300 text-black font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
              >
                <span>VIEW {recommendedProgram.toUpperCase()}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
