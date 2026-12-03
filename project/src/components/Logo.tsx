import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  showSlogan?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'light',
  showSlogan = true,
  className = '',
}) => {
  const isDark = variant === 'dark';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Ikòn Kay Modèn nan + Flèch Click */}
      <svg
        width="54"
        height="46"
        viewBox="0 0 120 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* Baz / Sol */}
        <rect x="4" y="88" width="112" height="5" rx="2.5" fill="#16212E" />

        {/* Do kay prensipal (2yèm etaj) */}
        <polygon points="16,32 58,12 104,34 104,40 58,19 16,38" fill="#16212E" />

        {/* Mi 2yèm etaj (Oranj ak Lonbraj) */}
        <polygon points="22,36 58,19 58,60 22,60" fill="#D96B27" />
        <polygon points="58,19 98,37 98,65 58,65" fill="#F28522" />

        {/* Fenèt 2yèm etaj */}
        <polygon points="44,28 56,23 56,52 44,52" fill="#16212E" />
        <polygon points="72,33 92,41 92,58 72,58" fill="#89A8B8" stroke="#16212E" strokeWidth="2.5" />

        {/* Blòk Gòch (Gri fonse & Vit) */}
        <polygon points="8,54 42,42 62,48 62,88 8,88" fill="#16212E" />
        <polygon points="42,42 62,48 62,88 42,88" fill="#5A6570" />
        {/* Panno Oranj Gòch */}
        <rect x="13" y="60" width="13" height="28" fill="#E67E22" />
        {/* Gwo Vit devan yo */}
        <polygon points="29,57 41,53 41,88 29,88" fill="#9BB7C7" />
        <polygon points="44,53 58,57 58,88 44,88" fill="#B8D0DE" />
        {/* Reflè sou vit la */}
        <line x1="32" y1="75" x2="39" y2="62" stroke="#FFFFFF" strokeWidth="2" opacity="0.6" />
        <line x1="47" y1="78" x2="55" y2="63" stroke="#FFFFFF" strokeWidth="2" opacity="0.6" />

        {/* Ti Avanse (Marquise) nan mitan an */}
        <polygon points="62,56 80,53 84,58 62,62" fill="#7F8C99" />

        {/* Blòk Dwat (Oranj viv) */}
        <polygon points="74,52 94,46 112,53 112,88 74,88" fill="#D35400" />
        <polygon points="94,46 112,53 112,88 94,88" fill="#F27920" />
        {/* Vit Dwat */}
        <rect x="97" y="61" width="12" height="27" fill="#9BB7C7" stroke="#16212E" strokeWidth="2" />
        <line x1="100" y1="80" x2="107" y2="67" stroke="#FFFFFF" strokeWidth="2" opacity="0.6" />

        {/* Flèch Klike (Cursor) anlè adwat */}
        <polygon
          points="83,8 87,25 91,20 96,27 99,24 94,17 100,15"
          fill={isDark ? '#FFFFFF' : '#16212E'}
          stroke={isDark ? '#16212E' : '#FFFFFF'}
          strokeWidth="1.5"
        />
      </svg>

      {/* Tèks ak Slogan */}
      <div className="flex flex-col leading-none">
        <div className="text-2xl font-extrabold tracking-tight">
          <span className={isDark ? 'text-white' : 'text-[#16212E]'}>One</span>
          <span className="text-[#F27920]">Click</span>
          <span className={isDark ? 'text-[#D35400]' : 'text-[#16212E]'}>Obra</span>
        </div>

        {showSlogan && (
          <span
            className={`text-[11px] font-medium mt-1 ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}
          >
            Quem entende de obra, encontra na OneClickObra.
          </span>
        )}
      </div>
    </div>
  );
};

export default Logo;
export function OneClickObraMonogramIcon({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://w3.org"
      className={className}
    >
      <path
        d="M6 23L24 8L32 14.6"
        stroke="#0F172A"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 8L42 23H37V39H26"
        stroke="#EA580C"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 23V39H17"
        stroke="#0F172A"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="21" y="18" width="6" height="6" rx="1.2" fill="#EA580C" />
      <path d="M15 28L27 33L21.5 35L19.5 40.5L15 28Z" fill="#0F172A" />
    </svg>
  );
}

