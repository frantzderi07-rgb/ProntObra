import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { useNav } from '@/lib/nav';
import { updateLocalProfile } from '@/lib/localStore';
import AuthModal from '@/components/AuthModal';
import { PracticalVideoCard } from '@/components/QuickVideos';
import PageHero from '@/components/PageHero';

interface CourseItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  category: string;
  type: 'free' | 'affiliate';
  partnerLabel?: string;
  affiliateUrl?: string;
}

interface GuideItem {
  title: string;
  detail: string;
  image: string;
  type: 'free' | 'paid';
  priceLabel?: string;
  checkoutUrl?: string;
}

const courses: CourseItem[] = [
  {
    id: 'projetos',
    title: 'Leitura de Projetos',
    description: 'Interprete plantas, cortes, escalas e especificações da obra.',
    duration: '2 horas',
    category: 'Planejamento',
    type: 'free',
  },
  {
    id: 'nr10',
    title: 'Segurança NR-10',
    description: 'Fundamentos de segurança para atividades com instalações elétricas.',
    duration: '4 horas',
    category: 'Segurança',
    type: 'free',
  },
  {
    id: 'nr35',
    title: 'Segurança NR-35',
    description: 'Práticas essenciais para trabalho seguro em altura.',
    duration: '4 horas',
    category: 'Segurança',
    type: 'free',
  },
  {
    id: 'eletrica-pro',
    title: 'Formação Eletricista Predial e Residencial',
    description: 'Curso completo com certificado válido em todo o Brasil, quadros de distribuição e normas NBR 5410.',
    duration: '24 horas',
    category: 'Certificação Profissional',
    type: 'affiliate',
    partnerLabel: 'Parceiro Hotmart',
    affiliateUrl: 'https://hotmart.com',
  },
  {
    id: 'orcamento-pro',
    title: 'Orçamento e Gestão de Obras na Prática',
    description: 'Aprenda a levantar quantitativos, precificar serviços e evitar prejuízos no canteiro.',
    duration: '16 horas',
    category: 'Gestão & Lucro',
    type: 'affiliate',
    partnerLabel: 'Parceiro Kiwify',
    affiliateUrl: 'https://kiwify.com.br',
  },
  {
    id: 'acabamento',
    title: 'Acabamento Fino e Porcelanato',
    description: 'Técnicas de preparação, nivelamento, cortes em 45° e acabamento de alto padrão.',
    duration: '12 horas',
    category: 'Acabamento',
    type: 'affiliate',
    partnerLabel: 'Parceiro Hotmart',
    affiliateUrl: 'https://hotmart.com',
  },
];

