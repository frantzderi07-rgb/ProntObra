import React from 'react';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  HardHat,
  Layers,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import { useNav, type Page } from '@/lib/nav';

const SALON_MODERNE_SRC =
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85';

interface PillarCard {
  badge: string;
  cta: string;
  target: Page;
  icon: React.ElementType;
  title: string;
  description: string;
}

const pillars: PillarCard[] = [
  {
    badge: 'Equipe técnica',
    cta: 'Explorar profissionais',
    target: { name: 'professionals' },
    icon: Users,
    title: 'Profissionais Qualificados',
    description:
      'Conecte-se a engenheiros, arquitetos, mestres de obra e especialistas prontos para assumir seu projeto.',
  },
  {
    badge: 'Obras em andamento',
    cta: 'Ver vagas abertas',
    target: { name: 'jobs' },
    icon: Briefcase,
    title: 'Vagas e Oportunidades',
    description:
      'Encontre obras ativas, frentes de trabalho e parcerias diretas com transparência e agilidade.',
  },
  {
    badge: 'Cálculo e gestão',
    cta: 'Acessar ferramentas',
    target: { name: 'tools' },
    icon: Wrench,
    title: 'Ferramentas e Planejamento',
    description:
      'Organize etapas, calcule necessidades e acompanhe o andamento da obra em um único lugar.',
  },
  {
    badge: 'Passo a passo',
    cta: 'Iniciar meu projeto',
    target: { name: 'learn' },
    icon: Layers,
    title: 'Da Primeira Busca à Entrega',
    description:
      'Acompanhe cada fase com clareza, do estudo inicial e contratação até o acabamento final.',
  },
];

export default function HomePage() {
  const { navigate } = useNav();

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-slate-900">
      {/* SECTION 1 : HÉRO EN 2 COLONNES SUR FOND CRÈME ARCHITECTURAL */}
      <section className="border-b border-stone-200/80 bg-[#FFFDF9]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:py-16 lg:px-8">
          {/* Colonne de gauche */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/90 bg-[#F3EDE2] px-3.5 py-1.5 text-xs font-semibold text-[#EA580C]">
              <HardHat size={15} className="text-[#EA580C]" />
              <span>Obra rápida, segura e sem complicação</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              Sua obra do início ao fim, com quem{' '}
              <span className="text-[#EA580C]">realmente entende.</span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Encontre profissionais, oportunidades e conhecimento para transformar seus planos em
              uma obra bem-feita.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate({ name: 'professionals' })}
                className="inline-flex items-center gap-2 rounded-full bg-[#EA580C] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#C2410C]"
              >
                Encontrar Profissionais <ArrowRight size={17} />
              </button>
              <button
                type="button"
                onClick={() => navigate({ name: 'jobs' })}
                className="inline-flex items-center gap-2 rounded-full border border-stone-300/90 bg-[#FAF7F2] px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-[#EA580C]/50 hover:bg-[#F3EDE2]"
              >
                Ver Vagas e Obras
              </button>
            </div>
          </div>

          {/* Colonne de droite : Salon moderne fini + 2 badges flottants */}
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-stone-200/90 bg-[#F3EDE2] shadow-xl">
              <img
                src={SALON_MODERNE_SRC}
                alt="Sala moderna com sofá em L, painel de madeira e cozinha integrada na OneClickObra"
                className="h-72 w-full object-cover sm:h-96 lg:h-[430px]"
              />

              {/* Badge flottant 1 : Perfis Verificados */}
              <div className="absolute left-4 top-5 inline-flex items-center gap-2.5 rounded-xl border border-stone-200/90 bg-[#FFFDF9]/95 px-3.5 py-2 text-left shadow-md backdrop-blur-sm sm:left-5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F3EDE2] text-slate-900">
                  <ShieldCheck size={16} />
                </span>
                <span className="text-xs font-semibold text-slate-900 sm:text-sm">
                  Perfis Verificados
                </span>
              </div>

              {/* Badge flottant 2 : Vagas e Obras Ativas */}
              <div className="absolute right-0 top-24 inline-flex items-center gap-2.5 rounded-l-xl border border-r-0 border-stone-200/90 bg-[#FFFDF9]/95 px-4 py-2.5 text-left shadow-md backdrop-blur-sm">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-100 text-[#EA580C]">
                  <Briefcase size={16} />
                </span>
                <span className="text-xs font-semibold text-slate-900 sm:text-sm">
                  Vagas e Obras Ativas
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 : UMA PLATAFORMA PARA CONSTRUIR JUNTO */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#EA580C] sm:text-sm">
            UMA PLATAFORMA PARA CONSTRUIR JUNTO
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            Da primeira busca à entrega da obra.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Reunimos clientes, profissionais e oportunidades da construção civil em um ambiente
            simples, confiável e feito para acompanhar cada decisão do projeto.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ badge, cta, target, icon: Icon, title, description }) => (
            <button
              key={title}
              type="button"
              onClick={() => navigate(target)}
              className="group flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-[#FFFDF9] p-6 text-left shadow-sm transition-all duration-200 hover:-translate-y-1.5 hover:border-[#EA580C] hover:bg-[#F3EDE2]/60 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100/80 text-[#EA580C] transition group-hover:bg-[#EA580C] group-hover:text-white">
                    <Icon size={22} />
                  </div>
                  <span className="rounded-full border border-stone-200/80 bg-[#FAF7F2] px-2.5 py-1 text-[11px] font-semibold text-slate-600 group-hover:border-orange-200 group-hover:text-[#EA580C]">
                    {badge}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-slate-900 transition group-hover:text-[#EA580C]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {description}
                </p>
              </div>

              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#EA580C]">
                <span>{cta}</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 sm:text-sm">
          <CheckCircle2 size={16} className="text-[#EA580C]" />
          <span>OneClickObra — Quem entende de obra, encontra na OneClickObra.</span>
        </div>
      </section>
    </div>
  );
}