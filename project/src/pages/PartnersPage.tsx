import React, { useState, useEffect } from 'react';
import {
  Check,
  Sparkles,
  ShieldCheck,
  Award,
  Building2,
  Wrench,
  Store,
  ArrowRight,
  Star,
} from 'lucide-react';
import PartnerRequestModal from '../components/PartnerRequestModal';

interface PlanTier {
  name: string;
  subtitle: string;
  badge: string;
  featured: boolean;
  originalPriceAnnual?: string;
  priceAnnual: string;
  originalPriceMonthly?: string;
  priceMonthly: string;
  billingNoteAnnual: string;
  billingNoteMonthly: string;
  ctaLabel: string;
  benefits: string[];
}

const partnerSlides = [
  {
    title: 'Lojas de materiais',
    description: 'Conecte sua loja a profissionais e clientes que estão comprando agora na sua região.',
    icon: Store,
  },
  {
    title: 'Locadoras de equipamentos',
    description: 'Aumente o giro de betoneiras, andaimes e ferramentas para obras em andamento.',
    icon: Wrench,
  },
  {
    title: 'Construtoras e imobiliárias',
    description: 'Fortaleça sua marca institucional e encontre mão de obra qualificada.',
    icon: Building2,
  },
];

const sponsorshipTiers: PlanTier[] = [
  {
    name: 'Bronze',
    subtitle: 'Ideal para começar a divulgar sua marca na plataforma',
    badge: '',
    featured: false,
    priceAnnual: 'R$ 0',
    priceMonthly: 'R$ 0',
    billingNoteAnnual: 'Grátis para sempre (Plano Básico)',
    billingNoteMonthly: 'Grátis para sempre (Plano Básico)',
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
    name: 'Prata',
    subtitle: 'Para lojas e serviços que querem crescer na sua região',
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
      '1 postagem por mês nas redes sociais OneClickObra',
    ],
  },
  {
    name: 'Ouro',
    subtitle: 'Visibilidade máxima e prioridade total na plataforma',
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
      '4 postagens por mês + Stories nas redes sociais OneClickObra',
    ],
  },
];

const testimonials = [
  {
    name: 'Carlos Eduardo',
    role: 'Diretor • Casa & Construção Central',
    quote:
      'Com a Cota Ouro, nossa loja passou a receber pedidos de orçamento direto no WhatsApp todos os dias. O retorno superou o investimento logo na primeira semana.',
  },
  {
    name: 'Fernanda Alves',
    role: 'Gerente Comercial • LocaObra Equipamentos',
    quote:
      'Com a Cota Prata conseguimos girar nosso estoque de betoneiras e andaimes com muito mais rapidez. A visibilidade regional funciona de verdade.',
  },
  {
    name: 'Roberto Mendes',
    role: 'Engenheiro Civil • RM Engenharia',
    quote:
      'Ter o selo de parceiro verificado na OneClickObra passa muita credibilidade para quem está começando uma obra e busca fornecedores sérios.',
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
    <div className="min-h-screen animate-fade-in bg-[#F8F9FA] text-slate-900">
      <section className="mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5 text-xs font-semibold text-orange-700">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Oferta Especial de Lançamento — Condições exclusivas para parceiros fundadores</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Uma parceria no tamanho da sua marca.
          </h1>

          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Escolha a cota ideal para destacar sua loja ou serviço na OneClickObra e garanta valores promocionais.
          </p>

          <div className="mt-8 inline-flex items-center rounded-full border border-slate-200 bg-white p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                billingCycle === 'monthly'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Mensal
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('annual')}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition ${
                billingCycle === 'annual'
                  ? 'bg-orange-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>Anual</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                  billingCycle === 'annual'
                    ? 'bg-white/20 text-white'
                    : 'bg-emerald-100 text-emerald-700'
                }`}
              >
                Economize até 55%
              </span>
            </button>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-stretch">
          {sponsorshipTiers.map((tier) => {
            const originalPrice =
              billingCycle === 'annual' ? tier.originalPriceAnnual : tier.originalPriceMonthly;
            const currentPrice = billingCycle === 'annual' ? tier.priceAnnual : tier.priceMonthly;
            const billingNote =
              billingCycle === 'annual' ? tier.billingNoteAnnual : tier.billingNoteMonthly;

            return (
              <article
                key={tier.name}
                className={`relative flex flex-col justify-between rounded-2xl bg-white p-8 transition-all duration-200 ${
                  tier.featured
                    ? 'border-2 border-orange-500 shadow-xl lg:-translate-y-2'
                    : 'border border-slate-200 shadow-sm hover:shadow-md'
                }`}
              >
                {tier.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-orange-600 px-4 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-sm">
                      <Award className="h-3.5 w-3.5" />
                      {tier.badge}
                    </span>
                  </div>
                )}

                <div>
                  <div className="text-center">
                    <h2 className="text-2xl font-bold text-slate-900">Cota {tier.name}</h2>
                    <p className="mt-2 min-h-[40px] text-sm text-slate-500">{tier.subtitle}</p>
                  </div>

                  <div className="mt-6 border-y border-slate-100 py-6 text-center">
                    {originalPrice ? (
                      <p className="text-xs font-medium text-slate-400 line-through">{originalPrice}</p>
                    ) : (
                      <p className="text-xs font-medium text-transparent select-none">—</p>
                    )}
                    <div className="mt-1 flex items-baseline justify-center gap-1">
                      <span className="text-4xl font-extrabold tracking-tight text-slate-900">
                        {currentPrice}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{billingNote}</p>
                  </div>

                  <ul className="mt-6 space-y-3.5 text-sm text-slate-700">
                    {tier.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                          <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                        </span>
                        <span className="leading-snug">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <button
                    type="button"
                    onClick={() => openRequest('', tier.name)}
                    className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition ${
                      tier.featured
                        ? 'bg-orange-600 text-white shadow-md hover:bg-orange-700'
                        : 'border-2 border-orange-600 bg-white text-orange-600 hover:bg-orange-50'
                    }`}
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section className="border-t border-slate-200/80 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
              Para quem é a OneClickObra
            </span>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Segmentos que mais crescem na plataforma
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {partnerSlides.map((slide, index) => {
              const IconComponent = slide.icon;
              const isHighlighted = index === activeSlide;

              return (
                <div
                  key={slide.title}
                  className={`rounded-2xl border p-6 transition-all ${
                    isHighlighted
                      ? 'border-orange-300 bg-orange-50/40 shadow-sm'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">{slide.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{slide.description}</p>
                  <button
                    type="button"
                    onClick={() => openRequest(slide.title, '')}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 hover:text-orange-700"
                  >
                    <span>Quero divulgar neste segmento</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200/80 bg-[#F8F9FA] py-20 pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
              <ShieldCheck className="h-4 w-4" />
              <span>Prova Social</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Depoimentos de quem já é parceiro OneClickObra
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Veja como empresas e profissionais estão gerando negócios todos os dias.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">“{item.quote}”</p>
                </div>
                <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {request && (
        <PartnerRequestModal
          initialCategory={request.category}
          initialTier={request.tier}
          onClose={() => setRequest(null)}
        />
      )}
    </div>
  );
}
