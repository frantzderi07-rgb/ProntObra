import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpenCheck,
  Building2,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  FileCheck2,
  GraduationCap,
  Handshake,
  HardHat,
  HeartHandshake,
  LockKeyhole,
  Quote,
  ShieldCheck,
  Sparkles,
  Store,
  Target,
  UserRound,
  Users,
  X,
} from 'lucide-react';
import QuickVideos from '@/components/QuickVideos';
import PartnerRequestModal from '@/components/PartnerRequestModal';
import PageHero from '@/components/PageHero';
import { useNav } from '@/lib/nav';

interface PrincipleSlide {
  id: 'missao' | 'visao' | 'valores';
  title: string;
  tag: string;
  summary: string;
  icon: typeof Target;
  detailsTitle: string;
  detailsBody: string;
  pillars?: { title: string; text: string }[];
}

const PRINCIPLE_SLIDES: PrincipleSlide[] = [
  {
    id: 'missao',
    title: 'Missão',
    tag: 'Por que existimos',
    summary:
      'Valorizar quem constrói e aproximar profissionais, clientes e empresas com oportunidades acessíveis e relações transparentes.',
    icon: Target,
    detailsTitle: 'Combater a informalidade e gerar confiança em cada obra',
    detailsBody:
      'A OneClickObra nasceu para resolver duas dores reais do canteiro brasileiro: de um lado, clientes inseguros sem saber onde encontrar mão de obra qualificada e orçamentos claros; do outro, profissionais talentosos que dependiam apenas do boca a boca. Nossa missão é conectar quem precisa construir ou reformar com especialistas de confiança, oferecendo ferramentas práticas que formalizam orçamentos, organizam etapas e valorizam o trabalho bem-feito.',
  },
  {
    id: 'visao',
    title: 'Visão',
    tag: 'Onde queremos chegar',
    summary:
      'Ser a plataforma de referência nacional para encontrar talentos, desenvolver competências e realizar projetos com confiança.',
    icon: Eye,
    detailsTitle: 'O futuro da construção civil digital no Brasil',
    detailsBody:
      'Queremos construir o ecossistema nº 1 da construção civil no país — um ambiente onde cada etapa da obra, do primeiro cálculo de materiais e orçamento em PDF até o diário de obra e a entrega das chaves, aconteça com total transparência, previsibilidade e tecnologia acessível tanto no celular do profissional quanto no computador do cliente.',
  },
  {
    id: 'valores',
    title: 'Valores',
    tag: 'Nossos pilares',
    summary:
      'Respeito ao trabalhador, transparência, segurança, responsabilidade e qualificação contínua em cada etapa da construção.',
    icon: HeartHandshake,
    detailsTitle: 'Os 4 pilares que guiam a OneClickObra',
    detailsBody:
      'Cada funcionalidade da plataforma é desenhada para sustentar relações justas e duradouras entre quem contrata, quem executa e quem fornece:',
    pillars: [
      {
        title: 'Transparência nos orçamentos',
        text: 'Propostas discriminadas por etapa, quantidades e valores claros para evitar surpresas no meio da reforma.',
      },
      {
        title: 'Valorização do trabalhador da obra',
        text: 'Visibilidade profissional, crachá digital e ferramentas gratuitas para destacar a competência de quem faz acontecer.',
      },
      {
        title: 'Segurança nas contratações',
        text: 'Perfis com verificação de identidade, avaliações reais pós-obra e registros organizados de cada entrega.',
      },
      {
        title: 'Qualificação contínua',
        text: 'Conteúdos técnicos objetivos, normas práticas e emissão de selo digital para elevar o padrão do setor.',
      },
    ],
  },
];

interface PracticalStep {
  number: string;
  shortTitle: string;
  title: string;
  detail: string;
  icon: typeof UserRound;
  scenarioPerson: string;
  scenarioRole: string;
  scenarioText: string;
  scenarioOutcome: string;
}

