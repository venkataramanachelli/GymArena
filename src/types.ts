export interface GymConfig {
  gymName: string;
  tagline: string;
  city: string;
  state: string;
  address: string;
  phone: string;
  email: string;
  priceStarter: number;
  pricePerformance: number;
  priceElite: number;
  trainerFeeMonthly: number;
  trainerFee3Months: number;
  currencySymbol: string;
  openingHoursWeekdays: string;
  openingHoursSunday: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  fullDetails: string[];
  image: string;
  alt: string;
  badge: string;
  ctaText: string;
  targetGoal: string;
  intensity: 'High' | 'Custom' | 'Athletic' | 'Hypertrophy' | 'Transformation';
}

export interface PricingTier {
  id: string;
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  description: string;
  popular?: boolean;
  features: string[];
  ctaText: string;
  badge?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  achievement: string;
  rating: number;
  image: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Training' | 'Memberships';
}

export interface Trainer {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  certifications: string[];
  image: string;
}
