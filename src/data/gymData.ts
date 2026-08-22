import { GymConfig, ServiceItem, PricingTier, Testimonial, FAQItem, Trainer } from '../types';

export const DEFAULT_GYM_CONFIG: GymConfig = {
  gymName: 'FITNESS TRACK',
  tagline: 'TRACK YOUR PROGRESS. FORGE YOUR STRENGTH.',
  city: 'Visakhapatnam',
  state: 'AP',
  address: 'Kommadi Junction, Visakhapatnam, Andhra Pradesh 530048',
  phone: '8639666678',
  email: 'venkataramanachelli67@gmail.com',
  priceStarter: 2000,
  pricePerformance: 6500,
  priceElite: 10000,
  trainerFeeMonthly: 2000,
  trainerFee3Months: 2000,
  currencySymbol: '₹',
  openingHoursWeekdays: '24/7 Access (Staffed 5:30 AM – 10:30 PM)',
  openingHoursSunday: '24/7 Access (Staffed 6:00 AM – 9:00 PM)',
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'personal-training',
    title: 'Personal Training',
    tagline: '1-on-1 Dedicated Coaching • ₹2,000/mo',
    description: 'One-on-one dedicated coaching starting at ₹2,000/month (or 3-Month Transformation Package at ₹2,000/mo). Get expert form guidance, accountability, and customized progression built around you.',
    fullDetails: [
      'Dedicated 1-on-1 certified trainer on the floor',
      'Affordable transparent fee: ₹2,000 monthly / ₹2,000 per month for 3 months',
      'Comprehensive movement & biometric baseline screening',
      'Custom periodized programming adapted weekly',
      'Real-time form correction & injury-prevention protocols',
      'Direct WhatsApp access to your designated master trainer',
      'Integrated nutrition, diet chart & recovery tracking'
    ],
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop',
    alt: 'Personal trainer coaching an athlete during strength training at Fitness Track',
    badge: '₹2,000 / Mo Coaching',
    ctaText: 'EXPLORE TRAINER PLANS',
    targetGoal: 'Personalized Progression',
    intensity: 'Custom'
  },
  {
    id: 'strength-conditioning',
    title: 'Strength & Conditioning',
    tagline: 'Athletic Power & Resilience',
    description: 'Build real-world strength, improve athletic performance, and develop a stronger foundation with structured strength and conditioning workouts.',
    fullDetails: [
      'Olympic lifting platforms with competition Eleiko barbells',
      'Power racks with calibrated plates, chains, and bands',
      'Plyometric jump blocks and sled sprint turf lanes',
      'Velocity-based training metrics and power measurement',
      'Periodized strength blocks for sustainable PR breakthroughs'
    ],
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop',
    alt: 'Athlete performing heavy barbell deadlift in modern strength gym',
    badge: 'Performance',
    ctaText: 'EXPLORE TRAINING',
    targetGoal: 'Raw Power & Output',
    intensity: 'Athletic'
  },
  {
    id: 'weight-loss',
    title: 'Weight Loss & Transformation',
    tagline: 'Sustainable Body Composition',
    description: 'Build sustainable habits, train consistently, and work toward a stronger, healthier body with a structured transformation approach.',
    fullDetails: [
      'Metabolic conditioning circuits targeting fat oxidation',
      'Personalized caloric and macronutrient guidelines',
      'InBody 570 clinical composition body scans every 30 days',
      'Habit stacking routines to prevent rebound weight gain',
      'Supportive community accountability challenges'
    ],
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop',
    alt: 'Athlete performing high intensity battle rope conditioning workout',
    badge: 'Transformation',
    ctaText: 'START YOUR TRANSFORMATION',
    targetGoal: 'Fat Loss & Vitality',
    intensity: 'Transformation'
  },
  {
    id: 'muscle-building',
    title: 'Muscle Building',
    tagline: 'Hypertrophy & Physique Architecture',
    description: 'Progressive training designed to help you build lean muscle, increase strength, and develop a powerful physique.',
    fullDetails: [
      'Biomechanically optimized Prime & Arsenal strength machinery',
      'High-volume hypertrophy splits tailored to muscle fiber types',
      'Time-under-tension protocols & progressive overload tracking',
      'Targeted nutrient timing for optimal protein synthesis',
      'Specialized muscle-specific accessory training'
    ],
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800&auto=format&fit=crop',
    alt: 'Bodybuilder training with heavy dumbbells in dark luxury fitness center',
    badge: 'Hypertrophy',
    ctaText: 'BUILD STRENGTH',
    targetGoal: 'Lean Muscle & Density',
    intensity: 'Hypertrophy'
  },
  {
    id: 'functional-fitness',
    title: 'Functional Fitness',
    tagline: 'Mobility, Stability & Longevity',
    description: 'Improve mobility, stability, endurance, coordination, and everyday performance with functional movement-based training.',
    fullDetails: [
      'Multi-planar movement patterns for joint longevity',
      'Kettlebell ballistic training, steel maces & sandbags',
      'Thoracic spine and hip mobility restoration protocols',
      'Core rotational power and kinetic chain stabilization',
      'Aerobic capacity conditioning with Concept2 rowers & SkiErgs'
    ],
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop',
    alt: 'Athlete performing functional kettlebell clean and press exercise',
    badge: 'Longevity',
    ctaText: 'TRAIN FUNCTIONALLY',
    targetGoal: 'Agility & Joint Health',
    intensity: 'High'
  },
  {
    id: 'group-training',
    title: 'Group Training',
    tagline: 'High-Octane Community Energy',
    description: 'Train alongside motivated people, stay accountable, and make every session more energetic with structured group workouts.',
    fullDetails: [
      'Coach-led high-intensity interval & strength team sessions',
      'Dynamic heart rate monitoring displayed on live wall screens',
      'Scalable exercise stations accommodating all fitness levels',
      'Electric playlist curation and synchronized lighting vibe',
      'Team spirit that pushes your performance 20% further'
    ],
    image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800&auto=format&fit=crop',
    alt: 'Energetic group training class working out together in modern gym',
    badge: 'Community',
    ctaText: 'JOIN THE COMMUNITY',
    targetGoal: 'Endurance & Motivation',
    intensity: 'High'
  }
];