const PRACTICAL_STEPS: PracticalStep[] = [
  {
    number: '01',
    shortTitle: 'Cliente solicita',
    title: 'Cliente ou empresa solicita',
    detail:
      'A necessidade da obra encontra o canal certo para buscar soluções e profissionais qualificados.',
    icon: UserRound,
    scenarioPerson: 'História real na prática',
    scenarioRole: 'Reforma Residencial • Cozinha',
    scenarioText:
      'João precisa reformar a cozinha, publica sua necessidade em 2 minutos e recebe propostas claras sem dor de cabeça.',
    scenarioOutcome:
      'Com escopo definido desde o início, ele compara profissionais verificados da sua cidade com tranquilidade.',
  },
  {
    number: '02',
    shortTitle: 'Profissional atende',
    title: 'Profissional atende',
    detail:
      'Talentos apresentam seu trabalho, recebem contatos diretos e transformam oportunidades em serviços.',
    icon: HardHat,
    scenarioPerson: 'História real na prática',
    scenarioRole: 'Profissional Verificado • Alvenaria e Revestimento',
    scenarioText:
      'Carlos, pedreiro e azulejista verificado, recebe o alerta, envia seu orçamento profissional em PDF gerado na plataforma e fecha o serviço.',
    scenarioOutcome:
      'A apresentação organizada passa credibilidade imediata e garante um acordo transparente para os dois lados.',
  },
  {
    number: '03',
    shortTitle: 'Loja parceira fornece',
    title: 'Loja parceira fornece',
    detail:
      'Marcas e fornecedores aproximam materiais e equipamentos certos de quem está construindo.',
    icon: Store,
    scenarioPerson: 'História real na prática',
    scenarioRole: 'Fornecimento Local • Materiais de Construção',
    scenarioText:
      'A loja parceira da região recebe a lista de materiais calculada na plataforma e entrega tudo direto no canteiro de obras.',
    scenarioOutcome:
      'Menos desperdício, agilidade na reposição e condições especiais para a comunidade OneClickObra.',
  },
];

interface TrustCardItem {
  id: 'selo' | 'avaliacoes' | 'capacitacao';
  icon: typeof ShieldCheck;
  title: string;
  detail: string;
  modalTag: string;
  modalHeadline: string;
  paragraphs: string[];
  highlights: string[];
  ctaLabel?: string;
}

const TRUST_CARDS: TrustCardItem[] = [
  {
    id: 'selo',
    icon: ShieldCheck,
    title: 'Selo OneClickObra',
    detail: 'Incentivo à verificação de perfis',
    modalTag: 'Confiança & Verificação',
    modalHeadline: 'Como funciona o Selo OneClickObra',
    paragraphs: [
      'O Selo OneClickObra identifica profissionais e empresas que passaram pela checagem de dados cadastrais, especialidades declaradas e histórico de atuação na plataforma.',
      'Clientes priorizam perfis verificados porque sabem com quem estão negociando antes mesmo do primeiro contato no WhatsApp, reduzindo riscos de desistências e retrabalhos.',
    ],
    highlights: [
      'Conferência de identidade, cidade de atendimento e informações de contato.',
      'Destaque visual nos resultados de busca e no Crachá Digital do profissional.',
      'Mais credibilidade para fechar orçamentos residenciais e comerciais.',
    ],
  },
  {
    id: 'avaliacoes',
    icon: Users,
    title: 'Avaliações Reais',
    detail: 'Experiências compartilhadas pela comunidade',
    modalTag: 'Reputação Verdadeira',
    modalHeadline: 'Notas e relatos de quem realmente contratou',
    paragraphs: [
      'Após cada obra ou serviço concluído, clientes podem registrar sua avaliação sobre pontualidade, acabamento, limpeza do canteiro e cumprimento do combinado.',
      'Esse histórico transparente constrói uma reputação sólida e protege os bons profissionais da concorrência desleal por preço baixo sem qualidade.',
    ],
    highlights: [
      'Comentários vinculados a serviços reais acompanhados na plataforma.',
      'Média de pontuação visível diretamente no cartão e na página do especialista.',
      'Reconhecimento contínuo para quem entrega dentro do prazo e do padrão técnico.',
    ],
  },
  {
    id: 'capacitacao',
    icon: Award,
    title: 'Capacitação Contínua',
    detail: 'Aprendizado para evoluir na profissão',
    modalTag: 'Evolução Técnica',
    modalHeadline: 'Conhecimento prático na área Aprender',
    paragraphs: [
      'A área Aprender reúne resumos técnicos objetivos, checklists de qualidade, boas práticas de orçamento e orientações de segurança no canteiro.',
      'Ao dominar normas e precificação correta, o profissional cobra de forma justa, evita prejuízos com perda de material e entrega obras com excelência.',
    ],
    highlights: [
      'Trilhas rápidas sobre alvenaria, instalações, impermeabilização e acabamento.',
      'Avaliações rápidas com emissão de Selo Digital OneClickObra.',
      'Guias práticos para estruturar propostas comerciais profissionais.',
    ],
    ctaLabel: 'Explorar área Aprender',
  },
];