const guides: GuideItem[] = [
  {
    title: 'Planejamento de uma reforma',
    detail: 'Organize etapas, prazos e escolhas antes de começar.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
    type: 'free',
  },
  {
    title: 'Segurança no canteiro',
    detail: 'Boas práticas para reduzir riscos nas atividades do dia a dia.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    type: 'free',
  },
  {
    title: 'Planilha Automática de Orçamento + Guia',
    detail: 'Calcule materiais, mão de obra e margem de lucro sem errar na conta.',
    image: 'https://unsplash.com',
    type: 'paid',
    priceLabel: 'R$ 19,90',
    checkoutUrl: 'https://kiwify.com.br',
  },
  {
    title: 'Kit Contratos & Checklist de Obra',
    detail: 'Modelos prontos de contrato para pedreiros, empreiteiros e entrega de obra.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    type: 'paid',
    priceLabel: 'R$ 24,90',
    checkoutUrl: 'https://kiwify.com.br',
  },
];
export default function LearnPage() {
  const { user, profile, refreshProfile } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const [message, setMessage] = useState('');
  const { navigate } = useNav();
  const enrolled = profile?.certifications ?? [];

  const enroll = async (courseId: string) => {
    if (!user || !profile) {
      setAuthOpen(true);
      return;
    }
    if (profile.user_type !== 'professional') {
      setMessage('Os selos de conclusão ficam disponíveis no perfil de profissionais.');
      return;
    }
    updateLocalProfile(profile.id, { certifications: [...new Set([...enrolled, courseId])] });
    await refreshProfile();
    setMessage('Inscrição concluída! O selo foi adicionado ao seu perfil.');
  };

  return (
    <div className="min-h-screen animate-fade-in bg-[#F7F5F0]">
      <PageHero
        pageLabel="Aprender"
        eyebrow="Portal de conhecimento"
        icon={GraduationCap}
        title="Conhecimento que constrói"
        description="Guias práticos, segurança no trabalho e capacitações para apoiar cada etapa da obra e o crescimento de quem constrói."
        actions={(
          <button
            type="button"
            onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D95D24] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#C24E1B]"
          >
            Explorar cursos <ArrowRight size={17} />
          </button>
        )}
        visual={
          <img
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=85"
            alt="Profissional acompanha um projeto de construção"
            className="h-[280px] w-full object-cover sm:h-[320px]"
          />
        }
      />

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
        <section id="courses" className="scroll-mt-24">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BookOpen className="text-orange-500" size={21} />
              <h2 className="section-title">Cursos e capacitações</h2>
            </div>
            <span className="text-xs text-slate-500">
              Capacitações gratuitas OneClickObra e formações certificadas parceiras
            </span>
          </div>

          {message && (
            <p role="status" className="mb-4 rounded-lg bg-green-50 p-3 text-sm text-green-800">
              {message}
            </p>
          )}

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => {
              const isEnrolled = enrolled.includes(course.id);
              const isAffiliate = course.type === 'affiliate';

              return (
                <article
                  key={course.id}
                  className={`card flex flex-col justify-between bg-white p-6 transition duration-300 hover:-translate-y-1 ${
                    isAffiliate ? 'border-orange-200' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`badge ${
                          isAffiliate
                            ? 'bg-amber-50 text-amber-800'
                            : 'bg-orange-50 text-orange-700'
                        }`}
                      >
                        {course.category}
                      </span>
                      {course.partnerLabel && (
                        <span className="text-[11px] font-semibold text-slate-400">
                          {course.partnerLabel}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold text-navy-900">
                      {course.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {course.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                    <span>Carga: {course.duration}</span>

                    {isAffiliate ? (
                      <a
                        href={course.affiliateUrl}
                        target="_blank"
                        rel="noopener noreferrer nofollow sponsored"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-orange-600 px-3 py-1.5 font-semibold text-white transition hover:bg-orange-700"
                      >
                        <span>Ver curso</span>
                        <ExternalLink size={13} />
                      </a>
                    ) : isEnrolled ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-green-700">
                        <CheckCircle2 size={14} /> Selo ativo
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => enroll(course.id)}
                        className="font-semibold text-orange-600 hover:underline"
                      >
                        Emitir selo grátis
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="text-orange-500" size={21} />
              <h2 className="section-title">Guias práticos e planilhas</h2>
            </div>
            <span className="text-xs text-slate-500">
              Materiais gratuitos e ferramentas prontas para gestão de obras
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {guides.map((guide) => (
              <article
                key={guide.title}
                className="card flex flex-col justify-between overflow-hidden bg-white"
              >
                <div>
                  <div className="relative">
                    <img src={guide.image} alt={guide.title} className="h-44 w-full object-cover" />
                    {guide.type === 'paid' && guide.priceLabel ? (
                      <span className="absolute top-3 right-3 rounded-full bg-slate-900/90 px-3 py-1 text-xs font-bold text-white shadow">
                        {guide.priceLabel}
                      </span>
                    ) : (
                      <span className="absolute top-3 right-3 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white shadow">
                        Grátis
                      </span>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-bold text-navy-900">{guide.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{guide.detail}</p>
                  </div>
                </div>

                {guide.type === 'paid' && guide.checkoutUrl && (
                  <div className="px-5 pb-5">
                    <a
                      href={guide.checkoutUrl}
                      target="_blank"
                      rel="noopener noreferrer nofollow sponsored"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-orange-700"
                    >
                      <Sparkles size={14} />
                      <span>Baixar material completo</span>
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-5 flex items-center gap-2">
            <Award className="text-orange-500" size={21} />
            <h2 className="section-title">Vídeos rápidos de obra</h2>
          </div>
          <PracticalVideoCard />
        </section>
      </div>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
