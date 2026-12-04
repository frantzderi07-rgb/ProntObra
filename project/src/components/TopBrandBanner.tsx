import React from 'react';
import { OneClickObraMonogramIcon } from './Logo';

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
        @keyframes ocoBannerFloatY {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-5px);
          }
        }
        .oco-banner-house-float {
          animation: ocoBannerFloatY 3.2s ease-in-out infinite;
        }
      `}</style>

      <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={handleHomeClick}
          aria-label="OneClickObra - Início"
          className="group inline-flex items-center justify-center gap-3 focus:outline-none"
        >
          <span className="oco-banner-house-float inline-flex items-center justify-center">
            <OneClickObraMonogramIcon className="h-10 w-12 sm:h-11 sm:w-14" />
          </span>
          <span className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            <span className="text-white">One</span>
            <span className="text-[#F97316]">Click</span>
            <span className="text-white">Obra</span>
          </span>
        </button>
      </div>
    </div>
  );
}