const LGPD_RIGHTS = [
  {
    title: 'Acesso e confirmação',
    text: 'Você pode confirmar se tratamos seus dados e solicitar uma cópia das informações armazenadas.',
  },
  {
    title: 'Correção e atualização',
    text: 'Dados incompletos, inexatos ou desatualizados podem ser corrigidos a qualquer momento.',
  },
  {
    title: 'Eliminação e portabilidade',
    text: 'É possível solicitar a exclusão de dados tratados com base no consentimento ou sua portabilidade.',
  },
  {
    title: 'Segurança e finalidade',
    text: 'As informações são usadas exclusivamente para operar a plataforma, proteger contas e conectar participantes.',
  },
];

const PARTNER_PROFILES = [
  {
    id: 'Lojas de materiais',
    label: 'Lojas de materiais',
    icon: Store,
    pitch:
      'Receba demanda qualificada de quem já calculou quantidades e conecte seu estoque às obras da região.',
  },
  {
    id: 'Construtoras e imobiliárias',
    label: 'Construtoras e imobiliárias',
    icon: Building2,
    pitch:
      'Encontre equipes verificadas por especialidade e acelere manutenções, reformas e entregas técnicas.',
  },
  {
    id: 'Instituição de ensino',
    label: 'Instituições de ensino',
    icon: GraduationCap,
    pitch:
      'Aproxime alunos e recém-formados do mercado real da construção civil com capacitação e visibilidade.',
  },
] as const;

