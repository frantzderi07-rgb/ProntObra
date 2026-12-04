import React from 'react';
import { OneClickObraMonogramIcon } from './Logo';

export interface PageHeroProps {
  badge?: string;
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export default function PageHero({ badge, title, subtitle, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-800 bg-slate-900 text-white">
      <style>{`
        @keyframes pageHeroFloat {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-5px);
          }
        }
        .page-hero-house-float {
          animation: pageHeroFloat 3.4s ease-in-out infinite;
        }
      `}</style>

      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-8 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-3">
          <span className="page-hero-house-float inline-flex items-center justify-center">
            <OneClickObraMonogramIcon className="h-11 w-13 sm:h-12 sm:w-14" />
          </span>
          <span className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            <span className="text-white">One</span>
            <span className="text-[#F97316]">Click</span>
            <span className="text-white">Obra</span>
          </span>
        </div>

        <p className="mt-1.5 text-xs font-medium tracking-wide text-slate-300 sm:text-sm">
          Quem entende de obra, encontra na OneClickObra
        </p>

        {badge && (
          <span className="mt-4 inline-flex items-center rounded-full border border-orange-500/30 bg-[#F97316]/15 px-3.5 py-1 text-xs font-semibold text-[#FB923C]">
            {badge}
          </span>
        )}

        {title && (
          <h1 className="mt-3 max-w-3xl text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h1>
        )}

        {subtitle && (
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {subtitle}
          </p>
        )}

        {children && <div className="mt-5">{children}</div>}
      </div>
    </section>
  );
}