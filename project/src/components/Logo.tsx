import React from 'react';

export interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
  showSlogan?: boolean;
  showWordmark?: boolean;
  className?: string;
}

export function OneClickObraMonogramIcon({
  className = 'h-10 w-12',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Baz / Sol */}
      <rect x="4" y="88" width="112" height="5" rx="2.5" fill="#94A3B8" />

      {/* Do kay prensipal (2yèm etaj) */}
      <polygon points="16,32 58,12 104,34 104,40 58,19 16,38" fill="#1E293B" />

      {/* Mi 2yèm etaj (Oranj ak Lonbraj) */}
      <polygon points="22,36 58,19 58,60 22,60" fill="#D96B27" />
      <polygon points="58,19 98,37 98,65 58,65" fill="#F28522" />

      {/* Fenèt 2yèm etaj */}
      <polygon points="44,28 56,23 56,52 44,52" fill="#0F172A" />
      <polygon
        points="72,33 92,41 92,58 72,58"
        fill="#89A8B8"
        stroke="#0F172A"
        strokeWidth="2.5"
      />

      {/* Blòk Gòch (Gri fonse ak Vit) */}
      <polygon points="8,54 42,42 62,48 62,88 8,88" fill="#1E293B" />
      <polygon points="42,42 62,48 62,88 42,88" fill="#64748B" />
      <rect x="13" y="60" width="13" height="28" fill="#EA580C" />
      <polygon points="29,57 41,53 41,88 29,88" fill="#9BB7C7" />
      <polygon points="44,53 58,57 58,88 44,88" fill="#CBD5E1" />
      <line
        x1="32"
        y1="75"
        x2="39"
        y2="62"
        stroke="#FFFFFF"
        strokeWidth="2"
        opacity="0.7"
      />
      <line
        x1="47"
        y1="78"
        x2="55"
        y2="63"
        stroke="#FFFFFF"
        strokeWidth="2"
        opacity="0.7"
      />

      {/* Ti avanse nan mitan an */}
      <polygon points="62,56 80,53 84,58 62,62" fill="#94A3B8" />

      {/* Blòk Dwat (Oranj viv) */}
      <polygon points="74,52 94,46 112,53 112,88 74,88" fill="#C2410C" />
      <polygon points="94,46 112,53 112,88 94,88" fill="#F97316" />
      <rect
        x="97"
        y="61"
        width="12"
        height="27"
        fill="#9BB7C7"
        stroke="#0F172A"
        strokeWidth="2"
      />
      <line
        x1="100"
        y1="80"
        x2="107"
        y2="67"
        stroke="#FFFFFF"
        strokeWidth="2"
        opacity="0.7"
      />

      {/* Flèch klike (Cursor) */}
      <polygon
        points="83,8 87,25 91,20 96,27 99,24 94,17 100,15"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function Logo({
  size = 'md',
  variant = 'dark',
  showSlogan = false,
  showWordmark = true,
  className = '',
}: LogoProps) {
  const isDark = variant === 'dark';

  const dims = {
    sm: { icon: 'h-8 w-10', title: 'text-lg sm:text-xl', slogan: 'text-[10px]' },
    md: { icon: 'h-10 w-12', title: 'text-2xl', slogan: 'text-[11px]' },
    lg: { icon: 'h-12 w-14 sm:h-14 sm:w-16', title: 'text-2xl sm:text-3xl', slogan: 'text-xs' },
  }[size];

  return (
    <div className={`inline-flex items-center gap-2.5 text-left select-none ${className}`}>
      <OneClickObraMonogramIcon className={`${dims.icon} shrink-0`} />
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <div className={`${dims.title} font-extrabold tracking-tight`}>
            <span className={isDark ? 'text-white' : 'text-[#1E293B]'}>One</span>
            <span className="text-[#F97316]">Click</span>
            <span className={isDark ? 'text-white' : 'text-[#1E293B]'}>Obra</span>
          </div>
          {showSlogan && (
            <span
              className={`${dims.slogan} mt-1 whitespace-nowrap font-medium ${
                isDark ? 'text-slate-300' : 'text-stone-600'
              }`}
            >
              Quem entende de obra, encontra na OneClickObra
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default Logo;