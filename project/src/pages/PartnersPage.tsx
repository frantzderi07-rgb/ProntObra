import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BadgePercent,
  Building2,
  Check,
  Handshake,
  PackageCheck,
  Quote,
  Star,
  Store,
  Truck,
  Wrench,
} from 'lucide-react';
import PartnerRequestModal from '@/components/PartnerRequestModal';
import PageHero from '@/components/PageHero';

const FALLBACK_IMAGE =
  'https://unsplash.com';

const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
  event.currentTarget.onerror = null;
  event.currentTarget.src = FALLBACK_IMAGE;
};

const categories = [
  {
    title: 'Lojas de materiais',
    detail: 'Apresente materiais, soluções e condições para profissionais e clientes.',
    icon: Store,
    image: 'https://unsplash.com',
  },
  {
    title: 'Locadoras de equipamentos',
    detail: 'Divulgue andaimes, betoneiras, ferramentas e equipamentos para cada etapa.',
    icon: Wrench,
    image: 'https://unsplash.com',
  },
  {
    title: 'Construtoras e imobiliárias',
    detail: 'Destaque projetos, imóveis para venda ou locação e novas oportunidades.',
    icon: Truck,
    image: 'https://unsplash.com',
  },
];

const partnerSlides = [
  {
    category: 'Lojas de materiais',
    badge: '🏪 Lojas de Materiais',
    caption: 'Divulgue seu estoque, ofertas e catálogos para quem está construindo.',
    image: 'https://unsplash.com',
    fallback: FALLBACK_IMAGE,
    alt: 'Estoque de loja de materiais para construção',
  },
  {
    category: 'Locadoras de equipamentos',
    badge: '🚜 Locadoras de Equipamentos',
    caption: 'Aumente a locação de máquinas, andaimes e ferramentas na sua região.',
    image: 'https://unsplash.com',
    fallback: FALLBACK_IMAGE,
    alt: 'Equipamentos disponíveis para locação em uma obra',
  },
  {
    category: 'Construtoras e imobiliárias',
    badge: '🏢 Construtoras e Imobiliárias',
    caption: 'Conecte seus empreendimentos e obras a profissionais qualificados.',
    image: 'https://unsplash.com',
    fallback: FALLBACK_IMAGE,
    alt: 'Empreendimento imobiliário em construção',
  },
];

const brandBenefits = [
  {
    title: 'Mais visibilidade',
    detail: 'Apresente sua marca a quem planeja, executa e transforma obras.',
    image: 'https://unsplash.com',
    icon: Building2,
  },
  {
    title: 'Conexões relevantes',
    detail: 'Aproxime seus produtos e serviços dos profissionais da construção.',
    image: 'https://unsplash.com',
    icon: Handshake,
  },
  {
    title: 'Ofertas para a comunidade',
    detail: 'Compartilhe novidades, condições e benefícios com clientes e equipes.',
    image: 'https://unsplash.com',
    icon: BadgePercent,
  },
];

const catalogItems = [
  {
    title: 'Catálogo de materiais',
    detail: 'Apresente produtos e soluções para diferentes etapas da obra.',
    icon: PackageCheck,
    image: 'https://unsplash.com',
  },
  {
    title: 'Ofertas da semana',
    detail: 'Destaque condições especiais e novidades para a comunidade.',
    icon: BadgePercent,
    image: 'https://unsplash.com',
  },
  {
    title: 'Locação de máquinas e equipamentos',
    detail: 'Divulgue equipamentos disponíveis para cada tipo de serviço.',
    icon: Wrench,
    image: 'https://unsplash.com',
  },
];

