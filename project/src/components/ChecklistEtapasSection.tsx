import React, { useState } from 'react';
import {
  Cloud,
  CloudRain,
  Crown,
  FileDown,
  type LucideIcon,
  NotebookPen,
  Sun,
  Trash2,
} from 'lucide-react';

export type ChecklistStage =
  | 'Fundação'
  | 'Alvenaria'
  | 'Instalações'
  | 'Acabamento'
  | 'Elétrica'
  | 'Pintura'
  | 'Outros';

export type WeatherCondition = 'Ensolarado' | 'Nublado' | 'Chuvoso';

export interface ChecklistTask {
  id: string;
  phase: ChecklistStage;
  label: string;
  done: boolean;
  isCustom?: boolean;
}

export interface ChecklistEtapasSectionProps {
  /**
   * Controle Freemium:
   * - false (padrão): limite de 3 itens adicionados + marca d'água no PDF
   * - true (PRO): itens ilimitados + PDF limpo com cabeçalho da empresa
   */
  isProUser?: boolean;
  /** Callback opcional para abrir o checkout ou modal do plano OneClickObra PRO */
  onUpgradeClick?: () => void;
}

const STAGE_OPTIONS: ChecklistStage[] = [
  'Fundação',
  'Alvenaria',
  'Instalações',
  'Acabamento',
  'Elétrica',
  'Pintura',
  'Outros',
];

const WEATHER_OPTIONS: {
  value: WeatherCondition;
  label: string;
  icon: LucideIcon;
}[] = [
  { value: 'Ensolarado', label: 'Ensolarado', icon: Sun },
  { value: 'Nublado', label: 'Nublado', icon: Cloud },
  { value: 'Chuvoso', label: 'Chuvoso', icon: CloudRain },
];

const INITIAL_TASKS: ChecklistTask[] = [
  {
    id: 't1',
    phase: 'Fundação',
    label: 'Conferência de gabarito, nível e ferragem',
    done: true,
    isCustom: false,
  },
  {
    id: 't2',
    phase: 'Alvenaria',
    label: 'Prumo, esquadro e vergas nas aberturas',
    done: true,
    isCustom: false,
  },
  {
    id: 't3',
    phase: 'Instalações',
    label: 'Teste de pressão hidráulica antes do reboco',
    done: false,
    isCustom: false,
  },
  {
    id: 't4',
    phase: 'Acabamento',
    label: 'Impermeabilização de áreas molhadas',
    done: false,
    isCustom: false,
  },
];

const FREE_CUSTOM_ITEMS_LIMIT = 3;

function getTodayLocalIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatDatePtBr(isoDate: string): string {
  if (!isoDate) return new Date().toLocaleDateString('pt-BR');
  const [year, month, day] = isoDate.split('-');
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year}`;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildPrintableReportHtml(params: {
  isProUser: boolean;
  companyName: string;
  diaryDate: string;
  weather: WeatherCondition;
  tasks: ChecklistTask[];
  diaryNote: string;
}): string {
  const { isProUser, companyName, diaryDate, weather, tasks, diaryNote } = params;
  const formattedDate = formatDatePtBr(diaryDate);
  const completedCount = tasks.filter((t) => t.done).length;
  const displayCompany = companyName.trim() || 'Sua Empresa / Responsável Técnico';

  const tasksRowsHtml = tasks
    .map((task) => {
      const statusLabel = task.done ? 'Concluído' : 'Pendente';
      const statusClass = task.done ? 'status-done' : 'status-pending';
      const checkSymbol = task.done ? '&#10003;' : '';
      return `
        <tr>
          <td class="col-check">
            <span class="checkbox ${task.done ? 'checked' : ''}">${checkSymbol}</span>
          </td>
          <td class="col-desc ${task.done ? 'text-done' : ''}">${escapeHtml(task.label)}</td>
          <td class="col-stage"><span class="stage-pill">${escapeHtml(task.phase)}</span></td>
          <td class="col-status"><span class="status-pill ${statusClass}">${statusLabel}</span></td>
        </tr>
      `;
    })
    .join('');

  const headerHtml = isProUser
    ? `
      <header class="pro-header">
        <div class="pro-brand-area">
          <div class="pro-logo-box">
            <span>LOGO DA<br/>EMPRESA</span>
          </div>
          <div>
            <p class="pro-company-label">Responsável Técnico / Empresa</p>
            <h2 class="pro-company-name">${escapeHtml(displayCompany)}</h2>
          </div>
        </div>
        <div class="pro-doc-meta">
          <span class="doc-tag-pro">RELATÓRIO TÉCNICO</span>
          <p class="meta-small">Emitido em ${escapeHtml(formattedDate)}</p>
        </div>
      </header>
    `
    : `
      <header class="free-header">
        <div>
          <span class="brand-name">One<span class="brand-accent">Click</span>Obra</span>
          <p class="brand-sub">Conferência Técnica e Diário de Obra</p>
        </div>
        <div class="free-doc-meta">
          <p class="meta-small">Data: <strong>${escapeHtml(formattedDate)}</strong></p>
        </div>
      </header>
    `;

  const watermarkHtml = isProUser
    ? ''
    : `
      <div class="watermark-bg" aria-hidden="true">
        Gerado gratuitamente em OneClickObra.com.br
      </div>
      <footer class="free-footer">
        Gerado gratuitamente em OneClickObra.com.br
      </footer>
    `;

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <title>Relatório de Conferência Técnica e Diário de Obra</title>
  <style>
    @page {
      size: A4;
      margin: 16mm;
    }
    * {
      box-sizing: border-box;
    }
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      color: #0f172a;
      background: #ffffff;
      margin: 0;
      padding: 0;
      line-height: 1.5;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .page-wrapper {
      position: relative;
      min-height: 255mm;
      display: flex;
      flex-direction: column;
    }
    .content {
      position: relative;
      z-index: 1;
      flex: 1;
    }
    .free-header,
    .pro-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 2px solid #e7e5e4;
      padding-bottom: 14px;
      margin-bottom: 20px;
    }
    .brand-name {
      font-size: 18px;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: #0f172a;
    }
    .brand-accent {
      color: #ea580c;
    }
    .brand-sub {
      margin: 2px 0 0;
      font-size: 11px;
      color: #64748b;
    }
    .pro-brand-area {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .pro-logo-box {
      width: 58px;
      height: 58px;
      border: 1.5px dashed #cbd5e1;
      border-radius: 10px;
      background: #faf7f2;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      font-size: 9px;
      font-weight: 700;
      color: #64748b;
      line-height: 1.25;
    }
    .pro-company-label {
      margin: 0;
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #64748b;
      font-weight: 700;
    }
    .pro-company-name {
      margin: 2px 0 0;
      font-size: 17px;
      font-weight: 800;
      color: #0f172a;
    }
    .pro-doc-meta,
    .free-doc-meta {
      text-align: right;
    }
    .doc-tag-pro {
      display: inline-block;
      background: #0f172a;
      color: #ffffff;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.06em;
      padding: 4px 10px;
      border-radius: 999px;
    }
    .meta-small {
      margin: 5px 0 0;
      font-size: 11px;
      color: #475569;
    }
    .report-title {
      margin: 0 0 14px;
      font-size: 20px;
      font-weight: 800;
      color: #0f172a;
    }
    .info-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      margin-bottom: 22px;
    }
    .info-card {
      background: #faf7f2;
      border: 1px solid #e7e5e4;
      border-radius: 10px;
      padding: 10px 12px;
    }
    .info-label {
      display: block;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #64748b;
    }
    .info-value {
      display: block;
      margin-top: 3px;
      font-size: 13px;
      font-weight: 700;
      color: #0f172a;
    }
    .section-heading {
      margin: 0 0 10px;
      font-size: 13px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #ea580c;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 24px;
      font-size: 12px;
    }
    th {
      text-align: left;
      background: #f3ede2;
      color: #334155;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      padding: 8px 10px;
      border-bottom: 1px solid #d6d3d1;
    }
    td {
      padding: 9px 10px;
      border-bottom: 1px solid #e7e5e4;
      vertical-align: middle;
    }
    .col-check {
      width: 34px;
      text-align: center;
    }
    .col-stage {
      width: 115px;
    }
    .col-status {
      width: 96px;
      text-align: right;
    }
    .checkbox {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 15px;
      height: 15px;
      border: 1.5px solid #94a3b8;
      border-radius: 4px;
      font-size: 11px;
      font-weight: 700;
      color: #ffffff;
    }
    .checkbox.checked {
      background: #ea580c;
      border-color: #ea580c;
    }
    .text-done {
      color: #475569;
    }
    .stage-pill {
      display: inline-block;
      background: #f3ede2;
      color: #334155;
      font-size: 10px;
      font-weight: 600;
      padding: 2px 8px;
      border-radius: 999px;
    }
    .status-pill {
      display: inline-block;
      font-size: 10px;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 999px;
    }
    .status-done {
      background: #dcfce7;
      color: #166534;
    }
    .status-pending {
      background: #fef3c7;
      color: #92400e;
    }
    .diary-box {
      background: #faf7f2;
      border: 1px solid #e7e5e4;
      border-radius: 10px;
      padding: 14px;
      font-size: 12.5px;
      color: #1e293b;
      white-space: pre-wrap;
      min-height: 90px;
    }
    .watermark-bg {
      position: fixed;
      top: 48%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(-30deg);
      font-size: 28px;
      font-weight: 800;
      color: rgba(15, 23, 42, 0.06);
      white-space: nowrap;
      pointer-events: none;
      z-index: 0;
    }
    .free-footer {
      margin-top: 28px;
      padding-top: 10px;
      border-top: 1px solid #e7e5e4;
      text-align: center;
      font-size: 11px;
      font-weight: 600;
      color: #64748b;
    }
  </style>
</head>
<body>
  <div class="page-wrapper">
    <div class="content">
      ${headerHtml}

      <h1 class="report-title">Relatório de Conferência Técnica e Diário de Obra</h1>

      <div class="info-grid">
        <div class="info-card">
          <span class="info-label">Data do Registro</span>
          <span class="info-value">${escapeHtml(formattedDate)}</span>
        </div>
        <div class="info-card">
          <span class="info-label">Condição Climática</span>
          <span class="info-value">${escapeHtml(weather)}</span>
        </div>
        <div class="info-card">
          <span class="info-label">Itens Conferidos</span>
          <span class="info-value">${completedCount} de ${tasks.length} concluídos</span>
        </div>
      </div>

      <h2 class="section-heading">Checklist de Etapas</h2>
      <table>
        <thead>
          <tr>
            <th class="col-check"></th>
            <th>Item de Verificação</th>
            <th class="col-stage">Etapa</th>
            <th class="col-status">Situação</th>
          </tr>
        </thead>
        <tbody>
          ${tasksRowsHtml}
        </tbody>
      </table>

      <h2 class="section-heading">Diário de Obra — Ocorrências do Dia</h2>
      <div class="diary-box">${
        diaryNote.trim()
          ? escapeHtml(diaryNote)
          : 'Nenhuma anotação registrada para esta data.'
      }</div>
    </div>

    ${watermarkHtml}
  </div>
</body>
</html>`;
}