export const PHILOSOPHY_CARDS = [
  {
    id: '01',
    title: 'NO SHORTCUTS. PURE EFFORT.',
    description: 'Strength is earned repetition by repetition. We eliminate the noise and deliver intense, data-driven protocols that forge unbreakable resilience.',
    metric: 'Maximum Output',
    tag: 'Discipline'
  },
  {
    id: '02',
    title: 'EMBRACE THE STRUGGLE',
    description: 'Growth lives at the edge of your comfort zone. When fatigue sets in, the real adaptation begins. We train the mind as fiercely as the body.',
    metric: 'Mental Fortitude',
    tag: 'Intensity'
  },
  {
    id: '03',
    title: 'CLAIM YOUR GAINS',
    description: 'Transform your physical composition, athletic ceiling, and self-belief. Walk out of every session a sharper, stronger version of yourself.',
    metric: 'Peak Physicality',
    tag: 'Mastery'
  }
];

export const WHY_CHOOSE_US_POINTS = [
  {
    id: 'equipment',
    title: 'PREMIUM EQUIPMENT',
    description: 'Train with modern equipment selected to support strength, conditioning, muscle growth, and functional fitness.',
    specs: ['Eleiko & Rogue calibrated barbells', 'Arsenal Strength & Prime selectorized units', 'Turf sprint tracks & Concept2 rowers']
  },
  {
    id: 'guidance',
    title: 'EXPERT GUIDANCE',
    description: 'Get support from knowledgeable trainers who understand that every body and every goal is different.',
    specs: ['CSCS & NASM-certified coaching staff', 'Biomechanical posture assessments', 'Continuous form and technique refinement']
  },
  {
    id: 'results',
    title: 'RESULTS-DRIVEN PROGRAMS',
    description: 'Structured training helps you stay consistent, measure progress, and keep moving toward your goals.',
    specs: ['InBody 570 body composition scans', 'Periodized strength progression phases', 'Mobile progress & lift tracking app']
  },
  {
    id: 'community',
    title: 'COMMUNITY ENERGY',
    description: 'Surround yourself with people who are serious about improving themselves.',
    specs: ['Ego-free, supportive culture', 'Monthly athletic workshops & challenges', 'Luxury sauna & ice bath recovery lounge']
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: '1',
    quote: 'The atmosphere completely changed the way I train. The equipment is excellent, the trainers are supportive, and I finally feel consistent with my workouts.',
    name: 'Marcus Vance',
    role: 'Member since 2024',
    achievement: 'Down 24 lbs & +45 lbs on Deadlift',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: '2',
    quote: 'I joined with one goal and ended up changing much more than my physique. The coaching and community keep me motivated every week.',
    name: 'Elena Rostova',
    role: 'Performance Member',
    achievement: 'First Pull-up & Half-Marathon PR',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: '3',
    quote: 'A serious training environment without the intimidating atmosphere. Everyone is focused on becoming better. Easily the best facility in the city.',
    name: 'David Chen',
    role: 'Elite Member',
    achievement: 'Rebuilt lower back strength & 12% body fat',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'What should I bring to the gym?',
    answer: 'Bring comfortable training clothes, suitable footwear (flat-soled shoes for lifting or athletic trainers for conditioning), a water bottle, and a towel. Most importantly, bring consistency. We provide luxury locker rooms, complimentary towel service, filtered hydration stations, and premium shower amenities.'
  },
  {
    id: 'faq-2',
    category: 'Training',
    question: 'How much is the Personal Trainer fee?',
    answer: 'Personal training is ₹2,000 per month (and ₹2,000/month for a structured 3-Month Transformation Program). It includes dedicated 1-on-1 coaching on the floor, custom daily workout routines, real-time posture correction, diet charts, and bi-weekly InBody body composition tracking.'
  },
  {
    id: 'faq-3',
    category: 'General',
    question: 'Is the gym suitable for beginners?',
    answer: 'Absolutely. Our training environment is designed for beginners as well as experienced athletes. Every new membership includes a 1-on-1 orientation and foundation session with a coach to ensure you feel confident using all equipment safely.'
  },
  {
    id: 'faq-4',
    category: 'Training',
    question: 'Can I join if my goal is weight loss?',
    answer: 'Yes. We can help you build a structured training routine focused on improving fitness, strength, movement, and sustainable lifestyle habits. We combine resistance training (the best way to protect metabolic rate) with conditioning and personalized nutrition guidelines.'
  },
  {
    id: 'faq-5',
    category: 'Training',
    question: 'Do you offer muscle-building programs?',
    answer: 'Yes. Strength and hypertrophy-focused training can be incorporated based on your experience and goals. Our facility features competition-grade calibrated plates, specialized isolation machinery, and structured progressive overload programming.'
  },
  {
    id: 'faq-6',
    category: 'Memberships',
    question: 'Can I visit the gym before joining?',
    answer: 'Yes! We encourage visitors to schedule a complimentary 1-Day VIP Pass or guided facility walkthrough. You can claim your pass directly on this website or reach out via our contact form to arrange your visit.'
  }
];

export const TRAINERS_DATA: Trainer[] = [
  {
    id: 't1',
    name: 'Jaxson Reed',
    specialty: 'Head of Strength & Conditioning',
    experience: '9+ Years Coaching',
    certifications: ['CSCS Certified', 'USA Weightlifting L2', 'EXOS Performance'],
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 't2',
    name: 'Sierra Hayes',
    specialty: 'Hypertrophy & Biomechanics Specialist',
    experience: '7+ Years Coaching',
    certifications: ['NASM Master Trainer', 'Precision Nutrition L2', 'FMS Level 2'],
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 't3',
    name: 'Darius Vance',
    specialty: 'Metabolic Conditioning & Functional Movement',
    experience: '8+ Years Coaching',
    certifications: ['CrossFit L3', 'StrongFirst Kettlebell', 'MobilityWOD'],
    image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=600&auto=format&fit=crop'
  }
];
