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
import { useNav } from '@/lib/nav';

// Remplacez par votre import ou URL locale d'origine si souhaité :
// import salonModerneImg from '@/assets/salon-moderne.jpg';
const SALON_MODERNE_SRC =
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85';

const pillars = [
  {
    icon: Users,
    title: 'Profissionais Qualificados',
    description:
      'Conecte-se a engenheiros, arquitetos, mestres de obra e especialistas prontos para assumir seu projeto.',
  },
  {
    icon: Briefcase,
    title: 'Vagas e Oportunidades',
    description:
      'Encontre obras ativas, frentes de trabalho e parcerias diretas com transparência e agilidade.',
  },
  {
    icon: Wrench,
    title: 'Ferramentas e Planejamento',
    description:
      'Organize etapas, calcule necessidades e acompanhe o andamento da obra em um único lugar.',
  },
  {
    icon: Layers,
    title: 'Da Primeira Busca à Entrega',
    description:
      'Acompanhe cada fase com clareza, do estudo inicial e contratação até o acabamento final.',
  },
];

export default function HomePage() {
  const { navigate } = useNav();

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      {/* SECTION 1 : HÉRO EN 2 COLONNES SUR FOND CLAIR */}
      <section className="border-b border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:py-16 lg:px-8">
          {/* Colonne de gauche */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1.5 text-xs font-semibold text-[#D95D24]">
              <HardHat size={15} className="text-[#D95D24]" />
              <span>Obra rápida, segura e sem complicação</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              Sua obra do início ao fim, com quem{' '}
              <span className="text-[#D95D24]">realmente entende.</span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
              Encontre profissionais, oportunidades e conhecimento para transformar seus planos em
              uma obra bem-feita.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate({ name: 'professionals' })}
                className="inline-flex items-center gap-2 rounded-full bg-[#D95D24] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#C24E1B]"
              >
                Encontrar Profissionais <ArrowRight size={17} />
              </button>
              <button
                type="button"
                onClick={() => navigate({ name: 'jobs' })}
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-800 transition hover:bg-stone-100"
              >
                Ver Vagas e Obras
              </button>
            </div>
          </div>

          {/* Colonne de droite : Salon moderne fini + 2 badges flottants */}
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 shadow-xl">
              <img
                src={SALON_MODERNE_SRC}
                alt="Sala moderna com sofá em L, painel de madeira e cozinha integrada na OneClickObra"
                className="h-72 w-full object-cover sm:h-96 lg:h-[430px]"
              />

              {/* Badge flottant 1 : Perfis Verificados */}
              <div className="absolute left-4 top-5 inline-flex items-center gap-2.5 rounded-xl border border-stone-200/90 bg-white/95 px-3.5 py-2 text-left shadow-md backdrop-blur-sm sm:left-5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-stone-100 text-stone-800">
                  <ShieldCheck size={16} />
                </span>
                <span className="text-xs font-semibold text-slate-900 sm:text-sm">
                  Perfis Verificados
                </span>
              </div>

              {/* Badge flottant 2 : Vagas e Obras Ativas */}
              <div className="absolute right-0 top-24 inline-flex items-center gap-2.5 rounded-l-xl border border-r-0 border-stone-200/90 bg-white/95 px-4 py-2.5 text-left shadow-md backdrop-blur-sm">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-50 text-[#D95D24]">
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
          <p className="text-xs font-bold uppercase tracking-widest text-[#D95D24] sm:text-sm">
            UMA PLATAFORMA PARA CONSTRUIR JUNTO
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            Da primeira busca à entrega da obra.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
            Reunimos clientes, profissionais e oportunidades da construção civil em um ambiente
            simples, confiável e feito para acompanhar cada decisão do projeto.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-[#D95D24]">
                <Icon size={22} />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{description}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2 text-xs font-medium text-stone-500 sm:text-sm">
          <CheckCircle2 size={16} className="text-[#D95D24]" />
          <span>OneClickObra — Quem entende de obra, encontra na OneClickObra.</span>
        </div>
      </section>
    </div>
  );
}