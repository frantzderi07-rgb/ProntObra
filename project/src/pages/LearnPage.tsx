
import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  FileText,
  Printer,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import PageHero from '@/components/PageHero';

// Emplacement prêt pour vos futurs liens Kiwify / Pix :
const CHECKOUT_URL = '';

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

interface CourseModule {
  id: string;
  code: string;
  title: string;
  hours: string;
  level: string;
  description: string;
  summaryVariants: string[][];
  questionBank: QuizQuestion[];
}

interface StudyPack {
  variantIndex: number;
  summaryPoints: string[];
  questions: QuizQuestion[];
}

interface PracticalGuide {
  id: string;
  title: string;
  format: string;
  description: string;
  previewHighlights: string[];
  checkoutUrl?: string;
}

const COURSES: CourseModule[] = [
  {
    id: 'planejamento',
    code: 'OCO-PLAN',
    title: 'Planejamento e Gestão de Obra',
    hours: '8h',
    level: 'Essencial',
    description:
      'Cronograma físico-financeiro, compras sem desperdício e controle de produtividade no canteiro.',
    summaryVariants: [
      [
        'Defina a sequência lógica das etapas (fundação, estrutura, alvenaria, instalações e acabamento) antes de contratar equipes.',
        'Trabalhe com margem técnica de 5% a 10% nos insumos críticos para evitar paradas por falta de material.',
        'Registre medições semanais comparando o previsto com o executado para corrigir desvios de custo rapidamente.',
      ],
      [
        'O cronograma físico-financeiro conecta cada etapa executada ao desembolso real, protegendo o fluxo de caixa da obra.',
        'Compatibilizar projetos arquitetônico, estrutural e hidráulico antes da execução elimina retrabalhos onerosos.',
        'Checklists de entrega por ambiente garantem padrão de qualidade antes de liberar pagamentos finais.',
      ],
    ],
    questionBank: [
      {
        question: 'Qual é a principal função do cronograma físico-financeiro na obra?',
        options: [
          'Relacionar o avanço das etapas com os desembolsos previstos ao longo do tempo',
          'Substituir o projeto estrutural na prefeitura',
          'Definir apenas a cor da fachada',
        ],
        correctIndex: 0,
      },
      {
        question: 'Por que compatibilizar projetos antes de iniciar a execução?',
        options: [
          'Para aumentar o consumo de concreto',
          'Para evitar interferências entre estrutura, elétrica e hidráulica no canteiro',
          'Para dispensar o mestre de obras',
        ],
        correctIndex: 1,
      },
      {
        question: 'Qual boa prática evita paradas inesperadas por falta de insumos?',
        options: [
          'Comprar todo o acabamento antes da fundação',
          'Programar pedidos conforme o avanço das etapas com margem técnica adequada',
          'Não registrar estoque no canteiro',
        ],
        correctIndex: 1,
      },
      {
        question: 'O que deve ser feito antes de liberar o pagamento final de uma etapa?',
        options: [
          'Conferir a execução com um checklist técnico de qualidade',
          'Aguardar o término total de toda a pintura externa',
          'Descartar o diário de obra',
        ],
        correctIndex: 0,
      },
      {
        question: 'Como o Diário de Obra ajuda na gestão?',
        options: [
          'Serve apenas para decoração do escritório',
          'Documenta clima, efetivo, entregas e decisões técnicas do dia a dia',
          'Substitui a nota fiscal dos fornecedores',
        ],
        correctIndex: 1,
      },
      {
        question: 'Qual indicador mostra se a obra está dentro do orçamento?',
        options: [
          'Comparação periódica entre custo orçado e custo real executado',
          'Quantidade de fotos tiradas no celular',
          'Número de reuniões sem ata',
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'nr10',
    code: 'OCO-NR10',
    title: 'Segurança em Instalações Elétricas (NR-10)',
    hours: '10h',
    level: 'Norma Técnica',
    description:
      'Prevenção de choques elétricos, bloqueio e etiquetagem (LOTO) e uso correto de EPIs em canteiro.',
    summaryVariants: [
      [
        'Toda intervenção em circuitos elétricos exige desenergização comprovada, bloqueio mecânico e sinalização visível.',
        'Ferramentas manuais devem possuir isolação certificada (1.000V) e inspeção visual antes de cada turno.',
        'Quadros provisórios de canteiro precisam de dispositivo DR, aterramento eficaz e proteção contra umidade.',
      ],
      [
        'A análise preliminar de risco (APR) identifica pontos energizados próximos antes do início de qualquer serviço.',
        'Somente profissionais capacitados e autorizados podem intervir em painéis e ramais provisórios de obra.',
        'Luvas isolantes, calçado sem componentes metálicos e óculos de proteção são obrigatórios na atividade.',
      ],
    ],
    questionBank: [
      {
        question: 'Qual é a primeira medida de segurança antes de intervir em um circuito elétrico?',
        options: [
          'Desenergizar, bloquear, sinalizar e testar ausência de tensão',
          'Trabalhar rapidamente usando apenas luva de pano',
          'Aumentar a corrente do disjuntor geral',
        ],
        correctIndex: 0,
      },
      {
        question: 'Qual dispositivo protege contra choques por fuga de corrente no canteiro?',
        options: [
          'Interruptor simples de embutir',
          'Dispositivo Diferencial Residual (DR)',
          'Fita isolante comum',
        ],
        correctIndex: 1,
      },
      {
        question: 'Como devem ser as ferramentas manuais usadas em instalações elétricas?',
        options: [
          'Com cabo metálico exposto para dissipar calor',
          'Com isolação certificada e íntegra, sem trincas ou desgaste',
          'Qualquer alicate comum serve',
        ],
        correctIndex: 1,
      },
      {
        question: 'O que significa o procedimento de bloqueio e etiquetagem (LOTO)?',
        options: [
          'Impedir a reenergização acidental enquanto houver equipe trabalhando no circuito',
          'Pintar os cabos de laranja',
          'Guardar as ferramentas no almoxarifado',
        ],
        correctIndex: 0,
      },
      {
        question: 'Quem pode realizar intervenções em instalações elétricas segundo a NR-10?',
        options: [
          'Qualquer ajudante disponível no momento',
          'Profissional qualificado, capacitado e formalmente autorizado',
          'Apenas o proprietário do imóvel',
        ],
        correctIndex: 1,
      },
      {
        question: 'Qual cuidado é indispensável nos quadros provisórios de obra?',
        options: [
          'Deixar a porta aberta para ventilar',
          'Aterramento adequado, proteção contra chuva e identificação dos circuitos',
          'Ligar várias extensões sem plugue industrial',
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'nr35',
    code: 'OCO-NR35',
    title: 'Trabalho em Altura na Construção (NR-35)',
    hours: '8h',
    level: 'Norma Técnica',
    description:
      'Sistemas de ancoragem, cinto tipo paraquedista, talabarte duplo e prevenção de quedas acima de 2m.',
    summaryVariants: [
      [
        'Considera-se trabalho em altura toda atividade executada acima de 2,00 metros do nível inferior com risco de queda.',
        'O cinto de segurança tipo paraquedista com talabarte duplo deve permanecer conectado a ponto de ancoragem certificado.',
        'Andaimes, escadas e linhas de vida precisam de inspeção diária e isolamento da área abaixo contra queda de objetos.',
      ],
      [
        'Condições climáticas adversas (vento forte ou chuva) exigem paralisação imediata das atividades externas em altura.',
        'A Permissão de Trabalho (PT) e o check-up das condições físicas do trabalhador antecedem o acesso às frentes elevadas.',
        'O sistema trava-quedas reduz a força de impacto e evita o contato com o solo em caso de falha de apoio.',
      ],
    ],
    questionBank: [
      {
        question: 'A partir de qual altura a NR-35 classifica a atividade como trabalho em altura?',
        options: [
          'Acima de 1,00 metro',
          'Acima de 2,00 metros do nível inferior, onde haja risco de queda',
          'Apenas acima de 10,00 metros',
        ],
        correctIndex: 1,
      },
      {
        question: 'Qual equipamento de proteção individual é obrigatório no trabalho em altura?',
        options: [
          'Cinto de segurança tipo paraquedista conectado a sistema de ancoragem',
          'Apenas capacete sem jugular',
          'Cinto abdominal simples sem talabarte',
        ],
        correctIndex: 0,
      },
      {
        question: 'Para que serve o talabarte duplo (em Y)?',
        options: [
          'Permitir movimentação contínua mantendo sempre um gancho ancorado',
          'Pendurar baldes de argamassa',
          'Substituir o guarda-corpo do andaime',
        ],
        correctIndex: 0,
      },
      {
        question: 'O que deve ser feito na área logo abaixo de um serviço em altura?',
        options: [
          'Liberar a passagem normal de pedestres',
          'Isolar e sinalizar o perímetro para evitar acidentes com queda de materiais',
          'Estacionar veículos próximos ao andaime',
        ],
        correctIndex: 1,
      },
      {
        question: 'Como proceder em caso de chuva intensa ou ventos fortes durante serviço em fachada?',
        options: [
          'Acelerar o ritmo para terminar logo',
          'Paralisar imediatamente a atividade até o retorno das condições seguras',
          'Retirar o cinto para ter mais mobilidade',
        ],
        correctIndex: 1,
      },
      {
        question: 'Qual detalhe é essencial no capacete usado em trabalho em altura?',
        options: [
          'Possuir fita jugular ajustada para não cair da cabeça',
          'Ser usado virado para trás',
          'Não ter carneira interna',
        ],
        correctIndex: 0,
      },
    ],
  },
];

const PRACTICAL_GUIDES: PracticalGuide[] = [
  {
    id: 'planilha-orcamento',
    title: 'Planilha Mestre de Orçamento e BDI',
    format: 'Modelo Interativo + XLS',
    description:
      'Estrutura pronta para separar mão de obra, materiais, encargos e margem de lucro sem prejuízo.',
    previewHighlights: [
      'Composição automática de custos diretos e indiretos por etapa',
      'Cálculo de BDI e reserva para imprevistos técnicos',
      'Resumo executivo pronto para apresentar ao cliente',
    ],
    checkoutUrl: CHECKOUT_URL,
  },
  {
    id: 'guia-fiscalizacao',
    title: 'Guia de Conferência de Acabamento e Entrega',
    format: 'Checklist Técnico OneClickObra',
    description:
      'Roteiro prático com mais de 40 pontos de inspeção para pisos, esquadrias, pintura e hidráulica.',
    previewHighlights: [
      'Teste de caimento em áreas molhadas e ralos',
      'Verificação de nivelamento e oco em revestimentos cerâmicos',
      'Termo de entrega técnica assinado entre profissional e cliente',
    ],
    checkoutUrl: CHECKOUT_URL,
  },
];

function buildStudyPack(course: CourseModule, previousVariant = -1): StudyPack {
  const nextVariant = (previousVariant + 1) % course.summaryVariants.length;
  const rotatedQuestions = [...course.questionBank]
    .sort(() => Math.random() - 0.5)
    .slice(0, 5);

  return {
    variantIndex: nextVariant,
    summaryPoints: course.summaryVariants[nextVariant],
    questions: rotatedQuestions,
  };
}

function formatCpf(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  return digits
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

export default function LearnPage() {
  const [selectedCourse, setSelectedCourse] = useState<CourseModule | null>(null);
  const [studyPack, setStudyPack] = useState<StudyPack | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [studentCpf, setStudentCpf] = useState('');
  const [certificateCode, setCertificateCode] = useState<string | null>(null);

  // Modale interactive pour les guides pratiques
  const [activeGuide, setActiveGuide] = useState<PracticalGuide | null>(null);

  const openCourseModal = (course: CourseModule) => {
    setSelectedCourse(course);
    // Génère un nouveau résumé technique et un nouveau tirage de 5 questions à chaque ouverture
    setStudyPack((prev) => buildStudyPack(course, prev?.variantIndex ?? -1));
    setAnswers({});
    setQuizSubmitted(false);
    setCertificateCode(null);
  };

  const regenerateAiPack = () => {
    if (!selectedCourse) return;
    setStudyPack((prev) => buildStudyPack(selectedCourse, prev?.variantIndex ?? 0));
    setAnswers({});
    setQuizSubmitted(false);
    setCertificateCode(null);
  };

  const score =
    studyPack?.questions.reduce(
      (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
      0
    ) ?? 0;

  const passedQuiz = quizSubmitted && score >= 4;

  const handleEmitCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourse || !passedQuiz || !studentName.trim() || studentCpf.replace(/\D/g, '').length < 11) {
      return;
    }
    const randomSuffix = Math.random().toString(36).substring(2, 7).toUpperCase();
    setCertificateCode(`${selectedCourse.code}-2026-${randomSuffix}`);
  };

  const handleGuideOpen = (guide: PracticalGuide) => {
    const url = guide.checkoutUrl || CHECKOUT_URL;
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      setActiveGuide(guide);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-slate-900">
      <PageHero
        section="learn"
        badge="Capacitação & Selos"
        title="Conhecimento prático para elevar o padrão da sua obra"
        subtitle="Estude resumos técnicos objetivos, valide seus conhecimentos com nossa avaliação rápida e emita seu selo digital OneClickObra."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Section Cursos e capacitações */}
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
            Cursos e capacitações
          </p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Qualificação rápida com selo verificável
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {COURSES.map((course) => (
              <div
                key={course.id}
                className="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-[#FFFDF9] p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#EA580C]/70 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#F3EDE2] px-3 py-1 text-xs font-bold text-slate-800">
                      {course.level}
                    </span>
                    <span className="text-xs font-semibold text-[#EA580C]">
                      Carga horária: {course.hours}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-slate-900">{course.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {course.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-stone-200/70 pt-4">
                  <button
                    type="button"
                    onClick={() => openCourseModal(course)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#EA580C] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#C2410C]"
                  >
                    <Award size={17} />
                    <span>Emitir selo grátis</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section Guias práticos e planilhas */}
        <div className="mt-14">
          <p className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
            Guias práticos e planilhas
          </p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Materiais de apoio direto na plataforma
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PRACTICAL_GUIDES.map((guide) => (
              <div
                key={guide.id}
                className="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-[#FFFDF9] p-6 shadow-sm transition hover:border-[#EA580C]/60"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EDE2] px-3 py-1 text-xs font-semibold text-slate-800">
                    <FileText size={13} className="text-[#EA580C]" />
                    <span>{guide.format}</span>
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-slate-900">{guide.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {guide.description}
                  </p>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => handleGuideOpen(guide)}
                    className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-[#FAF7F2] px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:border-[#EA580C] hover:bg-[#F3EDE2] hover:text-[#EA580C]"
                  >
                    <BookOpen size={16} />
                    <span>Acessar material interativo</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MODALE MINI-LEÇON IA + QUIZ 5 QUESTIONS + CERTIFICAT DIGITAL */}
      {selectedCourse && studyPack && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/65 p-4 backdrop-blur-xs"
          onClick={() => setSelectedCourse(null)}
        >
          <div
            className="my-8 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-stone-200 bg-[#FFFDF9] p-6 text-slate-900 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-3 py-0.5 text-xs font-bold text-[#EA580C]">
                    <Sparkles size={13} /> Assistente Técnico IA
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    Carga horária: {selectedCourse.hours}
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-extrabold text-slate-900">
                  {selectedCourse.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                aria-label="Fechar"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-[#F3EDE2] hover:text-slate-900"
              >
                <X size={20} />
              </button>
            </div>

            {/* Étape 1 : Résumé technique en 3 points clés */}
            <div className="mt-5 rounded-xl border border-stone-200 bg-[#FAF7F2] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-extrabold text-slate-900">
                  1. Resumo Técnico Prático (3 pontos-chave)
                </h4>
                <button
                  type="button"
                  onClick={regenerateAiPack}
                  className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-[#FFFDF9] px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-[#EA580C] hover:text-[#EA580C]"
                >
                  <RefreshCw size={12} />
                  <span>Novo resumo e perguntas (IA)</span>
                </button>
              </div>

              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {studyPack.summaryPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#EA580C]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Étape 2 : Mini-quiz rapide de 5 questions */}
            <div className="mt-6">
              <h4 className="text-sm font-extrabold text-slate-900">
                2. Validação Rápida (5 perguntas — acerte pelo menos 4)
              </h4>

              <div className="mt-3 space-y-4">
                {studyPack.questions.map((q, qIndex) => (
                  <div
                    key={qIndex}
                    className="rounded-xl border border-stone-200/90 bg-[#FAF7F2] p-4"
                  >
                    <p className="text-sm font-bold text-slate-900">
                      {qIndex + 1}. {q.question}
                    </p>
                    <div className="mt-2.5 space-y-2">
                      {q.options.map((opt, optIndex) => {
                        const checked = answers[qIndex] === optIndex;
                        return (
                          <label
                            key={optIndex}
                            className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-xs font-medium transition sm:text-sm ${
                              checked
                                ? 'border-[#EA580C] bg-orange-50/70 text-slate-900'
                                : 'border-stone-200 bg-[#FFFDF9] text-slate-700 hover:border-stone-300'
                            }`}
                          >
                            <input
                              type="radio"
                              name={`q-${qIndex}`}
                              checked={checked}
                              onChange={() => {
                                setAnswers((prev) => ({ ...prev, [qIndex]: optIndex }));
                                setQuizSubmitted(false);
                              }}
                              className="accent-[#EA580C]"
                            />
                            <span>{opt}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={Object.keys(answers).length < studyPack.questions.length}
                  onClick={() => setQuizSubmitted(true)}
                  className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Validar respostas
                </button>

                {quizSubmitted && (
                  <div className="flex items-center gap-2 text-sm font-bold">
                    {passedQuiz ? (
                      <span className="inline-flex items-center gap-1.5 text-emerald-700">
                        <CheckCircle2 size={17} /> Aprovado! ({score}/5 acertos)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-red-600">
                        <XCircle size={17} /> Você acertou {score}/5. Revise o resumo e tente
                        novamente.
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Étape 3 : Formulaire Nom / CPF puis Certificat / Selo digital OneClickObra */}
            {passedQuiz && (
              <div className="mt-6 border-t border-stone-200 pt-6">
                <h4 className="text-sm font-extrabold text-slate-900">
                  3. Emissão do Selo Digital OneClickObra
                </h4>

                <form onSubmit={handleEmitCertificate} className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Nome completo
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: João da Silva"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-stone-300 bg-[#FAF7F2] px-3.5 py-2 text-sm text-slate-900 focus:border-[#EA580C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      CPF
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="000.000.000-00"
                      value={studentCpf}
                      onChange={(e) => setStudentCpf(formatCpf(e.target.value))}
                      className="mt-1 w-full rounded-xl border border-stone-300 bg-[#FAF7F2] px-3.5 py-2 text-sm text-slate-900 focus:border-[#EA580C] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#C2410C]"
                    >
                      <Award size={16} />
                      <span>Gerar Certificado / Selo Digital</span>
                    </button>
                  </div>
                </form>

                {certificateCode && (
                  <div className="mt-6 rounded-2xl border-2 border-[#EA580C] bg-slate-900 p-6 text-white shadow-lg">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 pb-3">
                      <span className="text-sm font-extrabold tracking-tight">
                        One<span className="text-[#F97316]">Click</span>Obra — SELO VERIFICADO
                      </span>
                      <span className="rounded-full bg-[#EA580C]/20 px-3 py-0.5 text-xs font-mono font-bold text-[#FB923C]">
                        {certificateCode}
                      </span>
                    </div>

                    <p className="mt-4 text-xs uppercase tracking-wider text-slate-400">
                      Certificamos que
                    </p>
                    <p className="mt-1 text-xl font-extrabold text-white">{studentName}</p>
                    <p className="text-xs text-slate-300">CPF: {studentCpf}</p>

                    <p className="mt-3 text-sm text-slate-200">
                      concluiu com êxito a avaliação técnica de{' '}
                      <strong className="text-[#FB923C]">{selectedCourse.title}</strong>, com
                      carga horária de <strong>{selectedCourse.hours}</strong>.
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4 text-xs text-slate-400">
                      <span>
                        Emitido em {new Date().toLocaleDateString('pt-BR')} • Validação
                        OneClickObra
                      </span>
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-slate-900 transition hover:bg-slate-100"
                      >
                        <Printer size={14} />
                        <span>Imprimir / Salvar PDF</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modale interactive pour les Guias práticos e planilhas */}
      {activeGuide && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setActiveGuide(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-stone-200 bg-[#FFFDF9] p-6 text-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="rounded-full bg-[#F3EDE2] px-3 py-1 text-xs font-semibold text-[#EA580C]">
                  {activeGuide.format}
                </span>
                <h3 className="mt-2 text-xl font-extrabold text-slate-900">
                  {activeGuide.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-[#F3EDE2]"
              >
                <X size={20} />
              </button>
            </div>

            <p className="mt-3 text-sm text-slate-600">{activeGuide.description}</p>

            <div className="mt-4 space-y-2 rounded-xl border border-stone-200 bg-[#FAF7F2] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                O que está incluído:
              </p>
              {activeGuide.previewHighlights.map((item) => (
                <div key={item} className="flex items-start gap-2 text-sm text-slate-800">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#EA580C]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <ShieldAlert size={14} className="text-[#EA580C]" />
                <span>Pronto para vincular seu link em CHECKOUT_URL</span>
              </span>
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                className="rounded-full bg-[#EA580C] px-5 py-2 text-sm font-semibold text-white hover:bg-[#C2410C]"
              >
                Concluir visualização
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}