import React, { useState } from 'react';
import {
  Calculator,
  CheckSquare,
  Crown,
  ExternalLink,
  FileSpreadsheet,
  NotebookPen,
  Plus,
  Printer,
  Sparkles,
  Trash2,
} from 'lucide-react';
import PageHero from '@/components/PageHero';

// Remplacez par votre futur lien Kiwify / Mercado Pago / Pix :
const PRO_CHECKOUT_URL = '';

interface QuoteItem {
  id: string;
  stage: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
}

interface ChecklistTask {
  id: string;
  phase: string;
  label: string;
  done: boolean;
}

const TOOL_CARDS = [
  {
    id: 'calc' as const,
    title: 'Calculadora de Materiais',
    badge: 'Cálculo rápido',
    description:
      'Estime tijolos, cimento, areia, argamassa e piso por m² com margem de segurança.',
    image:
      'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=80',
    alt: 'Ferramentas e medição técnica em obra',
    icon: Calculator,
  },
  {
    id: 'quote' as const,
    title: 'Guia de Orçamento',
    badge: 'Proposta PDF',
    description:
      'Monte orçamentos profissionais por etapa com valores unitários, totais automáticos e impressão.',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80',
    alt: 'Plantas arquitetônicas e planejamento financeiro da obra',
    icon: FileSpreadsheet,
  },
  {
    id: 'checklist' as const,
    title: 'Checklist de Etapas',
    badge: 'Controle de obra',
    description:
      'Acompanhe fundação, alvenaria, instalações e acabamento sem esquecer nenhum item.',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1000&q=80',
    alt: 'Acompanhamento de etapas da construção civil',
    icon: CheckSquare,
  },
];

