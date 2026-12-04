import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  MapPin,
  Pause,
  Play,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { useNav, type Page } from '@/lib/nav';

export interface SectionExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  badge?: string;
  summary: string;
  actionLabel: 'Ver detalhes' | 'Solicitar orçamento' | 'Candidatar-se' | 'Usar ferramenta';
  secondaryActionLabel?: string;
}

interface SectionExperienceProps {
  sectionKey:
    | 'professionals'
    | 'jobs'
    | 'tools'
    | 'learn'
    | 'community'
    | 'partners';
  eyebrow: string;
  heading: string;
  ambientTitle: string;
  ambientCaption: string;
  ambientImage: string;
  ambientVideoSrc?: string;
  items: SectionExperienceItem[];
  onTriggerAction?: (item: SectionExperienceItem) => void;
}

export function SectionExperience({
  sectionKey,
  eyebrow,
  heading,
  ambientTitle,
  ambientCaption,
  ambientImage,
  ambientVideoSrc,
  items,
  onTriggerAction,
}: SectionExperienceProps) {
  const { navigate } = useNav();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedItem, setSelectedItem] = useState<SectionExperienceItem | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const toggleAmbient = () => {
    if (ambientVideoSrc && videoRef.current) {
      if (videoRef.current.paused) {
        void videoRef.current.play();
        setIsPaused(false);
      } else {
        videoRef.current.pause();
        setIsPaused(true);
      }
    } else {
      setIsPaused((prev) => !prev);
    }
  };

  const handleActionClick = (item: SectionExperienceItem) => {
    setSelectedItem(item);
    setFeedbackMsg(null);
    onTriggerAction?.(item);
  };

  const confirmModalAction = (item: SectionExperienceItem) => {
    setFeedbackMsg(
      `Ação "${item.actionLabel}" registrada para "${item.title}" na OneClickObra.`
    );
  };

  return (
    <div className="bg-[#FAF7F2] text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Barre supérieure de retour rapide dans la section */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate({ name: 'home' } as Page)}
            className="inline-flex items-center gap-2 rounded-full border border-stone-300/90 bg-[#FFFDF9] px-4 py-2 text-xs font-semibold text-slate-800 shadow-2xs transition hover:border-[#EA580C] hover:text-[#EA580C] sm:text-sm"
          >
            <ArrowLeft size={15} />
            <span>Voltar</span>
          </button>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EDE2] px-3 py-1 text-xs font-semibold text-slate-700">
            <Sparkles size={14} className="text-[#EA580C]" />
            <span>{sectionKey.toUpperCase()}</span>
          </span>
        </div>

        {/* Cadre vidéo / animation d'ambiance construction & architecture */}
        <div className="mb-10 overflow-hidden rounded-2xl border border-stone-200/90 bg-[#FFFDF9] shadow-sm">
          <div className="grid grid-cols-1 items-center lg:grid-cols-12">
            <div className="relative h-56 overflow-hidden bg-slate-900 sm:h-64 lg:col-span-5">
              {ambientVideoSrc ? (
                <video
                  ref={videoRef}
                  src={ambientVideoSrc}
                  poster={ambientImage}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={ambientImage}
                  alt={ambientTitle}
                  className={`h-full w-full object-cover ${
                    isPaused ? '' : 'oco-ambient-motion'
                  }`}
                />
              )}

              {/* Ligne de mouvement légère en boucle */}
              {!isPaused && (
                <div
                  aria-hidden="true"
                  className="oco-ambient-scan pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-orange-400/20 to-transparent"
                />
              )}

              <button
                type="button"
                onClick={toggleAmbient}
                aria-label={isPaused ? 'Retomar animação' : 'Pausar animação'}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition hover:bg-slate-900"
              >
                {isPaused ? <Play size={13} /> : <Pause size={13} />}
                <span>{isPaused ? 'Animar' : 'Pausar'}</span>
              </button>
            </div>

            <div className="p-6 sm:p-8 lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
                {eyebrow}
              </p>
              <h2 className="mt-1.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                {heading}
              </h2>
              <p className="mt-2 text-sm font-semibold text-slate-800">{ambientTitle}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {ambientCaption}
              </p>
            </div>
          </div>
        </div>

        {/* Cartes interactives riches avec boutons d'action */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-[#FFFDF9] p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#EA580C]/70 hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EDE2] px-3 py-1 text-xs font-semibold text-slate-800">
                    <Building2 size={13} className="text-[#EA580C]" />
                    <span>{item.subtitle}</span>
                  </span>
                  {item.badge && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-xs font-bold text-[#EA580C]">
                      <Star size={12} />
                      <span>{item.badge}</span>
                    </span>
                  )}
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <MapPin size={13} className="text-[#EA580C]" />
                  <span>{item.meta}</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-stone-200/70 pt-4">
                <button
                  type="button"
                  onClick={() => handleActionClick(item)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#EA580C] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#C2410C] sm:text-sm"
                >
                  <span>{item.actionLabel}</span>
                  <ArrowRight size={14} />
                </button>

                {item.secondaryActionLabel && (
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="inline-flex items-center rounded-full border border-stone-300 bg-[#FAF7F2] px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-[#F3EDE2]"
                  >
                    {item.secondaryActionLabel}
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modale / vue détaillée interactive */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-stone-200 bg-[#FFFDF9] p-6 text-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-[#F3EDE2] px-3 py-1 text-xs font-semibold text-[#EA580C]">
                  {selectedItem.subtitle}
                </span>
                <h3 className="mt-2 text-xl font-extrabold text-slate-900">
                  {selectedItem.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {selectedItem.meta}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Fechar"
                className="rounded-lg p-1.5 text-slate-500 transition hover:bg-[#F3EDE2] hover:text-slate-900"
              >
                <X size={20} />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {selectedItem.summary}
            </p>

            {feedbackMsg && (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800">
                <CheckCircle2 size={16} className="shrink-0 text-emerald-600" />
                <span>{feedbackMsg}</span>
              </div>
            )}

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="rounded-full border border-stone-300 bg-[#FAF7F2] px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-[#F3EDE2] sm:text-sm"
              >
                Fechar
              </button>
              <button
                type="button"
                onClick={() => confirmModalAction(selectedItem)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EA580C] px-5 py-2 text-xs font-semibold text-white hover:bg-[#C2410C] sm:text-sm"
              >
                <span>{selectedItem.actionLabel}</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SectionExperience;