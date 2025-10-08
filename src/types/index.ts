export type CurrencyCode = 'USD' | 'GBP' | 'INR' | 'AED';

export interface Currency {
  code: string;
  name: string;
  symbol: string;
  rate: number;
}

export interface Language {
  code: string;
  name: string;
  flag: string;
  direction?: 'ltr' | 'rtl'; // Added as optional
}

export interface PropertyRequirements {
  propertyTypes: string[];
  bedrooms: string;
  minDownPayment: string;
  minMonthlyPayment: string;
  maxDownPayment: string;
  maxMonthlyPayment: string;
  waitingPeriod: string;
  extraRequirements: string;
  purpose: string;
  minBudget: string;
  maxBudget: string;
}

export interface UserDetails {
  name: string;
  email: string;
  phoneNumber: string;
  whatsappNumber: string;
}

export interface FormData {
  mainCategory: 'off-plan' | 'ready' | '';
  subCategory: string;
  requirements: PropertyRequirements;
  userDetails: UserDetails;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  country: string;
  profileImage: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Developer {
  id: string;
  name: string;
  logo: string;
  description: string;
  foundedYear?: number;
  projectsCount?: number;
  website?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  role?: string;
  company?: string;
  image?: string;
}