export default function ChecklistEtapasSection({
  isProUser = false,
  onUpgradeClick,
}: ChecklistEtapasSectionProps) {
  const [tasks, setTasks] = useState<ChecklistTask[]>(INITIAL_TASKS);
  const [newTaskLabel, setNewTaskLabel] = useState('');
  const [newTaskStage, setNewTaskStage] = useState<ChecklistStage>('Fundação');
  const [limitWarning, setLimitWarning] = useState(false);

  const [diaryDate, setDiaryDate] = useState<string>(getTodayLocalIsoDate);
  const [weather, setWeather] = useState<WeatherCondition>('Ensolarado');
  const [diaryNote, setDiaryNote] = useState(
    'Equipe completa em obra. Concretagem da viga baldrame concluída dentro do prazo.'
  );
  const [proCompanyName, setProCompanyName] = useState('');

  const customTasksCount = tasks.filter((task) => task.isCustom).length;
  const completedCount = tasks.filter((task) => task.done).length;

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    );
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedLabel = newTaskLabel.trim();
    if (!trimmedLabel) return;

    if (!isProUser && customTasksCount >= FREE_CUSTOM_ITEMS_LIMIT) {
      setLimitWarning(true);
      return;
    }

    setTasks((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        phase: newTaskStage,
        label: trimmedLabel,
        done: false,
        isCustom: true,
      },
    ]);
    setNewTaskLabel('');
    setLimitWarning(false);
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    setLimitWarning(false);
  };

  const handleExportPdf = () => {
    const html = buildPrintableReportHtml({
      isProUser,
      companyName: proCompanyName,
      diaryDate,
      weather,
      tasks,
      diaryNote,
    });

    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.setAttribute('aria-hidden', 'true');
    document.body.appendChild(iframe);

    const frameDoc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!frameDoc || !iframe.contentWindow) {
      document.body.removeChild(iframe);
      return;
    }

    frameDoc.open();
    frameDoc.write(html);
    frameDoc.close();

    const cleanup = () => {
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    };

    iframe.contentWindow.addEventListener('afterprint', cleanup, { once: true });
    setTimeout(() => {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    }, 100);
    setTimeout(cleanup, 60_000);
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Coluna Esquerda: Checklist Dinâmico */}
      <div className="lg:col-span-7">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              Checklist de Etapas
            </span>
            <h3 className="mt-1 text-xl font-extrabold text-slate-900">
              Conferência Técnica de Obra
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full border border-stone-200 bg-[#FAF7F2] px-3 py-1 text-xs font-semibold text-slate-700">
              {completedCount}/{tasks.length} concluídos
            </span>
            {!isProUser && (
              <span className="rounded-full bg-[#F3EDE2] px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                Extras grátis: {customTasksCount}/{FREE_CUSTOM_ITEMS_LIMIT}
              </span>
            )}
          </div>
        </div>

        <div className="mt-4 space-y-2.5">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-stone-200 bg-[#FAF7F2] px-4 py-3 transition hover:border-[#EA580C]/50"
            >
              <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                  className="h-4 w-4 shrink-0 accent-[#EA580C]"
                />
                <span
                  className={`text-sm font-medium ${
                    task.done ? 'text-slate-400 line-through' : 'text-slate-900'
                  }`}
                >
                  {task.label}
                </span>
              </label>

              <div className="flex shrink-0 items-center gap-2">
                <span className="rounded-full bg-[#F3EDE2] px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                  {task.phase}
                </span>

                {task.isCustom && (
                  <button
                    type="button"
                    onClick={() => handleDeleteTask(task.id)}
                    aria-label={`Excluir ${task.label}`}
                    title="Excluir item"
                    className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Barra para adicionar novo item */}
        <form
          onSubmit={handleAddTask}
          className="mt-4 flex flex-col gap-2.5 rounded-xl border border-stone-200/90 bg-[#FAF7F2] p-3 sm:flex-row sm:items-center"
        >
          <input
            type="text"
            value={newTaskLabel}
            onChange={(e) => setNewTaskLabel(e.target.value)}
            placeholder="Adicionar novo item de verificação..."
            className="min-w-0 flex-1 rounded-xl border border-stone-300 bg-[#FFFDF9] px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#EA580C] focus:outline-none"
          />

          <div className="flex items-center gap-2">
            <select
              value={newTaskStage}
              onChange={(e) => setNewTaskStage(e.target.value as ChecklistStage)}
              aria-label="Etapa da obra"
              className="rounded-xl border border-stone-300 bg-[#FFFDF9] px-3 py-2 text-sm font-medium text-slate-800 focus:border-[#EA580C] focus:outline-none"
            >
              {STAGE_OPTIONS.map((stage) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="shrink-0 rounded-xl bg-[#EA580C] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#C2410C]"
            >
              + Adicionar
            </button>
          </div>
        </form>

        {/* Aviso discreto Freemium ao tentar adicionar o 4º item */}
        {!isProUser && limitWarning && (
          <div
            role="status"
            className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-orange-200 bg-orange-50/90 px-4 py-2.5 text-xs text-slate-700"
          >
            <div className="flex items-center gap-2">
              <Crown size={15} className="shrink-0 text-[#EA580C]" />
              <span>
                O plano gratuito permite adicionar até{' '}
                <strong>{FREE_CUSTOM_ITEMS_LIMIT} novos itens</strong>. Faça upgrade para o{' '}
                <strong>OneClickObra PRO</strong> para checklists ilimitados.
              </span>
            </div>

            {onUpgradeClick && (
              <button
                type="button"
                onClick={onUpgradeClick}
                className="shrink-0 rounded-full bg-[#EA580C] px-3 py-1 text-[11px] font-bold text-white transition hover:bg-[#C2410C]"
              >
                Conhecer PRO
              </button>
            )}
          </div>
        )}
      </div>

      {/* Coluna Direita: Diário de Obra Editável + Exportação PDF */}
      <div className="lg:col-span-5">
        <div className="rounded-2xl border border-stone-200 bg-[#FAF7F2] p-5">
          <div className="flex items-center gap-2 text-slate-900">
            <NotebookPen size={18} className="text-[#EA580C]" />
            <h4 className="text-base font-bold">Diário de Obra</h4>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Registre ocorrências, clima, equipe presente e entregas do dia.
          </p>

          {/* Seletor de Data e Seletor Rápido de Clima */}
          <div className="mt-4 space-y-3">
            <div>
              <label
                htmlFor="diary-date"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-600"
              >
                Data do registro
              </label>
              <input
                id="diary-date"
                type="date"
                value={diaryDate}
                onChange={(e) => setDiaryDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-stone-300 bg-[#FFFDF9] px-3 py-2 text-sm font-medium text-slate-800 focus:border-[#EA580C] focus:outline-none"
              />
            </div>

            <div>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
                Clima do dia
              </span>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {WEATHER_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const active = weather === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setWeather(option.value)}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition ${
                        active
                          ? 'border-[#EA580C] bg-[#EA580C] text-white shadow-sm'
                          : 'border-stone-200 bg-[#FFFDF9] text-slate-700 hover:border-[#EA580C]/50 hover:bg-[#F3EDE2]'
                      }`}
                    >
                      <Icon size={14} />
                      <span>{option.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {isProUser && (
              <div>
                <label
                  htmlFor="pro-company-name"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-600"
                >
                  Empresa / Responsável (Cabeçalho PDF PRO)
                </label>
                <input
                  id="pro-company-name"
                  type="text"
                  value={proCompanyName}
                  onChange={(e) => setProCompanyName(e.target.value)}
                  placeholder="Ex.: Construtora Horizonte Ltda."
                  className="mt-1 w-full rounded-xl border border-stone-300 bg-[#FFFDF9] px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#EA580C] focus:outline-none"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="diary-note"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-600"
              >
                Anotações e ocorrências
              </label>
              <textarea
                id="diary-note"
                rows={5}
                value={diaryNote}
                onChange={(e) => setDiaryNote(e.target.value)}
                placeholder="Descreva atividades executadas, equipe presente, entregas de materiais ou imprevistos..."
                className="mt-1 w-full rounded-xl border border-stone-300 bg-[#FFFDF9] p-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#EA580C] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Botão Exportar Relatório em PDF */}
        <div className="mt-3">
          <button
            type="button"
            onClick={handleExportPdf}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-900 bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
          >
            <FileDown size={17} />
            <span>Exportar Relatório em PDF</span>
          </button>
          <p className="mt-1.5 text-center text-[11px] text-slate-500">
            {isProUser
              ? 'Modo PRO ativo: PDF limpo sem marca d’água e com espaço para sua empresa.'
              : 'Plano gratuito: relatório inclui marca d’água discreta no rodapé.'}
          </p>
        </div>
      </div>
    </div>
  );
}
