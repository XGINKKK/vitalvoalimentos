import {
  Building,
  CalendarCheck,
  ClipboardList,
  Cookie,
  MessageSquareHeart,
  Package,
  PartyPopper,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Truck,
  UtensilsCrossed,
} from 'lucide-react';
import type {
  CompanyInfo,
  FinalCTAContent,
  HeroContent,
  HowItWorksStep,
  NavLink,
  ProcessingServiceContent,
  ProductLineItem,
  SeoInfo,
  SocialProofContent,
  WhoWeServeItem,
  DifferentialItem,
} from './types';

export const company: CompanyInfo = {
  name: 'Vitalvo Alimentos',
  cnpj: '00.000.000/0001-00',
  address: 'Navegantes, Santa Catarina, Brasil',
  email: 'comercial@vitalvo.com.br',
  phone: '(47) 99962-7016',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5547999627016',
};

export const seo: SeoInfo = {
  title: 'Vitalvo Alimentos | Fornecedora B2B em Panificação, Confeitaria e Food Service em Navegantes, SC',
  description: 'Distribuição B2B de itens de panificação, confeitaria seca e molhada, molhos e soluções para buffets e refeitórios. Atendemos operações profissionais em Navegantes/SC e região. Fracionamento e processamento com padrão e rastreabilidade.',
  keywords: 'distribuição B2B alimentos, panificação, confeitaria, molhos, food service, fracionamento, Navegantes, Santa Catarina',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://vitalvo-b2b.web.app',
};

export const navLinks: NavLink[] = [
  { label: 'Quem Atendemos', href: '#quem-atendemos' },
  { label: 'Linhas', href: '#linhas' },
  { label: 'Serviço', href: '#servico' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Contato', href: '#contato' },
];

export const hero: HeroContent = {
  title: 'Soluções B2B em Panificação, Confeitaria e Food Service',
  subtitle: 'Fornecemos itens de panificação, confeitaria (seca e molhada), molhos e soluções para buffets e refeitórios. Vendemos para revenda e operações profissionais.',
  ctas: [
    { label: 'Falar no WhatsApp', type: 'whatsapp', href: '' },
    { label: 'Solicitar Orçamento', type: 'form', href: '#contato' },
  ],
};

export const whoWeServe: WhoWeServeItem[] = [
  { icon: Cookie, title: 'Padarias', description: 'Mix completo para produção e revenda.' },
  { icon: ShoppingCart, title: 'Supermercados', description: 'Linhas para padaria interna e gôndola.' },
  { icon: UtensilsCrossed, title: 'Buffets', description: 'Ingredientes e molhos para alto volume.' },
  { icon: PartyPopper, title: 'Empresas de Eventos', description: 'Soluções ágeis para demandas sazonais.' },
  { icon: Building, title: 'Refeitórios Corporativos', description: 'Padronização e logística recorrente.' },
];

export const productLines: ProductLineItem[] = [
  { title: 'Itens de Panificação', items: ['Farinhas', 'Pré-misturas', 'Fermentos', 'Melhoradores', 'Coberturas'] },
  { title: 'Confeitaria Seca', items: ['Chocolates', 'Granulados', 'Confeitos', 'Massas secas', 'Bases'] },
  { title: 'Confeitaria Molhada', items: ['Recheios', 'Caldas', 'Coberturas', 'Cremes', 'Pastas'] },
  { title: 'Molhos', items: ['Molhos prontos', 'Bases para food service'] },
  { title: 'Buffet/Food Service', items: ['Ingredientes', 'Embalagens de alto giro'] },
];

export const processingService: ProcessingServiceContent = {
  title: 'Fracionamento e Processamento de Alimentos',
  bullets: [
    'Fracionamento com padrão e rastreabilidade',
    'Rotulagem conforme normas',
    'Redução de perdas e ganho operacional',
    'Atendimento sob medida por volume',
  ],
};

export const differentials: DifferentialItem[] = [
  { icon: ShieldCheck, title: 'Qualidade e Regularização', description: 'Processos alinhados às normas sanitárias.' },
  { icon: Package, title: 'Variedade e Disponibilidade', description: 'Portfólio amplo com abastecimento constante.' },
  { icon: Truck, title: 'Logística Ágil', description: 'Entrega programada e previsível.' },
  { icon: MessageSquareHeart, title: 'Atendimento Consultivo', description: 'Suporte na definição do mix ideal.' },
];

export const howItWorks: HowItWorksStep[] = [
  { icon: ClipboardList, title: '1. Solicite uma Proposta', description: 'Informe seu segmento e volume.' },
  { icon: Sparkles, title: '2. Curadoria do Mix', description: 'Sugerimos combinações para sua operação.' },
  { icon: CalendarCheck, title: '3. Entrega Programada', description: 'Fornecimento recorrente conforme necessidade.' },
];

export const socialProof: SocialProofContent = {
  title: 'Empresas que confiam na Vitalvo',
  logos: [], // Hide section if empty
  testimonials: [],
};

export const finalCTA: FinalCTAContent = {
  title: 'Pronto para otimizar seu abastecimento?',
  subtitle: 'Fale com nosso time comercial e receba uma proposta sob medida.',
  buttons: [
    { label: 'Falar no WhatsApp', type: 'whatsapp', href: '' },
    { label: 'Solicitar Orçamento', type: 'form', href: '#contato' },
  ],
};
