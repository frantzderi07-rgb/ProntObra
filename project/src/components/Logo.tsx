import React from 'react';

interface LogoProps {
  className?: string;
  showSlogan?: boolean;
}

export default function Logo({ className = '', showSlogan = false }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Nouvo Ikòn Logo OneClickObra */}
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-600 font-black text-white shadow-sm">
        <span className="text-lg tracking-tighter">1C</span>
      </div>

      {/* Non ak Slogan */}
      <div className="flex flex-col">
        <span className="text-xl font-extrabold tracking-tight text-slate-900">
          OneClick<span className="text-orange-600">Obra</span>
        </span>
        {showSlogan && (
          <span className="text-[11px] font-medium text-slate-500">
            Quem entende de obra, encontra na OneClickObra
          </span>
        )}
      </div>
    </div>
  );
}