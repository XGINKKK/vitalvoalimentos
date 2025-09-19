import type { LucideIcon } from 'lucide-react';

export type NavLink = {
  label: string;
  href: string;
};

export type Cta = {
  label: string;
  type: 'whatsapp' | 'form';
  href: string;
};

export type HeroContent = {
  title: string;
  subtitle: string;
  ctas: Cta[];
};

export type WhoWeServeItem = {
  icon: LucideIcon;
  title: string;
  features: string[];
};

export type ProductLineItem = {
  title: string;
  items: string[];
};

export type ProcessingServiceContent = {
  title: string;
  bullets: string[];
};

export type DifferentialItem = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type HowItWorksStep = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  company: string;
};

export type SocialProofContent = {
  title: string;
  logos: { src: string; alt: string }[];
  testimonials: Testimonial[];
};

export type FinalCTAContent = {
  title: string;
  subtitle: string;
  buttons: Cta[];
};

export type CompanyInfo = {
  name: string;
  cnpj: string;
  address: string;
  email: string;
  phone: string;
  whatsappNumber: string;
};

export type SeoInfo = {
  title: string;
  description: string;
  keywords: string;
  url: string;
};
