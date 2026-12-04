import React from 'react';
import { OneClickObraMonogramIcon } from './Logo';

const SLOGAN = 'Quem entende de obra, encontra na OneClickObra';

interface TopBrandBannerProps {
  onNavigateHome?: () => void;
}

export default function TopBrandBanner({ onNavigateHome }: TopBrandBannerProps) {
  const handleHomeClick = () => {
    if (onNavigateHome) {
      onNavigateHome();
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative isolate overflow-hidden border-b border-slate-800 bg-slate-900 text-white">
      <style>{`
        @keyframes ocoFloatY {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        /* Etap 1 : Slogan defile de gòch a dwat ANLÈ kay la (0% - 50%) */
        @keyframes ocoStepTop {
          0% {
            opacity: 1;
            transform: translateX(-100%);
          }
          49.9% {
            opacity: 1;
            transform: translateX(100%);
          }
          50%, 100% {
            opacity: 0;
            transform: translateX(-100%);
          }
        }

        /* Etap 2 : Slogan repete defileman an ANBA kay la (50% - 100%) */
        @keyframes ocoStepBottom {
          0%, 49.9% {
            opacity: 0;
            transform: translateX(-100%);
          }
          50% {
            opacity: 1;
            transform: translateX(-100%);
          }
          100% {
            opacity: 1;
            transform: translateX(100%);
          }
        }

        .oco-house-float {
          animation: ocoFloatY 3.2s ease-in-out infinite;
        }

        .oco-slogan-top {
          animation: ocoStepTop 12s linear infinite;
        }

        .oco-slogan-bottom {
          animation: ocoStepBottom 12s linear infinite;
        }
      `}</style>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-1.5 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* ETAP 1 : ANLÈ */}
        <div
          aria-hidden="true"
          className="relative h-5 w-full max-w-2xl overflow-hidden text-xs font-medium tracking-wide text-slate-300"
        >
          <span className="oco-slogan-top absolute left-0 top-0.5 whitespace-nowrap">
            {SLOGAN}
          </span>
        </div>

        {/* SANT : Kay k ap flote + OneClickObra */}
        <button
          type="button"
          onClick={handleHomeClick}
          aria-label="OneClickObra - Início"
          className="group inline-flex items-center justify-center gap-3 focus:outline-none"
        >
          <span className="oco-house-float inline-flex items-center justify-center">
            <OneClickObraMonogramIcon className="h-10 w-12 sm:h-11 sm:w-14" />
          </span>
          <span className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            <span className="text-white">One</span>
            <span className="text-[#F97316]">Click</span>
            <span className="text-white">Obra</span>
          </span>
        </button>

        {/* ETAP 2 : ANBA */}
        <div
          role="marquee"
          aria-label={SLOGAN}
          className="relative h-5 w-full max-w-2xl overflow-hidden text-xs font-medium tracking-wide text-slate-300"
        >
          <span className="oco-slogan-bottom absolute left-0 top-0.5 whitespace-nowrap">
            {SLOGAN}
          </span>
        </div>
      </div>
    </div>
  );
}