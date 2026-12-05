import React, { useEffect, useState } from 'react';
import {
  BookmarkPlus,
  Calculator,
  Check,
  CheckCircle2,
  CheckSquare,
  Crown,
  ExternalLink,
  FileSpreadsheet,
  FolderOpen,
  ImagePlus,
  Plus,
  Printer,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import ChecklistEtapasSection from '@/components/ChecklistEtapasSection';
import AuthModal from '@/components/AuthModal';
import { useAuth } from '@/lib/auth';
import { buildProCheckoutUrl } from '@/lib/mercadopago';

const FREE_QUOTE_STAGES_LIMIT = 3;
const QUOTE_TEMPLATES_STORAGE_KEY = 'OneClickObra:quote-templates';

interface QuoteTemplate {
  id: string;
  name: string;
  professionalName: string;
  companyLogo: string;
  items: QuoteItem[];
  savedAt: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildQuotePrintableHtml(params: {
  isProUser: boolean;
  clientName: string;
  professionalName: string;
  companyLogo: string;
  items: QuoteItem[];
  totalQuote: number;
}): string {
  const { isProUser, clientName, professionalName, companyLogo, items, totalQuote } = params;
  const issuedAt = new Date().toLocaleDateString('pt-BR');

  const rowsHtml = items
    .map((item) => {
      const qty = Number(item.quantity || 0);
      const price = Number(item.unitPrice || 0);
      const subtotal = qty * price;
      return `
        <tr>
          <td><strong>${escapeHtml(item.stage || '-')}</strong></td>
          <td>${escapeHtml(item.description || '-')}</td>
          <td class="num">${qty}</td>
          <td class="center">${escapeHtml(item.unit || '-')}</td>
          <td class="num">R$ ${price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
          <td class="num"><strong>R$ ${subtotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</strong></td>
        </tr>
      `;
    })
    .join('');

  const headerHtml = isProUser
    ? `
      <header class="pro-header">
        <div class="pro-brand">
          ${
            companyLogo
              ? `<img src="${escapeHtml(companyLogo)}" alt="Logo da empresa" class="pro-logo-img" />`
              : `<div class="pro-logo-placeholder">LOGO</div>`
          }
          <div>
            <p class="eyebrow">Proposta Comercial</p>
            <h2 class="company-title">${escapeHtml(professionalName || 'Empresa / Profissional')}</h2>
          </div>
        </div>
        <div class="meta-right">
          <span class="pro-pill">ORÇAMENTO PROFISSIONAL</span>
          <p class="date-text">Emitido em ${escapeHtml(issuedAt)}</p>
        </div>
      </header>
    `
    : `
      <header class="free-header">
        <div>
          <span class="brand-name">One<span class="brand-accent">Click</span>Obra</span>
          <p class="brand-sub">Gerador de Orçamento</p>
        </div>
        <div class="meta-right">
          <p class="date-text">Emitido em <strong>${escapeHtml(issuedAt)}</strong></p>
        </div>
      </header>
    `;

  const watermarkHtml = isProUser
    ? ''
    : `
      <div class="watermark-bg" aria-hidden="true">
        Orçamento gerado gratuitamente em OneClickObra.com.br
      </div>
      <footer class="free-footer">
        Orçamento gerado gratuitamente em OneClickObra.com.br
      </footer>
    `;

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <title>Orçamento - ${escapeHtml(clientName || 'OneClickObra')}</title>
  <style>
    @page { size: A4; margin: 16mm; }
    * { box-sizing: border-box; }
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
    .content { position: relative; z-index: 1; flex: 1; }
    .pro-header, .free-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 2px solid #e7e5e4;
      padding-bottom: 14px;
      margin-bottom: 20px;
    }
    .pro-brand { display: flex; align-items: center; gap: 14px; }
    .pro-logo-img {
      max-height: 60px;
      max-width: 150px;
      object-fit: contain;
      border-radius: 8px;
    }
    .pro-logo-placeholder {
      width: 56px;
      height: 56px;
      border-radius: 10px;
      background: #faf7f2;
      border: 1px dashed #cbd5e1;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 10px;
      font-weight: 700;
      color: #64748b;
    }
    .eyebrow {
      margin: 0;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #ea580c;
    }
    .company-title { margin: 2px 0 0; font-size: 18px; font-weight: 800; color: #0f172a; }
    .brand-name { font-size: 18px; font-weight: 800; color: #0f172a; }
    .brand-accent { color: #ea580c; }
    .brand-sub { margin: 2px 0 0; font-size: 11px; color: #64748b; }
    .meta-right { text-align: right; }
    .pro-pill {
      display: inline-block;
      background: #0f172a;
      color: #ffffff;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.05em;
      padding: 4px 10px;
      border-radius: 999px;
    }
    .date-text { margin: 5px 0 0; font-size: 11px; color: #475569; }
    .doc-title { margin: 0 0 14px; font-size: 20px; font-weight: 800; color: #0f172a; }
    .parties-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-bottom: 20px;
    }
    .party-card {
      background: #faf7f2;
      border: 1px solid #e7e5e4;
      border-radius: 10px;
      padding: 10px 14px;
    }
    .party-label {
      display: block;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #64748b;
    }
    .party-value { display: block; margin-top: 3px; font-size: 13.5px; font-weight: 700; color: #0f172a; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 12px; }
    th {
      text-align: left;
      background: #f3ede2;
      color: #334155;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      padding: 9px 10px;
      border-bottom: 1px solid #d6d3d1;
    }
    td { padding: 10px; border-bottom: 1px solid #e7e5e4; vertical-align: top; }
    .num { text-align: right; white-space: nowrap; }
    .center { text-align: center; }
    .total-box {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #f3ede2;
      border: 1px solid #e7e5e4;
      border-radius: 12px;
      padding: 14px 18px;
    }
    .total-label { font-size: 13px; font-weight: 700; color: #334155; }
    .total-value { font-size: 20px; font-weight: 800; color: #0f172a; }
    .watermark-bg {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(-28deg);
      font-size: 24px;
      font-weight: 800;
      color: rgba(15, 23, 42, 0.09);
      white-space: nowrap;
      pointer-events: none;
      z-index: 0;
    }
    .free-footer {
      margin-top: 28px;
      padding-top: 10px;
      border-top: 1px solid #e7e5e4;
      text-align: center;
      font-size: 11.5px;
      font-weight: 700;
      color: #64748b;
    }
  </style>
</head>
<body>
  <div class="page-wrapper">
    <div class="content">
      ${headerHtml}
      <h1 class="doc-title">Orçamento de Obra e Serviços</h1>
      <div class="parties-grid">
        <div class="party-card">
          <span class="party-label">Cliente / Obra</span>
          <span class="party-value">${escapeHtml(clientName || '-')}</span>
        </div>
        <div class="party-card">
          <span class="party-label">Profissional / Empresa</span>
          <span class="party-value">${escapeHtml(professionalName || '-')}</span>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Etapa</th>
            <th>Descrição</th>
            <th class="num">Qtd</th>
            <th class="center">Unid.</th>
            <th class="num">Unitário</th>
            <th class="num">Subtotal</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>
      <div class="total-box">
        <span class="total-label">Total estimado do orçamento</span>
        <span class="total-value">R$ ${totalQuote.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
      </div>
    </div>
    ${watermarkHtml}
  </div>
</body>
</html>`;
}

interface QuoteItem {
  id: string;
  stage: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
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
    if (!isProUser && items.length >= FREE_QUOTE_STAGES_LIMIT) {
      setProLimitModalOpen(true);
      return;
    }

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

  // 3. Controle Freemium / Plano Orçamento PRO via Supabase
  const { user, profile, loading: authLoading, refreshProfile } = useAuth();
  const isProUser =
    profile?.plan === 'PLANO_ORCAMENTO_PRO' &&
    profile?.subscription_status === 'active';
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [pendingProCheckout, setPendingProCheckout] = useState(false);
  const [proLimitModalOpen, setProLimitModalOpen] = useState(false);

  // Campos exclusivos do Plano PRO (ocultos quando isProUser === false)
  const [companyLogo, setCompanyLogo] = useState('');
  const [templateName, setTemplateName] = useState('');
  const [templateSavedFeedback, setTemplateSavedFeedback] = useState(false);
  const [savedTemplates, setSavedTemplates] = useState<QuoteTemplate[]>(() => {
    try {
      const raw = window.localStorage.getItem(QUOTE_TEMPLATES_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as QuoteTemplate[]) : [];
    } catch {
      return [];
    }
  });

  const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCompanyLogo(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isProUser) return;
    const resolvedName = templateName.trim() || clientName.trim() || `Modelo ${savedTemplates.length + 1}`;
    const newTemplate: QuoteTemplate = {
      id: String(Date.now()),
      name: resolvedName,
      professionalName,
      companyLogo,
      items,
      savedAt: new Date().toLocaleDateString('pt-BR'),
    };
    const nextTemplates = [newTemplate, ...savedTemplates].slice(0, 10);
    setSavedTemplates(nextTemplates);
    try {
      window.localStorage.setItem(QUOTE_TEMPLATES_STORAGE_KEY, JSON.stringify(nextTemplates));
    } catch {
      // Ignore storage quota errors
    }
    setTemplateName('');
    setTemplateSavedFeedback(true);
    window.setTimeout(() => setTemplateSavedFeedback(false), 2400);
  };

  const handleApplyTemplate = (template: QuoteTemplate) => {
    setProfessionalName(template.professionalName);
    setCompanyLogo(template.companyLogo);
    setItems(template.items.map((item) => ({ ...item, id: `${item.id}-${Date.now()}` })));
  };

  const handleDeleteTemplate = (templateId: string) => {
    const nextTemplates = savedTemplates.filter((t) => t.id !== templateId);
    setSavedTemplates(nextTemplates);
    try {
      window.localStorage.setItem(QUOTE_TEMPLATES_STORAGE_KEY, JSON.stringify(nextTemplates));
    } catch {
      // Ignore storage errors
    }
  };

  const handlePrintQuotePdf = () => {
    const html = buildQuotePrintableHtml({
      isProUser,
      clientName,
      professionalName,
      companyLogo: isProUser ? companyLogo : '',
      items,
      totalQuote,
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

  const redirectToMercadoPagoCheckout = (userId: string, userEmail?: string | null) => {
    if (!userId) return;
    // Mantém user.id e user.email verificados antes do redirecionamento ao Mercado Pago
    void userEmail;
    window.location.href = buildProCheckoutUrl(userId);
  };

  useEffect(() => {
    if (pendingProCheckout && user?.id) {
      setPendingProCheckout(false);
      setAuthModalOpen(false);
      redirectToMercadoPagoCheckout(user.id, user.email);
    }
  }, [pendingProCheckout, user]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (user?.id && (params.has('preapproval_id') || params.has('collection_status') || params.has('status'))) {
      void refreshProfile();
    }
  }, [user?.id, refreshProfile]);

  const handleProClick = () => {
    if (authLoading) return;

    if (!user?.id) {
      setPendingProCheckout(true);
      setAuthModalOpen(true);
      return;
    }

    redirectToMercadoPagoCheckout(user.id, user.email);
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
                  {!isProUser && (
                    <span className="rounded-full bg-[#F3EDE2] px-3 py-1 text-xs font-semibold text-slate-700">
                      Etapas: {items.length}/{FREE_QUOTE_STAGES_LIMIT} (Grátis)
                    </span>
                  )}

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
                    onClick={handlePrintQuotePdf}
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

              {/* Campos exclusivos do Plano PRO (completamente ocultos para usuários gratuitos) */}
              {isProUser && (
                <div className="mt-5 grid grid-cols-1 gap-4 rounded-2xl border border-orange-200/80 bg-[#FAF7F2] p-4 lg:grid-cols-2">
                  {/* Upload / Inserção de Logotipo da Empresa */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Logotipo da Empresa (Cabeçalho PDF PRO)
                    </label>
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-stone-300 bg-[#FFFDF9] px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-[#EA580C] hover:text-[#EA580C]">
                        <ImagePlus size={15} />
                        <span>Enviar logo (PNG/JPG)</span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/svg+xml"
                          onChange={handleLogoFileChange}
                          className="sr-only"
                        />
                      </label>
                      <input
                        type="url"
                        value={companyLogo.startsWith('data:') ? '' : companyLogo}
                        onChange={(e) => setCompanyLogo(e.target.value)}
                        placeholder="Ou cole a URL da sua logo..."
                        className="min-w-0 flex-1 rounded-xl border border-stone-300 bg-[#FFFDF9] px-3 py-2 text-xs text-slate-900 focus:border-[#EA580C] focus:outline-none"
                      />
                      {companyLogo && (
                        <div className="flex items-center gap-2">
                          <img
                            src={companyLogo}
                            alt="Prévia do logotipo"
                            className="h-9 w-auto max-w-[90px] rounded-lg border border-stone-200 bg-white object-contain p-1"
                          />
                          <button
                            type="button"
                            onClick={() => setCompanyLogo('')}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                            aria-label="Remover logotipo"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Salvar Modelo de Orçamento */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Salvar Modelo de Orçamento
                    </label>
                    <form onSubmit={handleSaveTemplate} className="mt-2 flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        value={templateName}
                        onChange={(e) => setTemplateName(e.target.value)}
                        placeholder="Nome do modelo (ex.: Reforma Banheiro)"
                        className="min-w-0 flex-1 rounded-xl border border-stone-300 bg-[#FFFDF9] px-3 py-2 text-xs text-slate-900 focus:border-[#EA580C] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
                      >
                        {templateSavedFeedback ? (
                          <>
                            <Check size={14} className="text-emerald-400" />
                            <span>Modelo salvo!</span>
                          </>
                        ) : (
                          <>
                            <BookmarkPlus size={14} />
                            <span>Salvar Modelo de Orçamento</span>
                          </>
                        )}
                      </button>
                    </form>

                    {savedTemplates.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {savedTemplates.map((tpl) => (
                          <div
                            key={tpl.id}
                            className="inline-flex items-center gap-1 rounded-full border border-stone-300 bg-[#FFFDF9] px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                          >
                            <button
                              type="button"
                              onClick={() => handleApplyTemplate(tpl)}
                              className="inline-flex items-center gap-1 hover:text-[#EA580C]"
                            >
                              <FolderOpen size={12} />
                              <span>{tpl.name}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteTemplate(tpl.id)}
                              aria-label={`Excluir modelo ${tpl.name}`}
                              className="ml-1 text-slate-400 hover:text-red-600"
                            >
                              <X size={12} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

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
            <ChecklistEtapasSection
              isProUser={isProUser}
              onUpgradeClick={handleProClick}
            />
          )}

          {/* Encart OneClickObra PRO integrado ao Mercado Pago */}
          <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-orange-300/70 bg-gradient-to-r from-slate-900 via-slate-900 to-zinc-900 p-6 text-white shadow-md sm:flex-row sm:items-center">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-[#EA580C]/20 px-3 py-0.5 text-xs font-bold text-[#FB923C]">
                <Crown size={14} />
                <span>PLANO ORÇAMENTO PRO</span>
              </div>
              <h4 className="text-lg font-extrabold text-white">
                {isProUser
                  ? 'Seu Plano Orçamento PRO está ativo'
                  : "Orçamentos ilimitados sem marca d'água + sua logo no PDF"}
              </h4>
              <p className="text-xs text-slate-300 sm:text-sm">
                {isProUser
                  ? 'Aproveite checklists ilimitados e relatórios em PDF limpos com o cabeçalho da sua empresa.'
                  : 'Destaque suas propostas comerciais, salve modelos recorrentes e envie relatórios personalizados aos seus clientes.'}
              </p>
              {!isProUser && !user && (
                <p className="pt-1 text-[11px] text-orange-200/90">
                  Faça login ou crie sua conta gratuitamente para vincular a assinatura ao seu perfil.
                </p>
              )}
            </div>

            {isProUser ? (
              <span className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-5 py-2.5 text-sm font-semibold text-emerald-300">
                <CheckCircle2 size={16} />
                <span>Assinatura Ativa</span>
              </span>
            ) : (
              <button
                type="button"
                disabled={authLoading}
                onClick={handleProClick}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#EA580C] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#C2410C] disabled:opacity-60"
              >
                <Sparkles size={16} />
                <span>Ativar Plano Orçamento PRO</span>
                <ExternalLink size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Modal de cadastro rápido / login antes do redirecionamento ao Mercado Pago */}
      <AuthModal
        open={authModalOpen}
        onClose={() => {
          setAuthModalOpen(false);
          setPendingProCheckout(false);
        }}
        defaultMode="signup"
        defaultUserType="professional"
        proCheckoutFlow
        onAuthSuccess={(userId) => {
          if (userId) {
            setPendingProCheckout(false);
            redirectToMercadoPagoCheckout(userId, user?.email);
          }
        }}
      />

      {/* Modal de limite do Plano Gratuito / Upgrade OneClickObra PRO */}
      {proLimitModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pro-limit-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setProLimitModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-stone-200 bg-[#FFFDF9] p-6 text-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#EA580C]">
                <Crown size={14} /> OneClickObra PRO
              </span>
              <button
                type="button"
                onClick={() => setProLimitModalOpen(false)}
                aria-label="Fechar aviso"
                className="rounded-lg p-1 text-slate-400 hover:bg-[#F3EDE2] hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            <h3
              id="pro-limit-modal-title"
              className="mt-3 text-xl font-extrabold text-slate-900"
            >
              Orçamentos ilimitados no PRO
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Limite de 3 etapas atingido no plano gratuito. Ative o{' '}
              <strong>OneClickObra PRO</strong> para criar orçamentos ilimitados!
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setProLimitModalOpen(false)}
                className="rounded-full border border-stone-300 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-[#F3EDE2]"
              >
                Agora não
              </button>
              <button
                type="button"
                onClick={() => {
                  setProLimitModalOpen(false);
                  handleProClick();
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EA580C] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#C2410C]"
              >
                <Sparkles size={15} />
                <span>Ativar OneClickObra PRO</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}