export default function ToolsPage() {
  const [activeTab, setActiveTab] = useState<'calc' | 'quote' | 'checklist'>('quote');

  // 1. Calculadora de Materiais
  const [areaM2, setAreaM2] = useState<number>(45);
  const [wastePercent, setWastePercent] = useState<number>(10);
  const effectiveArea = areaM2 * (1 + wastePercent / 100);
  const bricksEstimate = Math.ceil(effectiveArea * 25);
  const cementBagsEstimate = Math.ceil(effectiveArea * 0.35);
  const sandM3Estimate = (effectiveArea * 0.045).toFixed(2);
  const mortarBagsEstimate = Math.ceil(effectiveArea * 0.25);

  // 2. Gerador de Orçamento Profissional
  const [clientName, setClientName] = useState('Residencial Vila Nova');
  const [professionalName, setProfessionalName] = useState('Eng. Carlos Mendes');
  const [items, setItems] = useState<QuoteItem[]>([
    {
      id: '1',
      stage: 'Alvenaria e Reboco',
      description: 'Levantamento de parede em bloco cerâmico e chapisco/reboco',
      quantity: 45,
      unit: 'm²',
      unitPrice: 95,
    },
    {
      id: '2',
      stage: 'Revestimento e Piso',
      description: 'Assentamento de porcelanato retificado com rejunte',
      quantity: 45,
      unit: 'm²',
      unitPrice: 75,
    },
  ]);

  const addStage = () => {
    setItems((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        stage: `Etapa ${prev.length + 1}`,
        description: 'Descrição do serviço ou material',
        quantity: 1,
        unit: 'un',
        unitPrice: 0,
      },
    ]);
  };

  const updateItem = <K extends keyof QuoteItem>(
    id: string,
    field: K,
    value: QuoteItem[K]
  ) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => (prev.length > 1 ? prev.filter((item) => item.id !== id) : prev));
  };

  const totalQuote = items.reduce(
    (sum, item) => sum + Number(item.quantity || 0) * Number(item.unitPrice || 0),
    0
  );

  // 3. Checklist & Diário de Obra
  const [tasks, setTasks] = useState<ChecklistTask[]>([
    { id: 't1', phase: 'Fundação', label: 'Conferência de gabarito, nível e ferragem', done: true },
    { id: 't2', phase: 'Alvenaria', label: 'Prumo, esquadro e vergas nas aberturas', done: true },
    { id: 't3', phase: 'Instalações', label: 'Teste de pressão hidráulica antes do reboco', done: false },
    { id: 't4', phase: 'Acabamento', label: 'Impermeabilização de áreas molhadas', done: false },
  ]);
  const [diaryNote, setDiaryNote] = useState(
    'Equipe completa em obra. Concretagem da viga baldrame concluída dentro do prazo.'
  );
  const [proModalOpen, setProModalOpen] = useState(false);

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const handleProClick = () => {
    if (PRO_CHECKOUT_URL) {
      window.open(PRO_CHECKOUT_URL, '_blank', 'noopener,noreferrer');
    } else {
      setProModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-slate-900">
      <PageHero
        section="tools"
        badge="Ferramentas & Gestão"
        title="Ferramentas práticas para planejar, calcular e orçar sua obra"
        subtitle="Calcule materiais por m², monte orçamentos profissionais prontos para envio e acompanhe cada etapa do canteiro."
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* 3 Cartes supérieures avec images réelles et fiables */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TOOL_CARDS.map((card) => {
            const Icon = card.icon;
            const selected = activeTab === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setActiveTab(card.id)}
                className={`group overflow-hidden rounded-2xl border text-left transition-all duration-200 ${
                  selected
                    ? 'border-[#EA580C] bg-[#FFFDF9] shadow-lg ring-2 ring-[#EA580C]/20'
                    : 'border-stone-200/90 bg-[#FFFDF9] shadow-sm hover:-translate-y-1 hover:border-[#EA580C]/60 hover:shadow-md'
                }`}
              >
                <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                  <img
                    src={card.image}
                    alt={card.alt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-slate-900/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                    {card.badge}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${
                        selected
                          ? 'bg-[#EA580C] text-white'
                          : 'bg-orange-100/80 text-[#EA580C] group-hover:bg-[#EA580C] group-hover:text-white'
                      }`}
                    >
                      <Icon size={18} />
                    </span>
                    <h2 className="text-base font-bold text-slate-900">{card.title}</h2>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {card.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Zone interactive principale */}
        <div className="mt-10 rounded-2xl border border-stone-200/90 bg-[#FFFDF9] p-6 shadow-sm sm:p-8">
          {activeTab === 'calc' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200/80 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                    Calculadora de Materiais
                  </span>
                  <h3 className="mt-1 text-xl font-extrabold text-slate-900">
                    Estimativa Rápida por Área (m²)
                  </h3>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide text-slate-700">
                    Área da obra ou parede (m²)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={areaM2}
                    onChange={(e) => setAreaM2(Math.max(1, Number(e.target.value)))}
                    className="mt-2 w-full rounded-xl border border-stone-300 bg-[#FAF7F2] px-4 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#EA580C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide text-slate-700">
                    Margem de perda (%)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={30}
                    value={wastePercent}
                    onChange={(e) => setWastePercent(Math.max(0, Number(e.target.value)))}
                    className="mt-2 w-full rounded-xl border border-stone-300 bg-[#FAF7F2] px-4 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#EA580C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
                <div className="rounded-xl border border-stone-200/80 bg-[#FAF7F2] p-4">
                  <p className="text-xs font-medium text-slate-500">Blocos / Tijolos</p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-900">
                    {bricksEstimate} <span className="text-xs font-semibold">un</span>
                  </p>
                </div>
                <div className="rounded-xl border border-stone-200/80 bg-[#FAF7F2] p-4">
                  <p className="text-xs font-medium text-slate-500">Cimento (50kg)</p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-900">
                    {cementBagsEstimate} <span className="text-xs font-semibold">sacos</span>
                  </p>
                </div>
                <div className="rounded-xl border border-stone-200/80 bg-[#FAF7F2] p-4">
                  <p className="text-xs font-medium text-slate-500">Areia Média</p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-900">
                    {sandM3Estimate} <span className="text-xs font-semibold">m³</span>
                  </p>
                </div>
                <div className="rounded-xl border border-stone-200/80 bg-[#FAF7F2] p-4">
                  <p className="text-xs font-medium text-slate-500">Argamassa (20kg)</p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-900">
                    {mortarBagsEstimate} <span className="text-xs font-semibold">sacos</span>
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'quote' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200/80 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                    Guia de Orçamento
                  </span>
                  <h3 className="mt-1 text-xl font-extrabold text-slate-900">
                    Gerador de Orçamento Profissional
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {/* Bouton unique et propre "+ Adicionar etapa" */}
                  <button
                    type="button"
                    onClick={addStage}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#EA580C] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#C2410C] sm:text-sm"
                  >
                    <Plus size={16} />
                    <span>Adicionar etapa</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-[#FAF7F2] px-4 py-2 text-xs font-semibold text-slate-800 transition hover:bg-[#F3EDE2] sm:text-sm"
                  >
                    <Printer size={15} />
                    <span>Imprimir / PDF</span>
                  </button>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-600">
                    Cliente / Obra
                  </label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-[#FAF7F2] px-3.5 py-2 text-sm text-slate-900 focus:border-[#EA580C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">
                    Profissional / Empresa
                  </label>
                  <input
                    type="text"
                    value={professionalName}
                    onChange={(e) => setProfessionalName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-[#FAF7F2] px-3.5 py-2 text-sm text-slate-900 focus:border-[#EA580C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {items.map((item) => {
                  const rowTotal = Number(item.quantity || 0) * Number(item.unitPrice || 0);
                  return (
                    <div
                      key={item.id}
                      className="grid grid-cols-1 items-end gap-3 rounded-xl border border-stone-200/90 bg-[#FAF7F2] p-4 lg:grid-cols-12"
                    >
                      <div className="lg:col-span-3">
                        <label className="block text-[11px] font-semibold text-slate-500">
                          Etapa
                        </label>
                        <input
                          type="text"
                          value={item.stage}
                          onChange={(e) => updateItem(item.id, 'stage', e.target.value)}
                          className="mt-1 w-full rounded-lg border border-stone-300 bg-[#FFFDF9] px-3 py-1.5 text-sm font-semibold text-slate-900"
                        />
                      </div>

                      <div className="lg:col-span-4">
                        <label className="block text-[11px] font-semibold text-slate-500">
                          Descrição
                        </label>
                        <input
                          type="text"
                          value={item.description}
                          onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                          className="mt-1 w-full rounded-lg border border-stone-300 bg-[#FFFDF9] px-3 py-1.5 text-sm text-slate-800"
                        />
                      </div>

                      <div className="grid grid-cols-3 gap-2 lg:col-span-4">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500">
                            Qtd
                          </label>
                          <input
                            type="number"
                            min={0}
                            value={item.quantity}
                            onChange={(e) =>
                              updateItem(item.id, 'quantity', Number(e.target.value))
                            }
                            className="mt-1 w-full rounded-lg border border-stone-300 bg-[#FFFDF9] px-2.5 py-1.5 text-sm text-slate-900"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500">
                            Unid.
                          </label>
                          <input
                            type="text"
                            value={item.unit}
                            onChange={(e) => updateItem(item.id, 'unit', e.target.value)}
                            className="mt-1 w-full rounded-lg border border-stone-300 bg-[#FFFDF9] px-2.5 py-1.5 text-sm text-slate-900"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500">
                            Valor (R$)
                          </label>
                          <input
                            type="number"
                            min={0}
                            value={item.unitPrice}
                            onChange={(e) =>
                              updateItem(item.id, 'unitPrice', Number(e.target.value))
                            }
                            className="mt-1 w-full rounded-lg border border-stone-300 bg-[#FFFDF9] px-2.5 py-1.5 text-sm text-slate-900"
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 lg:col-span-1 lg:justify-end">
                        <span className="text-xs font-bold text-slate-800 lg:hidden">
                          Subtotal: R$ {rowTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label="Remover etapa"
                          className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-stone-200 bg-[#F3EDE2] px-5 py-4">
                <span className="text-sm font-semibold text-slate-700">
                  Total estimado do orçamento
                </span>
                <span className="text-2xl font-extrabold text-slate-900">
                  R$ {totalQuote.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          )}

          {activeTab === 'checklist' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                  Checklist de Etapas
                </span>
                <h3 className="mt-1 text-xl font-extrabold text-slate-900">
                  Conferência Técnica de Obra
                </h3>
                <div className="mt-4 space-y-2.5">
                  {tasks.map((task) => (
                    <label
                      key={task.id}
                      className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-stone-200 bg-[#FAF7F2] px-4 py-3 transition hover:border-[#EA580C]/50"
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={task.done}
                          onChange={() => toggleTask(task.id)}
                          className="h-4 w-4 accent-[#EA580C]"
                        />
                        <span
                          className={`text-sm font-medium ${
                            task.done ? 'text-slate-400 line-through' : 'text-slate-900'
                          }`}
                        >
                          {task.label}
                        </span>
                      </div>
                      <span className="rounded-full bg-[#F3EDE2] px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                        {task.phase}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-stone-200 bg-[#FAF7F2] p-5">
                  <div className="flex items-center gap-2 text-slate-900">
                    <NotebookPen size={18} className="text-[#EA580C]" />
                    <h4 className="text-base font-bold">Diário de Obra</h4>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Registre ocorrências, clima, equipe presente e entregas do dia.
                  </p>
                  <textarea
                    rows={5}
                    value={diaryNote}
                    onChange={(e) => setDiaryNote(e.target.value)}
                    className="mt-3 w-full rounded-xl border border-stone-300 bg-[#FFFDF9] p-3 text-sm text-slate-800 focus:border-[#EA580C] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Encart OneClickObra PRO prêt à recevoir le lien Pix / Kiwify / Mercado Pago */}
          <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-orange-300/70 bg-gradient-to-r from-slate-900 via-slate-900 to-zinc-900 p-6 text-white shadow-md sm:flex-row sm:items-center">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-[#EA580C]/20 px-3 py-0.5 text-xs font-bold text-[#FB923C]">
                <Crown size={14} />
                <span>ONECLICKOBRA PRO</span>
              </div>
              <h4 className="text-lg font-extrabold text-white">
                Orçamentos ilimitados sem marca d&apos;água + sua logo no PDF
              </h4>
              <p className="text-xs text-slate-300 sm:text-sm">
                Destaque suas propostas comerciais, salve modelos recorrentes e envie relatórios
                personalizados aos seus clientes.
              </p>
            </div>

            <button
              type="button"
              onClick={handleProClick}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#EA580C] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#C2410C]"
            >
              <Sparkles size={16} />
              <span>Ativar OneClickObra PRO</span>
              <ExternalLink size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Modale d'aperçu si PRO_CHECKOUT_URL n'est pas encore renseigné */}
      {proModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setProModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-stone-200 bg-[#FFFDF9] p-6 text-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#EA580C]">
              <Crown size={14} /> OneClickObra PRO
            </span>
            <h3 className="mt-3 text-xl font-extrabold text-slate-900">
              Assinatura Profissional
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Inclui orçamentos ilimitados sem marca d&apos;água, inserção do logotipo da sua
              empresa no PDF e histórico completo do Diário de Obra.
            </p>
            <div className="mt-4 rounded-xl border border-stone-200 bg-[#FAF7F2] p-3.5 text-xs text-slate-600">
              Configure a constante <code className="font-bold text-slate-900">PRO_CHECKOUT_URL</code>{' '}
              em <code className="font-bold text-slate-900">ToolsPage.tsx</code> com seu link Pix,
              Kiwify ou Mercado Pago para abrir o checkout diretamente.
            </div>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setProModalOpen(false)}
                className="rounded-full bg-[#EA580C] px-5 py-2 text-sm font-semibold text-white hover:bg-[#C2410C]"
              >
                Entendi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}