const sponsorshipTiers = [
  {
    name: 'Bronze',
    subtitle: 'Ideal para começar sua presença digital na ProntObra.',
    badge: '',
    featured: false,
    originalPriceAnnual: null,
    priceAnnual: 'R$ 0',
    originalPriceMonthly: null,
    priceMonthly: 'R$ 0',
    billingNoteAnnual: 'Grátis / Básico para sempre',
    billingNoteMonthly: 'Grátis / Básico para sempre',
    ctaLabel: 'Começar Grátis',
    benefits: [
      'Presença fixa na Vitrine de Parceiros',
      'Perfil comercial completo',
      'Contato direto via WhatsApp / Catálogo',
      'Divulgação de até 2 ofertas por mês',
      'Até 5 produtos em destaque no catálogo',
      'Visibilidade padrão nas buscas',
      'Relatório mensal de cliques e visualizações',
    ],
  },
  {
    name: 'Ouro',
    subtitle: 'Visibilidade máxima e prioridade total na plataforma.',
    badge: 'Máximo Destaque',
    featured: true,
    originalPriceAnnual: 'De R$ 89,90',
    priceAnnual: 'R$ 39,90',
    originalPriceMonthly: 'De R$ 99,90',
    priceMonthly: 'R$ 49,90',
    billingNoteAnnual: '/ mês (cobrado anualmente)',
    billingNoteMonthly: '/ mês (cobrança mensal)',
    ctaLabel: 'Assinar Cota Ouro',
    benefits: [
      'Logo em destaque no Topo da Página Inicial',
      'Selo Oficial Parceiro Ouro',
      'Botão de contato direto em destaque (WhatsApp / Catálogo)',
      'Divulgação ilimitada e prioritária de ofertas',
      'Produtos ilimitados no catálogo',
      'Máxima prioridade nas buscas de materiais',
      'Indicação em orçamentos em toda a plataforma',
      'Acesso antecipado (VIP) a pedidos de grandes obras',
      'Relatório em tempo real + Suporte VIP dedicado',
      '4 postagens por mês + Stories nas redes sociais ProntObra',
    ],
  },
  {
    name: 'Prata',
    subtitle: 'Para lojas e serviços que querem crescer na região.',
    badge: '',
    featured: false,
    originalPriceAnnual: 'De R$ 49,90',
    priceAnnual: 'R$ 19,90',
    originalPriceMonthly: 'De R$ 59,90',
    priceMonthly: 'R$ 29,90',
    billingNoteAnnual: '/ mês (cobrado anualmente)',
    billingNoteMonthly: '/ mês (cobrança mensal)',
    ctaLabel: 'Assinar Cota Prata',
    benefits: [
      'Destaque na categoria da loja',
      'Selo Parceiro Verificado',
      'Link direto para WhatsApp / Catálogo',
      'Divulgação de até 10 ofertas por mês',
      'Até 20 produtos em destaque no catálogo',
      'Prioridade média nas buscas de materiais',
      'Indicação em orçamentos na região da loja',
      'Acesso a pedidos de grandes obras',
      'Relatório semanal completo',
      '1 postagem por mês nas redes sociais ProntObra',
    ],
  },
];

const testimonials = [
  {
    name: 'Carlos Eduardo Mendes',
    role: 'Diretor • Casa & Obra Materiais',
    segment: 'Loja de Materiais',
    avatar: 'https://unsplash.com',
    quote:
      'Desde que entramos na Cota Ouro, recebemos pedidos de orçamento direto no WhatsApp todos os dias de mestres de obras da nossa região.',
  },
  {
    name: 'Fernanda Vasconcelos',
    role: 'Engenheira Civil • FV Projetos & Obras',
    segment: 'Engenharia Civil',
    avatar: 'https://unsplash.com',
    quote:
      'A plataforma facilitou muito nossa cotação de fornecedores locais e aumentou nossa visibilidade para novos clientes residenciais.',
  },
  {
    name: 'Roberto Nascimento',
    role: 'Sócio • RN Locações & Andaimes',
    segment: 'Locadora de Equipamentos',
    avatar: 'https://unsplash.com',
    quote:
      'Com a Cota Prata conseguimos girar nosso estoque de betoneiras e andaimes muito mais rápido. O retorno veio já nas primeiras semanas.',
  },
];

export default function PartnersPage() {
  const [request, setRequest] = useState<{ category: string; tier: string } | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [billingCycle, setBillingCycle] = useState<'annual' | 'monthly'>('annual');

  const openRequest = (category = '', tier = '') => setRequest({ category, tier });

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setActiveSlide((current) => (current + 1) % partnerSlides.length);
    }, 3500);
    return () => window.clearTimeout(timeoutId);
  }, [activeSlide]);

  return (
    <div className="min-h-screen animate-fade-in bg-[#F8F9FA]">
      <style>{`
        @keyframes partnerKenBurns {
          from { transform: scale(1); }
          to { transform: scale(1.12); }
        }
        .partner-carousel-kenburns {
          animation: partnerKenBurns 3.5s ease-out both;
        }
        @media (prefers-reduced-motion: reduce) {
          .partner-carousel-kenburns { animation: none; }
        }
      `}</style>

      {/* HERO COM CARROSSEL */}
      <PageHero
        pageLabel="Parceiros"
        eyebrow="Programa de Parcerias"
        icon={Handshake}
        title="Sua marca ao lado de quem constrói."
        description="Aproxime sua marca de profissionais, clientes e empresas que movimentam a construção civil em todo o Brasil."
        actions={
          <button
            type="button"
            onClick={() => document.getElementById('cotas')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D95D24] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#C24E1B]"
          >
            Ver planos de lançamento <ArrowRight size={17} />
          </button>
        }
        visual={
          <div className="relative h-[300px] w-full bg-navy-900 sm:h-[390px]">
            {partnerSlides.map((slide, index) => {
              const isActive = activeSlide === index;
              return (
