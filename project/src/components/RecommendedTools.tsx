import React, { useState } from 'react';
import { ExternalLink, Copy, Check, Tag, ShieldCheck } from 'lucide-react';

interface ToolProduct {
  id: number;
  badge: string;
  category: string;
  title: string;
  price: string;
  coupon: string;
  image: string;
  fallbackGradient: string;
  mlUrl: string;
  amazonUrl: string;
  shopeeUrl: string;
}

const RECOMMENDED_TOOLS: ToolProduct[] = [
  {
    id: 1,
    badge: 'Mais Vendido',
    category: 'MEDIÇÃO E NIVELAMENTO',
    title: 'Nível a Laser Autonivelante Linhas Cruzadas',
    price: 'A partir de R$ 189,90',
    coupon: 'PRONTO10',
    image: 'https://unsplash.com',
    fallbackGradient: 'from-amber-500 to-orange-600',
    mlUrl: 'https://mercadolivre.com.br',
    amazonUrl: 'https://amazon.com.br',
    shopeeUrl: 'https://shopee.com.br',
  },
  {
    id: 2,
    badge: 'Essencial na Obra',
    category: 'FERRAMENTAS ELÉTRICAS',
    title: 'Furadeira / Parafusadeira de Impacto Bivolt',
    price: 'A partir de R$ 249,90',
    coupon: 'OBRA15',
    image: 'https://unsplash.com',
    fallbackGradient: 'from-slate-700 to-slate-900',
    mlUrl: 'https://mercadolivre.com.br',
    amazonUrl: 'https://amazon.com.br',
    shopeeUrl: 'https://shopee.com.br',
  },
  {
    id: 3,
    badge: 'Para Orçamentos',
    category: 'ORÇAMENTO E MEDIÇÃO',
    title: 'Trena Digital a Laser 40m Alta Precisão',
    price: 'A partir de R$ 139,90',
    coupon: 'MEDIDA10',
    image: 'https://unsplash.com',
    fallbackGradient: 'from-blue-600 to-indigo-800',
    mlUrl: 'https://mercadolivre.com.br',
    amazonUrl: 'https://amazon.com.br',
    shopeeUrl: 'https://shopee.com.br',
  },
  {
    id: 4,
    badge: 'Obrigatório NR-18',
    category: 'SEGURANÇA NR-18',
    title: 'Kit EPI Completo (Capacete, Óculos, Luvas e Protetor)',
    price: 'A partir de R$ 89,90',
    coupon: 'SEGURANCA10',
    image: 'https://unsplash.com',
    fallbackGradient: 'from-emerald-600 to-teal-800',
    mlUrl: 'https://mercadolivre.com.br',
    amazonUrl: 'https://amazon.com.br',
    shopeeUrl: 'https://shopee.com.br',
  },
];

