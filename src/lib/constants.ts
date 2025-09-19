import {
  Building,
  CalendarCheck,
  ClipboardList,
  Cookie,
  HeartHandshake,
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
  cnpj: 'XX.XXX.XXX/0001-XX',
  address: 'Navegantes, Santa Catarina, Brasil',
  email: 'comercial@vitalvoalimentos.com.br',
  phone: '(47) 99962-7016', // Matched to whatsappNumber
  whatsappNumber: '5547999627016',
};

export const seo: SeoInfo = {
  title: 'Vitalvo Alimentos | Fornecedor B2B para Food Service',
  description:
    'Economia de até 30% em compras para panificação, confeitaria e food service. Atendemos padarias, supermercados, buffets e refeitórios com mais de 2.000 produtos e entrega em 24h.',
  keywords:
    'distribuição B2B alimentos, food service, panificação, confeitaria, fornecedor B2B, economia, entrega rápida',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://vitalvo-b2b.web.app',
};

export const navLinks: NavLink[] = [
  { label: 'Quem Atendemos', href: '#quem-atendemos' },
  { label: 'Produtos', href: '#linhas' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Depoimentos', href: '#clientes' },
  { label: 'Contato', href: '#contato' },
];

export const hero: HeroContent = {
  title: 'Aumente sua Lucratividade com o Parceiro Certo em Food Service',
  subtitle:
    'Economia de até 30% em compras direto da indústria | Entrega em 24h | +500 clientes atendidos. Fornecemos mais de 2.000 produtos essenciais para panificação, confeitaria e food service.',
  ctas: [
    { label: 'Solicitar Catálogo Grátis', type: 'form', href: '#contato' },
    { label: 'Falar com Consultor Agora', type: 'whatsapp', href: '' },
  ],
};

export const whoWeServe: WhoWeServeItem[] = [
  {
    icon: Cookie,
    title: 'Padarias e Confeitarias',
    description: '✓ Mix completo com +800 itens ✓ Treinamento gratuito ✓ Condições especiais',
  },
  {
    icon: ShoppingCart,
    title: 'Supermercados',
    description: '✓ Produtos com giro garantido ✓ Apoio em merchandising ✓ Reposição automática',
  },
  {
    icon: PartyPopper,
    title: 'Buffets e Eventos',
    description: '✓ Volumes flexíveis ✓ Entrega expressa ✓ Crédito facilitado',
  },
  {
    icon: Building,
    title: 'Refeitórios Corporativos',
    description: '✓ Contratos com preço fixo ✓ Pedidos automatizados ✓ Relatórios de consumo',
  },
];

export const productLines: ProductLineItem[] = [
  {
    title: 'Panificação Profissional',
    items: [
      'Farinhas especiais',
      'Pré-misturas importadas',
      'Fermentos naturais',
      'Melhoradores enzimáticos',
      'Coberturas artesanais',
    ],
  },
  {
    title: 'Confeitaria de Alta Performance',
    items: [
      'Chocolates belgas e nacionais',
      'Recheios prontos e bases',
      'Caldas e geleias premium',
      'Cremes especiais',
      'Pastas saborizantes',
    ],
  },
  {
    title: 'Food Service Completo',
    items: [
      'Molhos gourmet e tradicionais',
      'Temperos e condimentos',
      'Produtos porcionados',
      'Embalagens profissionais',
      'Ingredientes funcionais',
    ],
  },
];

export const processingService: ProcessingServiceContent = {
  title: 'Serviço Exclusivo: Fracionamento Industrial',
  bullets: [
    'Produtos fracionados na medida certa',
    'Rotulagem personalizada com sua marca',
    'Certificações sanitárias completas',
    'Redução de até 40% em perdas',
    'Pedido mínimo acessível',
  ],
};

export const differentials: DifferentialItem[] = [
  {
    icon: ShieldCheck,
    title: 'Qualidade Certificada',
    description: 'Produtos com rastreabilidade total e selos ANVISA, ISO 9001.',
  },
  {
    icon: Truck,
    title: 'Entrega Ultrarrápida',
    description: 'Logística própria para entregar seu pedido em até 24 horas na região.',
  },
  {
    icon: MessageSquareHeart,
    title: 'Consultoria Gratuita',
    description: 'Nosso time de especialistas analisa seu mix e sugere melhorias sem custo.',
  },
  {
    icon: HeartHandshake,
    title: 'Preço Justo Garantido',
    description: 'Cobrimos ofertas da concorrência para garantir sua economia.',
  },
];

export const howItWorks: HowItWorksStep[] = [
  {
    icon: ClipboardList,
    title: '1. Contato Rápido',
    description: 'Fale conosco pelo WhatsApp ou formulário em menos de 30 segundos.',
  },
  {
    icon: Sparkles,
    title: '2. Proposta em 2 Horas',
    description: 'Analisamos seu negócio e enviamos uma proposta personalizada.',
  },
  {
    icon: CalendarCheck,
    title: '3. Entrega Programada',
    description: 'Receba seus produtos com agilidade e sem burocracia.',
  },
];

export const socialProof: SocialProofContent = {
  title: 'Por que +500 Empresas Escolhem a Vitalvo?',
  logos: [],
  testimonials: [
    {
      quote:
        'Reduzi 25% dos custos comprando direto com a Vitalvo. O atendimento personalizado fez toda a diferença.',
      name: 'João Silva',
      company: 'Padaria Pão Dourado',
    },
  ],
};

export const finalCTA: FinalCTAContent = {
  title: 'Fale com um Especialista Agora',
  subtitle:
    'Atendimento imediato de Segunda a Sábado para tirar suas dúvidas e montar seu pedido.',
  buttons: [
    { label: 'Iniciar Conversa no WhatsApp', type: 'whatsapp', href: '' },
    { label: 'Solicitar Visita Comercial', type: 'form', href: '#contato' },
  ],
};