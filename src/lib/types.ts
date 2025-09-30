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
  headline: string;
  subtitle: string;
  ctas: Cta[];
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
