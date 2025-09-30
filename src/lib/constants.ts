import type {
  CompanyInfo,
  HeroContent,
  NavLink,
  SeoInfo,
} from './types';

export const company: CompanyInfo = {
  name: 'Vitalvo Alimentos',
  cnpj: 'XX.XXX.XXX/0001-XX',
  address: 'Navegantes, Santa Catarina, Brasil',
  email: 'adm@vitalvo.com.br',
  phone: '47 99962-7016',
  whatsappNumber: '5547999627016',
};

export const seo: SeoInfo = {
  title: 'Vitalvo Alimentos | O Sabor que Abraça',
  description:
    'Alimentos congelados direto da fábrica para o seu negócio em Navegantes e região. Qualidade e praticidade para padarias, supermercados, buffets e mais.',
  keywords:
    'alimentos congelados, fábrica de alimentos, food service, panificação, confeitaria, navegantes, santa catarina',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://vitalvo-b2b.web.app',
};

export const navLinks: NavLink[] = [
  { label: 'Quem Somos', href: '#quem-somos' },
  { label: 'Produtos', href: '#produtos' },
  { label: 'Clientes', href: '#clientes' },
  { label: 'Como Chegar', href: '#como-chegar' },
  { label: 'Contato', href: '#contato' },
];

export const hero: HeroContent = {
  title: 'Vitalvo Alimentos',
  headline: 'O Sabor que Abraça',
  subtitle:
    'Alimentos congelados direto da fábrica para o seu negócio.',
  ctas: [
    { label: 'Quero comprar da Vitalvo', type: 'whatsapp', href: '47 99962-7016' },
  ],
};