export const RecommendedTools: React.FC = () => {
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const handleCopy = (id: number, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <section id="secao-equipamentos" className="py-12 space-y-8">
      {/* Baniè Pwomosyonèl Partners (ranplase tèks afilye gri a) */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-orange-950 rounded-3xl p-6 md:p-8 text-white shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/40 text-orange-300 text-xs font-bold uppercase px-3 py-1 rounded-full">
            <ShieldCheck className="w-4 h-4" />
            Parceiros Oficiais OneClickObra
          </div>
          <h3 className="text-2xl md:text-3xl font-bold leading-tight">
            Equipamentos com cupons exclusivos para sua obra
          </h3>
          <p className="text-sm text-slate-300">
            Negociamos descontos diretos nas maiores lojas do Brasil. Copie o cupom abaixo e garanta entrega rápida no seu canteiro.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <span className="bg-yellow-400 text-slate-950 font-extrabold text-xs px-4 py-2.5 rounded-xl shadow">
            Mercado Livre
          </span>
          <span className="bg-slate-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow">
            Amazon
          </span>
          <span className="bg-orange-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow">
            Shopee
          </span>
        </div>
      </div>

      {/* Tit Seksyon an */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
            EQUIPAMENTOS RECOMENDADOS
          </p>
          <h2 className="text-2xl font-bold text-slate-900">
            Ferramentas essenciais para executar este orçamento
          </h2>
        </div>
        <span className="text-xs text-slate-500 font-medium">
          ✓ Lojas oficiais com entrega rápida
        </span>
      </div>

      {/* Gri 4 Kat Pwodwi yo */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {RECOMMENDED_TOOLS.map((tool) => (
          <div
            key={tool.id}
            className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-lg transition-all duration-200"
          >
            <div>
              {/* Bwat Imaj ak wotè fiks h-44 pou badge la pa janm kouvri tèks */}
              <div className={`relative h-44 w-full bg-gradient-to-br ${tool.fallbackGradient} overflow-hidden`}>
                <img
                  src={tool.image}
                  alt=""
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <span className="absolute top-3 left-3 bg-slate-950/90 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                  {tool.badge}
                </span>
              </div>

              {/* Enfòmasyon Pwodwi */}
              <div className="p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {tool.category}
                </p>
                <h3 className="font-bold text-slate-900 text-base mt-1.5 line-clamp-2 min-h-[3rem]">
                  {tool.title}
                </h3>
                <p className="text-sm font-bold text-emerald-700 mt-2">
                  {tool.price}
                </p>

                {/* Bwat Koupon */}
                <div className="mt-4 bg-orange-50/70 border border-dashed border-orange-300 rounded-xl px-3 py-2 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-slate-700">
                    <Tag className="w-3.5 h-3.5 text-orange-600" />
                    <span>Cupom:</span>
                    <strong className="font-extrabold text-slate-900">{tool.coupon}</strong>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(tool.id, tool.coupon)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 hover:text-orange-700"
                  >
                    {copiedId === tool.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copiar
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* 3 Bouton Acha */}
            <div className="p-5 pt-0 space-y-2">
              <a
                href={tool.mlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-bold text-xs py-2.5 px-4 rounded-xl transition"
              >
                Ver no Mercado Livre <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={tool.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs py-2 px-3 rounded-xl transition"
                >
                  Amazon <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={tool.shopeeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 bg-orange-600 hover:bg-orange-700 text-white font-semibold text-xs py-2 px-3 rounded-xl transition"
                >
                  Shopee <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecommendedTools;
import React, { useState } from 'react';
import { Calculator, MessageCircle, Sparkles, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface ServiceItem {
  id: number;
  service: string;
  category: string;
  badgeColor: string;
  unit: string;
  minPrice: number;
  maxPrice: number;
}

const SERVICES_DATA: ServiceItem[] = [
  { id: 1, service: 'Assentamento de tijolos (Alvenaria)', category: 'Alvenaria', badgeColor: 'bg-orange-100 text-orange-800', unit: 'm²', minPrice: 55, maxPrice: 110 },
  { id: 2, service: 'Reboco e emboço de parede', category: 'Alvenaria', badgeColor: 'bg-orange-100 text-orange-800', unit: 'm²', minPrice: 35, maxPrice: 65 },
  { id: 3, service: 'Assentamento de piso cerâmico/porcelanato', category: 'Acabamento', badgeColor: 'bg-emerald-100 text-emerald-800', unit: 'm²', minPrice: 45, maxPrice: 100 },
  { id: 4, service: 'Pintura de parede interna/externa (2 demãos)', category: 'Pintura', badgeColor: 'bg-blue-100 text-blue-800', unit: 'm²', minPrice: 15, maxPrice: 32 },
  { id: 5, service: 'Instalação de forro Drywall / Gesso', category: 'Drywall', badgeColor: 'bg-purple-100 text-purple-800', unit: 'm²', minPrice: 70, maxPrice: 130 },
  { id: 6, service: 'Instalação de ponto elétrico completo', category: 'Elétrica', badgeColor: 'bg-amber-100 text-amber-800', unit: 'ponto', minPrice: 80, maxPrice: 150 },
  { id: 7, service: 'Instalação de ponto hidráulico (água/esgoto)', category: 'Hidráulica', badgeColor: 'bg-cyan-100 text-cyan-800', unit: 'ponto', minPrice: 120, maxPrice: 250 },
  { id: 8, service: 'Impermeabilização de laje ou área molhada', category: 'Estrutura', badgeColor: 'bg-rose-100 text-rose-800', unit: 'm²', minPrice: 40, maxPrice: 85 },
];

export const ServicePriceReference: React.FC = () => {
  // Eta pou Similatè Rapid la
  const [selectedService, setSelectedService] = useState<ServiceItem>(SERVICES_DATA[0]);
  const [quantity, setQuantity] = useState<number>(20);

  const estimatedMin = selectedService.minPrice * (quantity || 0);
  const estimatedMax = selectedService.maxPrice * (quantity || 0);
  const estimatedSavings = Math.round(((estimatedMin + estimatedMax) / 2) * 0.15);

  // Voye kalkil la dirèkteman sou WhatsApp (1 klik)
  const handleSendWhatsApp = () => {
    const text = `Olá! Fiz uma simulação na *OneClickObra*:%0A%0A🛠️ *Serviço:* ${selectedService.service}%0A📐 *Quantidade:* ${quantity} ${selectedService.unit}%0A💰 *Estimativa de Mão de Obra:* R$ ${estimatedMin.toLocaleString('pt-BR')} a R$ ${estimatedMax.toLocaleString('pt-BR')}%0A%0AGostaria de solicitar um orçamento!`;
    window.open(`https://wa.me{text}`, '_blank');
  };

  return (
    <section className="py-10 space-y-8">
      {/* 1. Bwat Ekonomi Entelijan (Kategori Geral 5.2) */}
      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="bg-emerald-600 text-white p-2.5 rounded-xl shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-emerald-950 text-sm sm:text-base">
              Economia Inteligente OneClickObra
            </h4>
            <p className="text-xs sm:text-sm text-emerald-800 mt-0.5">
              Planejando sua etapa aqui, você evita desperdícios e economiza em média{' '}
              <strong className="font-extrabold">R$ {estimatedSavings.toLocaleString('pt-BR')}</strong> neste serviço.
            </p>
          </div>
        </div>
        <a
          href="#secao-equipamentos"
          className="shrink-0 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition"
        >
          Ver Cupons de Ferramentas ↓
        </a>
      </div>

      {/* 2. Similatè Rapid + Bouton WhatsApp */}
      <div id="simulador-rapido" className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
        <div className="flex items-center gap-2 text-orange-600 text-xs font-bold uppercase tracking-wider mb-1">
          <Calculator className="w-4 h-4" />
          Simulador Instantâneo
        </div>
        <h3 className="text-xl md:text-2xl font-bold text-slate-900">
          Calcule o custo da mão de obra e envie no WhatsApp
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">
              1. Escolha o Serviço
            </label>
            <select
              value={selectedService.id}
              onChange={(e) => {
                const found = SERVICES_DATA.find((s) => s.id === Number(e.target.value));
                if (found) setSelectedService(found);
              }}
              className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              {SERVICES_DATA.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.service}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">
              2. Quantidade ({selectedService.unit})
            </label>
            <input
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
              className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div className="bg-slate-900 text-white rounded-2xl p-4 flex flex-col justify-center">
            <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
              Estimativa de Mão de Obra
            </span>
            <p className="text-lg md:text-xl font-extrabold text-orange-400 mt-0.5">
              R$ {estimatedMin.toLocaleString('pt-BR')} – R$ {estimatedMax.toLocaleString('pt-BR')}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
          <p className="text-xs text-slate-500 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            Valores médios praticados no mercado brasileiro (somente mão de obra).
          </p>
          <button
            type="button"
            onClick={handleSendWhatsApp}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-sm transition"
          >
            <MessageCircle className="w-4 h-4" />
            Cotar este serviço no WhatsApp
          </button>
        </div>
      </div>

      {/* 3. Tablo Preços Médios de Serviços (Pi Rich ak Bouton Simular) */}
      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            REFERÊNCIA PARA PLANEJAR
          </p>
          <h3 className="text-xl font-bold text-slate-900 mt-0.5">
            Tabela de preços médios de serviços na construção
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                <th className="py-3.5 px-6 font-bold">Serviço</th>
                <th className="py-3.5 px-4 font-bold">Categoria</th>
                <th className="py-3.5 px-4 font-bold">Unidade</th>
                <th className="py-3.5 px-4 font-bold">Faixa Média</th>
                <th className="py-3.5 px-6 font-bold text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {SERVICES_DATA.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition">
                  <td className="py-4 px-6 font-semibold text-slate-900">
                    {item.service}
                  </td>
                  <td className="py-4 px-4">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${item.badgeColor}`}>
                      {item.category}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-slate-600 font-medium">
                    {item.unit}
                  </td>
                  <td className="py-4 px-4 font-bold text-slate-900">
                    R$ {item.minPrice} - {item.maxPrice}/{item.unit}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedService(item);
                        document.getElementById('simulador-rapido')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 hover:text-orange-700 bg-orange-50 hover:bg-orange-100 px-3 py-1.5 rounded-lg transition"
                    >
                      Simular <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
