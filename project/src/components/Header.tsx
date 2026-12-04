import { useState } from 'react';
import { Briefcase, LayoutDashboard, LogOut, Menu, Users, X } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { useNav, type Page } from '@/lib/nav';
import type { UserType } from '@/lib/types';
import Logo from './Logo';
import TopBrandBanner from './TopBrandBanner';
import AuthModal from './AuthModal';

const SLOGAN = 'Quem entende de obra, encontra na OneClickObra';

const links: { label: string; page: Page }[] = [
  { label: 'Início', page: { name: 'home' } },
  { label: 'Profissionais', page: { name: 'professionals' } },
  { label: 'Vagas', page: { name: 'jobs' } },
  { label: 'Ferramentas', page: { name: 'tools' } },
  { label: 'Aprender', page: { name: 'learn' } },
  { label: 'Comunidade', page: { name: 'community' } },
  { label: 'Parceiros', page: { name: 'partners' } },
  { label: 'Sobre', page: { name: 'about' } },
];

export default function Header() {
  const { user, signOut } = useAuth();
  const { page, navigate } = useNav();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup');
  const [authUserType, setAuthUserType] = useState<UserType>('professional');

  const openAuth = (mode: 'signin' | 'signup', type: UserType) => {
    setAuthMode(mode);
    setAuthUserType(type);
    setAuthOpen(true);
    setMobileOpen(false);
  };

  const isActive = (target: Page) =>
    page.name === target.name ||
    (target.name === 'professionals' && page.name === 'professional-detail') ||
    (target.name === 'jobs' && ['job-detail', 'post-job'].includes(page.name));

  const goTo = (target: Page) => {
    navigate(target);
    setMobileOpen(false);
  };

  const navLink = ({ label, page: target }: (typeof links)[number]) => {
    const active = isActive(target);
    return (
      <button
        key={label}
        type="button"
        onClick={() => goTo(target)}
        aria-current={active ? 'page' : undefined}
        className={`group relative whitespace-nowrap py-2 text-sm font-medium transition-colors duration-200 ${
          active ? 'text-[#F97316]' : 'text-zinc-200 hover:text-white'
        }`}
      >
        {label}
        <span
          className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-[#F97316] transition-transform duration-300 ease-out ${
            active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
          }`}
        />
      </button>
    );
  };

  return (
    <>
      <header className="sticky top-0 z-40">
        <style>{`
          /* Étape 1 : défilement gauche -> droite AU-DESSUS du menu noir (0% - 50%) */
          @keyframes ocoSloganAboveLoop {
            0% {
              opacity: 1;
              transform: translateX(-100%);
            }
            49.9% {
              opacity: 1;
              transform: translateX(100vw);
            }
            50%, 100% {
              opacity: 0;
              transform: translateX(-100%);
            }
          }

          /* Étape 2 : défilement gauche -> droite EN DESSOUS du menu noir (50% - 100%) */
          @keyframes ocoSloganBelowLoop {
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
              transform: translateX(100vw);
            }
          }

          .oco-slogan-above {
            animation: ocoSloganAboveLoop 12s linear infinite;
          }

          .oco-slogan-below {
            animation: ocoSloganBelowLoop 12s linear infinite;
          }
        `}</style>

        {/* 1. Bannière supérieure Midnight Navy tout en haut */}
        <TopBrandBanner onNavigateHome={() => goTo({ name: 'home' })} />

        {/* Fine bande d'animation AU-DESSUS du menu noir (Étape 1) */}
        <div
          aria-hidden="true"
          className="relative h-5 w-full overflow-hidden border-b border-zinc-800/80 bg-zinc-950 text-[11px] font-medium tracking-wide text-zinc-300"
        >
          <span className="oco-slogan-above absolute left-0 top-0.5 whitespace-nowrap">
            {SLOGAN}
          </span>
        </div>

        {/* 2. Barre de navigation Dark Charcoal (bg-zinc-900) */}
        <div className="border-b border-zinc-800 bg-zinc-900/95 text-white shadow-md backdrop-blur-md">
          <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => goTo({ name: 'home' })}
              className="shrink-0"
              aria-label="OneClickObra - Início"
            >
              <Logo size="sm" variant="dark" showSlogan={false} />
            </button>

            <nav
              aria-label="Navegação principal"
              className="hidden items-center gap-3 xl:flex 2xl:gap-4"
            >
              {links.map(navLink)}
              {!user && (
                <button
                  type="button"
                  onClick={() => openAuth('signin', 'professional')}
                  className="group relative whitespace-nowrap py-2 text-sm font-medium text-zinc-200 transition-colors hover:text-white"
                >
                  Entrar
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-[#F97316] transition-transform duration-300 ease-out group-hover:scale-x-100" />
                </button>
              )}
            </nav>

            <div className="hidden shrink-0 items-center gap-2 xl:flex">
              {user ? (
                <>
                  <button
                    type="button"
                    onClick={() => goTo({ name: 'dashboard' })}
                    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium text-zinc-200 transition hover:bg-zinc-800 hover:text-white"
                  >
                    <LayoutDashboard size={17} /> Painel
                  </button>
                  <button
                    type="button"
                    onClick={() => void signOut()}
                    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium text-zinc-200 transition hover:bg-zinc-800 hover:text-white"
                  >
                    <LogOut size={17} /> Sair
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => openAuth('signup', 'professional')}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#D95D24] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#C24E1B]"
                  >
                    <Users size={16} /> Sou Profissional
                  </button>
                  <button
                    type="button"
                    onClick={() => openAuth('signup', 'client')}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-700"
                  >
                    <Briefcase size={16} /> Contratar
                  </button>
                </>
              )}
            </div>

            <button
              type="button"
              className="rounded-lg p-2 text-zinc-200 transition hover:bg-zinc-800 hover:text-white xl:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {mobileOpen && (
            <div className="border-t border-zinc-800 bg-zinc-900 px-4 py-4 xl:hidden">
              <nav aria-label="Navegação móvel" className="flex flex-col gap-3">
                {links.map(navLink)}
              </nav>
              <div className="mt-4 flex flex-col gap-2 border-t border-zinc-800 pt-4">
                {user ? (
                  <>
                    <button
                      type="button"
                      onClick={() => goTo({ name: 'dashboard' })}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800"
                    >
                      <LayoutDashboard size={17} /> Painel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        void signOut();
                        setMobileOpen(false);
                      }}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800"
                    >
                      <LogOut size={17} /> Sair
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => openAuth('signin', 'professional')}
                      className="inline-flex w-full items-center justify-center rounded-full border border-zinc-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800"
                    >
                      Entrar
                    </button>
                    <button
                      type="button"
                      onClick={() => openAuth('signup', 'professional')}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D95D24] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#C24E1B]"
                    >
                      <Users size={17} /> Sou Profissional
                    </button>
                    <button
                      type="button"
                      onClick={() => openAuth('signup', 'client')}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-700 bg-zinc-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700"
                    >
                      <Briefcase size={17} /> Contratar
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Fine bande d'animation EN DESSOUS du menu noir (Étape 2) */}
        <div
          role="marquee"
          aria-label={SLOGAN}
          className="relative h-5 w-full overflow-hidden border-b border-slate-800 bg-zinc-950 text-[11px] font-medium tracking-wide text-zinc-300"
        >
          <span className="oco-slogan-below absolute left-0 top-0.5 whitespace-nowrap">
            {SLOGAN}
          </span>
        </div>
      </header>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        defaultMode={authMode}
        defaultUserType={authUserType}
      />
    </>
  );
}