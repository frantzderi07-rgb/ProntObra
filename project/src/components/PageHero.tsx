import React from 'react';
import { OneClickObraMonogramIcon } from './Logo';

interface PageHeroProps {
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export default function PageHero({ title, subtitle, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-800 bg-slate-900 text-white">
      {/* Animasyon CSS pou kay la k ap flote ak slogan vai e volta a */}
      <style>{`
        @keyframes floatHouse {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes sloganVaiVolta {
          0% { transform: translateX(-14px); }
          50% { transform: translateX(14px); }
          100% { transform: translateX(-14px); }
        }
        .animate-float-house {
          animation: floatHouse 4s ease-in-out infinite;
        }
        .animate-slogan-vaivolta {
          display: inline-block;
          animation: sloganVaiVolta 6s ease-in-out infinite;
        }
      `}</style>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-5 text-center sm:px-6 lg:px-8">
        {/* Kay modèn k ap flote dousman + Non mak la */}
        <div className="flex items-center justify-center gap-3">
          <div className="animate-float-house">
            <OneClickObraMonogramIcon className="h-14 w-16 sm:h-16 sm:w-20" />
          </div>
          <span className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            <span className="text-white">One</span>
            <span className="text-[#F97316]">Click</span>
            <span className="text-[#FB923C]">Obra</span>
          </span>
        </div>

        {/* 1 sèl slogan vai e volta (san dezyèm liy ki double a) */}
        <div className="mt-2 w-full overflow-hidden">
          <span className="animate-slogan-vaivolta text-xs font-medium text-slate-300 sm:text-sm">
            Quem entende de obra, encontra na OneClickObra
          </span>
        </div>

        {/* Si paj segondè yo pase title/subtitle/children bay PageHero, y ap parèt pwòp isit la */}
        {title && (
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {title}
          </h1>
        )}
        {subtitle && (
          <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-4">{children}</div>}
      </div>
    </section>
  );
}