import { ExternalLink, ShoppingBag, ShieldCheck } from 'lucide-react';

interface AffiliateTool {
  id: string;
  name: string;
  category: string;
  priceEstimate: string;
  badge: string;
  image: string;
  mercadoLivreUrl: string;
  amazonUrl: string;
}

const affiliateTools: AffiliateTool[] = [
  {
    id: 'nivel-laser',
    name: 'Nível a Laser Autonivelante Linhas Cruzadas',
    category: 'Medição e Nivelamento',
    priceEstimate: 'A partir de R$ 189,90',
    badge: 'Mais Vendido',
    image: 'https://unsplash.com',
    mercadoLivreUrl: 'https://mercadolivre.com.br',
    amazonUrl: 'https://amazon.com.br',
  },
  {
    id: 'furadeira-impacto',
    name: 'Furadeira / Parafusadeira de Impacto Bivolt',
    category: 'Ferramentas Elétricas',
    priceEstimate: 'A partir de R$ 249,90',
    badge: 'Essencial na Obra',
    image: 'https://unsplash.com',
    mercadoLivreUrl: 'https://mercadolivre.com.br',
    amazonUrl: 'https://amazon.com.br',
  },
  {
    id: 'trena-laser',
    name: 'Trena Digital a Laser 40m Alta Precisão',
    category: 'Orçamento e Medição',
    priceEstimate: 'A partir de R$ 139,90',
    badge: 'Para Orçamentos',
    image: 'https://unsplash.com',
    mercadoLivreUrl: 'https://mercadolivre.com.br',
    amazonUrl: 'https://amazon.com.br',
  },
  {
    id: 'kit-epi',
    name: 'Kit EPI Completo (Capacete, Óculos, Luvas e Protetor)',
    category: 'Segurança NR-18',
    priceEstimate: 'A partir de R$ 89,90',
    badge: 'Obrigatório',
    image: 'https://unsplash.com',
    mercadoLivreUrl: 'https://mercadolivre.com.br',
    amazonUrl: 'https://amazon.com.br',
  },
];
export default function RecommendedTools() {
  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 print:hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-600">
            <ShoppingBag size={15} />
            <span>Equipamentos Recomendados</span>
          </div>
          <h3 className="mt-1 font-display text-xl font-bold text-slate-900">
            Ferramentas essenciais para executar este orçamento
          </h3>
        </div>
        <span className="inline-flex items-center gap-1 text-xs text-slate-500">
          <ShieldCheck size={14} className="text-emerald-600" />
          Lojas oficiais com entrega rápida
        </span>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {affiliateTools.map((tool) => (
          <article
            key={tool.id}
            className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-slate-50/50 transition hover:border-orange-300 hover:shadow-md"
          >
            <div>
              <div className="relative h-36 w-full bg-white">
                <img
                  src={tool.image}
                  alt={tool.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-2.5 left-2.5 rounded-full bg-slate-900/85 px-2.5 py-0.5 text-[11px] font-bold text-white">
                  {tool.badge}
                </span>
              </div>
              <div className="p-4">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-orange-600">
                  {tool.category}
                </span>
                <h4 className="mt-1 text-sm font-bold leading-snug text-slate-900">
                  {tool.name}
                </h4>
                <p className="mt-2 text-xs font-semibold text-emerald-700">
                  {tool.priceEstimate}
                </p>
              </div>
            </div>

            <div className="space-y-2 p-4 pt-0">
              <a
                href={tool.mercadoLivreUrl}
                target="_blank"
                rel="noopener noreferrer nofollow sponsored"
                className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#FFE600] px-3 py-2 text-xs font-extrabold text-slate-900 transition hover:bg-[#f5dc00]"
              >
                <span>Ver no Mercado Livre</span>
                <ExternalLink size={13} />
              </a>
              <a
                href={tool.amazonUrl}
                target="_blank"
                rel="noopener noreferrer nofollow sponsored"
                className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-bold text-white transition hover:bg-slate-800"
              >
                <span>Ver na Amazon</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-4 text-center text-[11px] text-slate-400">
        * Links de afiliado: ao comprar por estas lojas parceiras, a ProntObra pode receber uma comissão sem custo extra para você.
      </p>
    </section>
  );
}
