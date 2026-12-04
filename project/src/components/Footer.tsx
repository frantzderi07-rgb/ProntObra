import React from 'react';
import { useNav, type Page } from '@/lib/nav';
import Logo from './Logo';

const platformLinks: { label: string; page: Page }[] = [
  { label: 'Início', page: { name: 'home' } },
  { label: 'Profissionais', page: { name: 'professionals' } },
  { label: 'Vagas', page: { name: 'jobs' } },
  { label: 'Ferramentas', page: { name: 'tools' } },
];

const resourceLinks: { label: string; page: Page }[] = [
  { label: 'Aprender', page: { name: 'learn' } },
  { label: 'Comunidade', page: { name: 'community' } },
  { label: 'Parceiros', page: { name: 'partners' } },
  { label: 'Sobre', page: { name: 'about' } },
];

export default function Footer() {
  const { navigate } = useNav();

  const handleNav = (target: Page) => {
    navigate(target);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-slate-800 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => handleNav({ name: 'home' })}
              className="text-left focus:outline-none"
              aria-label="OneClickObra - Início"
            >
              <Logo size="md" variant="dark" showSlogan={false} />
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Quem entende de obra, encontra na OneClickObra. Conectando clientes,
              profissionais e oportunidades na construção civil com transparência e agilidade.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Plataforma
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {platformLinks.map(({ label, page }) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => handleNav(page)}
                    className="transition hover:text-[#F97316]"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Conteúdo & Institucional
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {resourceLinks.map(({ label, page }) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => handleNav(page)}
                    className="transition hover:text-[#F97316]"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-center text-xs text-slate-400 sm:text-left">
          <p>
            © 2026 OneClickObra — Todos os direitos reservados. Proibida a reprodução sem
            autorização.
          </p>
        </div>
      </div>
    </footer>
  );
}