export default function AboutPage() {
  const { navigate } = useNav();

  // 1. Carrossel Missão, Visão e Valores
  const [activePrincipleIdx, setActivePrincipleIdx] = useState(0);
  const [expandedPrincipleId, setExpandedPrincipleId] = useState<string | null>('missao');
  const principleTouchStartX = useRef<number | null>(null);

  // 2. Guia Interativo em 3 Passos
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  // 3. Modal dos Cards de Confiança
  const [activeTrustModal, setActiveTrustModal] = useState<TrustCardItem | null>(null);

  // 4. Privacidade (LGPD)
  const [emailCopied, setEmailCopied] = useState(false);
  const [showLgpdRights, setShowLgpdRights] = useState(false);

  // 5. Banner Interativo de Parcerias
  const [selectedPartnerCategory, setSelectedPartnerCategory] = useState<string>(
    PARTNER_PROFILES[0].id
  );
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);

  useEffect(() => {
    if (!activeTrustModal) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveTrustModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTrustModal]);

  const currentPrinciple = PRINCIPLE_SLIDES[activePrincipleIdx];
  const currentStep = PRACTICAL_STEPS[activeStepIdx];
  const currentPartnerProfile =
    PARTNER_PROFILES.find((item) => item.id === selectedPartnerCategory) ?? PARTNER_PROFILES[0];

  const prevPrinciple = () => {
    setActivePrincipleIdx((prev) => (prev - 1 + PRINCIPLE_SLIDES.length) % PRINCIPLE_SLIDES.length);
  };

  const nextPrinciple = () => {
    setActivePrincipleIdx((prev) => (prev + 1) % PRINCIPLE_SLIDES.length);
  };

  const handlePrincipleTouchStart = (e: React.TouchEvent) => {
    principleTouchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handlePrincipleTouchEnd = (e: React.TouchEvent) => {
    if (principleTouchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? principleTouchStartX.current;
    const delta = principleTouchStartX.current - endX;
    if (Math.abs(delta) > 45) {
      if (delta > 0) nextPrinciple();
      else prevPrinciple();
    }
    principleTouchStartX.current = null;
  };

  const togglePrincipleDetails = (id: string) => {
    setExpandedPrincipleId((prev) => (prev === id ? null : id));
  };

  const handleCopyEmail = async () => {
    const email = 'OneClickObra@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      setEmailCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setEmailCopied(true);
    }
    window.setTimeout(() => setEmailCopied(false), 2400);
  };

  return (
    <div className="min-h-screen animate-fade-in bg-[#F7F5F0] text-slate-900">
      <PageHero
        section="about"
        badge="Sobre a OneClickObra"
        title="Quem entende de obra, encontra na OneClickObra."
        subtitle="Nascemos em 2026 para conectar pessoas e oportunidades na construção civil, com atuação em todo o Brasil."
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate({ name: 'partners' })}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D94E28] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#BF411F]"
            >
              <span>Conheça nossos parceiros</span>
              <ArrowRight size={17} />
            </button>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-200">
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
              Valorização profissional
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
              Conexões transparentes
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
              Qualificação contínua
            </span>
          </div>
        </div>
      </PageHero>

      {/* 1. Slides Interativos: Missão, Visão e Valores */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" aria-labelledby="purpose-title">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-wider text-[#D94E28]">
              Nosso propósito
            </p>
            <h2 id="purpose-title" className="mt-2 section-title">
              Construir confiança também faz parte da obra.
            </h2>
          </div>

          {/* Controles de navegação rápida (< > e abas) */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-full border border-stone-200 bg-[#FFFDF9] p-1 shadow-sm">
              {PRINCIPLE_SLIDES.map((item, idx) => {
                const active = activePrincipleIdx === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActivePrincipleIdx(idx)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      active
                        ? 'bg-[#D94E28] text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.title}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prevPrinciple}
                aria-label="Slide anterior"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-[#FFFDF9] text-slate-700 transition hover:border-[#D94E28] hover:text-[#D94E28]"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={nextPrinciple}
                aria-label="Próximo slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-[#FFFDF9] text-slate-700 transition hover:border-[#D94E28] hover:text-[#D94E28]"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Trilha do carrossel com suporte a swipe no celular */}
        <div
          className="mt-7 overflow-hidden rounded-3xl border border-stone-200/90 bg-[#FFFDF9] shadow-sm"
          onTouchStart={handlePrincipleTouchStart}
          onTouchEnd={handlePrincipleTouchEnd}
        >
          <div
            className="flex transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${activePrincipleIdx * 100}%)` }}
          >
            {PRINCIPLE_SLIDES.map((slide) => {
              const Icon = slide.icon;
              const isExpanded = expandedPrincipleId === slide.id;
              return (
                <article key={slide.id} className="w-full shrink-0 p-6 sm:p-8 lg:p-10">
                  <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                    <div className="max-w-3xl">
                      <div className="flex items-center gap-3">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D94E28]/10 text-[#D94E28]">
                          <Icon size={24} />
                        </span>
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-[#D94E28]">
                            {slide.tag}
                          </span>
                          <h3 className="font-display text-2xl font-extrabold text-navy-900">
                            {slide.title}
                          </h3>
                        </div>
                      </div>

                      <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                        {slide.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => togglePrincipleDetails(slide.id)}
                      aria-expanded={isExpanded}
                      className={`inline-flex shrink-0 items-center gap-2 self-start rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                        isExpanded
                          ? 'border-[#D94E28] bg-[#D94E28] text-white'
                          : 'border-stone-300 bg-[#FAF7F2] text-slate-800 hover:border-[#D94E28] hover:text-[#D94E28]'
                      }`}
                    >
                      <span>{isExpanded ? 'Ocultar detalhes' : 'Ler mais detalhes'}</span>
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {/* Painel expansível com conteúdo inspirador */}
                  {isExpanded && (
                    <div className="mt-6 rounded-2xl border border-stone-200/90 bg-[#FAF7F2] p-5 sm:p-6 animate-fade-in">
                      <h4 className="font-display text-lg font-bold text-navy-900">
                        {slide.detailsTitle}
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                        {slide.detailsBody}
                      </p>

                      {slide.pillars && (
                        <div className="mt-5 grid gap-3 sm:grid-cols-2">
                          {slide.pillars.map((pillar) => (
                            <div
                              key={pillar.title}
                              className="rounded-xl border border-stone-200/80 bg-[#FFFDF9] p-4"
                            >
                              <p className="flex items-center gap-2 text-sm font-bold text-navy-900">
                                <span className="h-2 w-2 rounded-full bg-[#D94E28]" />
                                {pillar.title}
                              </p>
                              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                                {pillar.text}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* Barra inferior do slide com indicadores clicáveis */}
          <div className="flex items-center justify-between border-t border-stone-200/80 bg-[#FAF7F2] px-6 py-3.5">
            <span className="text-xs font-semibold text-slate-500">
              {currentPrinciple.title} • {activePrincipleIdx + 1} de {PRINCIPLE_SLIDES.length}
            </span>
            <div className="flex items-center gap-2" aria-label="Indicadores de propósito">
              {PRINCIPLE_SLIDES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Ir para ${item.title}`}
                  onClick={() => setActivePrincipleIdx(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    activePrincipleIdx === idx ? 'w-8 bg-[#D94E28]' : 'w-2.5 bg-stone-300 hover:bg-stone-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Guia Interativo: Como a OneClickObra Funciona na Prática (3 Passos + Cenários) */}
      <section className="bg-white px-4 py-12 sm:px-6 lg:px-8" aria-labelledby="connection-steps-title">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-[#D94E28]">
              Um setor conectado
            </p>
            <h2 id="connection-steps-title" className="mt-2 section-title">
              Como a OneClickObra funciona na prática
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Clique em cada passo para ver um exemplo real de como a conexão acontece do pedido à entrega.
            </p>
          </div>

          {/* Passos clicáveis como slides interativos */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {PRACTICAL_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeStepIdx === idx;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  aria-pressed={isActive}
                  className={`group rounded-3xl border p-6 text-left transition duration-300 ${
                    isActive
                      ? '-translate-y-1 border-[#D94E28] bg-[#FAF7F2] shadow-lg ring-2 ring-[#D94E28]/15'
                      : 'border-stone-200/90 bg-[#F7F5F0]/70 shadow-sm hover:-translate-y-0.5 hover:border-[#D94E28]/50 hover:bg-[#FAF7F2]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-extrabold tracking-widest ${
                        isActive
                          ? 'bg-[#D94E28] text-white'
                          : 'bg-[#FFFDF9] text-[#D94E28] border border-stone-200'
                      }`}
                    >
                      PASSO {step.number}
                    </span>
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
                        isActive
                          ? 'bg-[#D94E28]/15 text-[#D94E28]'
                          : 'bg-white text-slate-700 group-hover:text-[#D94E28]'
                      }`}
                    >
                      <Icon size={22} />
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-navy-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.detail}</p>

                  <span
                    className={`mt-4 inline-flex items-center gap-1.5 text-xs font-bold ${
                      isActive ? 'text-[#D94E28]' : 'text-slate-500 group-hover:text-[#D94E28]'
                    }`}
                  >
                    <span>{isActive ? 'Cenário selecionado' : 'Ver exemplo prático'}</span>
                    <ArrowRight size={14} />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Painel dinâmico do cenário prático */}
          <div
            key={currentStep.number}
            className="mt-6 rounded-3xl border border-[#D94E28]/25 bg-gradient-to-br from-[#FAF7F2] to-[#FFFDF9] p-6 shadow-sm sm:p-8 animate-fade-in"
          >
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-[#D94E28] px-3 py-1 text-xs font-bold text-white">
                    Exemplo Passo {currentStep.number}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {currentStep.scenarioRole}
                  </span>
                </div>

                <blockquote className="mt-4 font-display text-lg font-bold leading-snug text-navy-900 sm:text-xl">
                  &ldquo;{currentStep.scenarioText}&rdquo;
                </blockquote>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {currentStep.scenarioOutcome}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2 self-start lg:self-center">
                <button
                  type="button"
                  onClick={() =>
                    setActiveStepIdx(
                      (prev) => (prev - 1 + PRACTICAL_STEPS.length) % PRACTICAL_STEPS.length
                    )
                  }
                  aria-label="Passo anterior"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-slate-700 transition hover:border-[#D94E28] hover:text-[#D94E28]"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveStepIdx((prev) => (prev + 1) % PRACTICAL_STEPS.length)
                  }
                  aria-label="Próximo passo"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-slate-800"
                >
                  <span>Próximo passo</span>
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4A. Destaque Editorial para Gestão & Administração (Frantz Derifond) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-stone-200 bg-[#FFFDF9] p-6 shadow-sm sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#D94E28]/10 blur-3xl"
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D94E28]/25 bg-[#D94E28]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#D94E28]">
                <Sparkles size={14} />
                <span>Gestão &amp; Administração</span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
                Tecnologia acessível e respeito a quem constrói.
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-600">
                A <strong className="text-navy-900">OneClickObra</strong> foi idealizada por{' '}
                <strong className="text-navy-900">Frantz Derifond</strong>, administrador e
                desenvolvedor de sistemas, com um propósito claro: transformar a rotina da
                construção civil por meio de software simples, confiável e próximo da realidade de
                pedreiros, eletricistas, engenheiros, clientes e lojistas.
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Cada ferramenta da plataforma — dos orçamentos em PDF ao diário de obra e ao selo
                de qualificação — nasce do compromisso de organizar processos sem burocracia e abrir
                portas reais de trabalho em todo o Brasil.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5 text-xs font-semibold text-slate-700">
                <span className="rounded-full border border-stone-200 bg-[#FAF7F2] px-3.5 py-1.5">
                  Idealização &amp; Sistemas: Frantz Derifond
                </span>
                <span className="rounded-full border border-stone-200 bg-[#FAF7F2] px-3.5 py-1.5">
                  Foco no canteiro real
                </span>
                <span className="rounded-full border border-stone-200 bg-[#FAF7F2] px-3.5 py-1.5">
                  Inovação com transparência
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-stone-200 bg-gradient-to-br from-slate-900 via-slate-900 to-zinc-900 p-6 text-white shadow-lg sm:p-8">
                <Quote size={28} className="text-[#D94E28]" />
                <p className="mt-4 font-display text-lg font-semibold leading-relaxed text-slate-100">
                  &ldquo;Quando unimos tecnologia descomplicada ao respeito por quem coloca a mão na
                  massa, toda a obra ganha em qualidade, prazo e dignidade.&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3.5 border-t border-white/10 pt-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D94E28] font-display text-sm font-extrabold text-white">
                    FD
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold text-white">Frantz Derifond</p>
                    <p className="text-xs text-slate-300">
                      Idealizador, Administrador &amp; Desenvolvedor • OneClickObra
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Cards Clicáveis com Modal + 4B. Bloco de Privacidade (LGPD) + 5. Banner Interativo de Parcerias */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 rounded-3xl border border-stone-200/80 bg-[#F3EDE2]/70 p-5 sm:grid-cols-3 sm:p-7">
          {TRUST_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setActiveTrustModal(card)}
                className="group flex flex-col justify-between rounded-2xl border border-stone-200/80 bg-[#FFFDF9] p-5 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#D94E28]/60 hover:shadow-md"
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D94E28]/10 text-[#D94E28] transition group-hover:bg-[#D94E28] group-hover:text-white">
                    <Icon size={21} />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-navy-900">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{card.detail}</p>
                  </div>
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#D94E28]">
                  <span>Clique para saber mais</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </button>
            );
          })}
        </div>

        {/* Privacidade (LGPD) com Copiar E-mail e Resumo Expansível */}
        <section
          className="mt-8 rounded-3xl border border-stone-200 bg-[#FFFDF9] p-6 shadow-sm sm:p-8"
          aria-labelledby="lgpd-title"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D94E28]/10 text-[#D94E28]">
              <LockKeyhole size={23} />
            </span>

            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 id="lgpd-title" className="font-display text-xl font-bold text-navy-900">
                  Privacidade e proteção de dados (LGPD)
                </h2>
                <span className="rounded-full border border-stone-200 bg-[#FAF7F2] px-3 py-1 text-[11px] font-bold text-slate-600">
                  Lei nº 13.709/2018
                </span>
              </div>

              <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-600">
                A OneClickObra trata os dados pessoais conforme a Lei Geral de Proteção de Dados
                (LGPD), utilizando as informações exclusivamente para operar a plataforma e conectar
                seus participantes com segurança. Para solicitar informações ou exercer seus
                direitos como titular, fale pelo e-mail{' '}
                <a
                  className="font-semibold text-[#D94E28] hover:underline"
                  href="mailto:OneClickObra@gmail.com?subject=Privacidade%20e%20dados%20pessoais"
                >
                  OneClickObra@gmail.com
                </a>
                .
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-[#FAF7F2] px-4 py-2 text-xs font-bold text-slate-800 transition hover:border-[#D94E28] hover:text-[#D94E28]"
                >
                  {emailCopied ? (
                    <>
                      <Check size={14} className="text-emerald-600" />
                      <span className="text-emerald-700">Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      <span>Copiar e-mail</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setShowLgpdRights((prev) => !prev)}
                  aria-expanded={showLgpdRights}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D94E28]/30 bg-[#D94E28]/10 px-4 py-2 text-xs font-bold text-[#D94E28] transition hover:bg-[#D94E28] hover:text-white"
                >
                  <FileCheck2 size={14} />
                  <span>
                    {showLgpdRights ? 'Ocultar resumo dos seus direitos' : 'Ler resumo dos seus direitos'}
                  </span>
                </button>
              </div>

              {showLgpdRights && (
                <div className="mt-5 grid gap-3 rounded-2xl border border-stone-200 bg-[#FAF7F2] p-4 sm:grid-cols-2 sm:p-5 animate-fade-in">
                  {LGPD_RIGHTS.map((right) => (
                    <div
                      key={right.title}
                      className="rounded-xl border border-stone-200/80 bg-[#FFFDF9] p-3.5"
                    >
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#D94E28]">
                        {right.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {right.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Banner de Parcerias Interativo */}
        <div className="mt-10 rounded-3xl border border-stone-200 bg-gradient-to-br from-[#FFFDF9] via-[#FAF7F2] to-[#F3EDE2] p-6 shadow-sm sm:p-9">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-[#D94E28]">
                <Handshake size={20} />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Parcerias Estratégicas
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-navy-900">
                Vamos construir novas oportunidades juntos?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Escolha seu perfil abaixo para personalizar o contato e falar diretamente com a
                administração da OneClickObra.
              </p>

              {/* Seletor interativo de perfil de parceiro */}
              <div className="mt-4 flex flex-wrap gap-2">
                {PARTNER_PROFILES.map((profile) => {
                  const Icon = profile.icon;
                  const active = selectedPartnerCategory === profile.id;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      onClick={() => setSelectedPartnerCategory(profile.id)}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition ${
                        active
                          ? 'border-[#D94E28] bg-[#D94E28] text-white shadow-sm'
                          : 'border-stone-300 bg-white text-slate-700 hover:border-[#D94E28]/60 hover:text-[#D94E28]'
                      }`}
                    >
                      <Icon size={14} />
                      <span>{profile.label}</span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 rounded-2xl border border-stone-200/80 bg-white/80 px-4 py-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                {currentPartnerProfile.pitch}
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:flex-col">
              <button
                type="button"
                onClick={() => setPartnerModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D94E28] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#BF411F]"
              >
                <Handshake size={18} />
                <span>Solicitar Parceria</span>
              </button>
              <button
                type="button"
                onClick={() => navigate({ name: 'partners' })}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-2.5 text-xs font-bold text-slate-800 transition hover:border-[#D94E28] hover:text-[#D94E28]"
              >
                <span>Ver planos e cotas</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Carrossel OneClickObra em Ação */}
      <QuickVideos />

      {/* Modal Informativo dos Cards de Confiança */}
      {activeTrustModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="trust-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setActiveTrustModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-stone-200 bg-[#FFFDF9] p-6 text-slate-900 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D94E28]/10 px-3 py-1 text-xs font-bold text-[#D94E28]">
                  <activeTrustModal.icon size={14} />
                  <span>{activeTrustModal.modalTag}</span>
                </span>
                <h3
                  id="trust-modal-title"
                  className="mt-3 font-display text-2xl font-extrabold text-navy-900"
                >
                  {activeTrustModal.modalHeadline}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveTrustModal(null)}
                aria-label="Fechar janela"
                className="rounded-xl p-2 text-slate-400 transition hover:bg-[#F3EDE2] hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
              {activeTrustModal.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-5 space-y-2 rounded-2xl border border-stone-200 bg-[#FAF7F2] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Principais benefícios
              </p>
              {activeTrustModal.highlights.map((item) => (
                <div key={item} className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  <Check size={15} className="mt-0.5 shrink-0 text-[#D94E28]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              {activeTrustModal.ctaLabel && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveTrustModal(null);
                    navigate({ name: 'learn' });
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D94E28] px-5 py-2 text-sm font-semibold text-[#D94E28] transition hover:bg-[#D94E28]/10"
                >
                  <BookOpenCheck size={16} />
                  <span>{activeTrustModal.ctaLabel}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setActiveTrustModal(null)}
                className="rounded-full bg-[#D94E28] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#BF411F]"
              >
                Entendi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Solicitação de Parceria pré-preenchido */}
      {partnerModalOpen && (
        <PartnerRequestModal
          initialCategory={selectedPartnerCategory}
          onClose={() => setPartnerModalOpen(false)}
        />
      )}
    </div>
  );
}
