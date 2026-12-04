import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNav } from '@/lib/nav';

export interface PageHeroProps {
  badge?: string;
  title?: string;
  subtitle?: string;
  section?: string;
  imageUrl?: string;
  imageAlt?: string;
  backLabel?: string;
  onBack?: () => void;
  children?: React.ReactNode;
}

interface SectionVisual {
  tag: string;
  alt: string;
  src: string;
}

const SECTION_VISUALS: Record<string, SectionVisual> = {
  professionals: {
    tag: 'Profissionais',
    alt: 'Engenheiro e especialista analisando projeto de construção civil',
    src: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85',
  },
  jobs: {
    tag: 'Vagas & Obras',
    alt: 'Andamento de obra moderna com estrutura e acabamento',
    src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=85',
  },
  tools: {
    tag: 'Ferramentas',
    alt: 'Ferramentas profissionais, nível e projeto técnico sobre bancada de obra',
    src: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=85',
  },
  learn: {
    tag: 'Aprender',
    alt: 'Guias, normas técnicas e conhecimento aplicado à obra',
    src: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85',
  },
  community: {
    tag: 'Comunidade',
    alt: 'Troca de experiências entre profissionais da construção civil',
    src: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=85',
  },
  partners: {
    tag: 'Parceiros & Empresas',
    alt: 'Empresas parceiras, engenheiros e fornecedores colaborando em projeto de construção',
    src: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=85',
  },
  about: {
    tag: 'Sobre',
    alt: 'Arquitetura contemporânea e execução de obra com qualidade',
    src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
  },
};

export default function PageHero({
  badge,
  title,
  subtitle,
  section,
  imageUrl,
  imageAlt,
  backLabel = 'Voltar ao Início',
  onBack,
  children,
}: PageHeroProps) {
  const { page, navigate } = useNav();
  const key = (section ?? page.name).toLowerCase();
  const matchedKey =
    Object.keys(SECTION_VISUALS).find((k) => key.includes(k)) ?? 'about';
  const visual = SECTION_VISUALS[matchedKey];

  const resolvedSrc = imageUrl ?? visual.src;
  const resolvedAlt = imageAlt ?? visual.alt;
  const resolvedTag = badge ?? visual.tag;

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate({ name: 'home' });
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-slate-800 bg-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10 lg:px-8">
        <div className="mb-6">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-2 rounded-full border border-slate-700/90 bg-slate-800/80 px-4 py-2 text-xs font-semibold text-slate-100 transition hover:border-[#EA580C] hover:bg-slate-800 hover:text-[#FB923C] sm:text-sm"
          >
            <ArrowLeft size={16} />
            <span>{backLabel}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Colonne de gauche */}
          <div className="lg:col-span-7">
            {badge && (
              <span className="inline-flex items-center rounded-full border border-orange-500/30 bg-[#EA580C]/15 px-3.5 py-1 text-xs font-semibold text-[#FB923C]">
                {badge}
              </span>
            )}

            {title && (
              <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                {title}
              </h1>
            )}

            {subtitle && (
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {subtitle}
              </p>
            )}

            {children && <div className="mt-5">{children}</div>}
          </div>

          {/* Colonne de droite */}
          <div className="relative lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 rounded-3xl bg-[#EA580C]/15 blur-xl"
            />
            <div className="relative overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-800 shadow-xl">
              <img
                src={resolvedSrc}
                alt={resolvedAlt}
                className="h-48 w-full object-cover sm:h-56 lg:h-60"
              />
              <span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-slate-900/80 px-3 py-1 text-[11px] font-semibold tracking-wide text-slate-200 backdrop-blur-sm">
                {resolvedTag}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}