import React, { useEffect } from 'react';
import {
  X,
  MapPin,
  Calendar,
  Layers,
  CheckCircle2,
  Maximize2,
  ArrowRight,
  MessageSquare,
  Sparkles,
  Camera
} from 'lucide-react';
import { useProjects } from '../context/ProjectContext';
import { COMPANY_INFO } from '../data/companyData';
import { trackWhatsAppClick } from '../utils/analytics';

export default function ProjectDetailModal() {
  const { selectedProject, closeProjectDetail, openLightbox, openQuoteModal } = useProjects();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeProjectDetail();
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject, closeProjectDetail]);

  if (!selectedProject) return null;

  const gallery = selectedProject.gallery || [selectedProject.coverImage];
  const stages = selectedProject.stages || null;

  const handleOpenPhoto = (index) => {
    openLightbox(gallery, index, selectedProject.title, selectedProject.category);
  };

  const handleWhatsApp = () => {
    trackWhatsAppClick('project_modal', selectedProject.title);
    const msg = encodeURIComponent(
      `Olá Jotta Solution! Vi no site o projeto "${selectedProject.title}" em ${selectedProject.location} e gostaria de solicitar um orçamento semelhante.`
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${msg}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-brand-navy-950/85 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="bg-brand-navy-950 text-white px-6 py-5 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="pr-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-cyan-400 bg-brand-cyan-500/10 px-2.5 py-0.5 rounded border border-brand-cyan-500/30">
                {selectedProject.category}
              </span>
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-brand-cyan-400" />
                <span>{selectedProject.location}</span>
              </span>
            </div>
            <h3 className="text-lg sm:text-2xl font-bold font-heading text-white">
              {selectedProject.title}
            </h3>
          </div>

          <button
            onClick={closeProjectDetail}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition focus:outline-none shrink-0"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8">
          
          {/* Overview Description */}
          <div className="bg-slate-50 p-5 sm:p-6 rounded-2xl border border-slate-200/90">
            <h4 className="text-xs uppercase tracking-wider font-bold text-slate-500 mb-2">
              Descrição e Âmbito dos Trabalhos:
            </h4>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              {selectedProject.description}
            </p>
          </div>

          {/* IF PROJECT HAS SEQUENTIAL STAGES (E.g. Civil Construction) */}
          {stages && stages.length > 0 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <Layers className="w-5 h-5 text-brand-cyan-600" />
                  <h4 className="font-heading font-bold text-brand-navy-900 text-lg">
                    Processo Construtivo Passo a Passo (Do Início à Conclusão)
                  </h4>
                </div>
                <span className="text-xs bg-brand-cyan-50 text-brand-cyan-800 font-bold px-3 py-1 rounded-full border border-brand-cyan-200">
                  {stages.length} Fases Documentadas
                </span>
              </div>

              <div className="space-y-6">
                {stages.map((st, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:border-brand-cyan-500/60 transition grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                  >
                    <div
                      className="md:col-span-5 relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-900 cursor-pointer group"
                      onClick={() => handleOpenPhoto(i)}
                    >
                      <img
                        src={st.image}
                        alt={st.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 filter contrast-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                      
                      <div className="absolute top-2.5 left-2.5">
                        <span className="bg-brand-navy-950/90 text-brand-cyan-400 text-[11px] font-bold px-2.5 py-1 rounded-md border border-brand-cyan-500/30">
                          {st.stage}
                        </span>
                      </div>

                      <div className="absolute bottom-2.5 right-2.5 p-1.5 rounded-lg bg-brand-cyan-500 text-brand-navy-950 font-bold opacity-0 group-hover:opacity-100 transition">
                        <Maximize2 className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="md:col-span-7 space-y-2">
                      <span className="text-xs font-bold text-brand-cyan-600 uppercase tracking-wider">
                        {st.stage} • Sequência da Obra
                      </span>
                      <h5 className="font-heading font-bold text-base sm:text-lg text-slate-900">
                        {st.title}
                      </h5>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {st.desc}
                      </p>
                      <button
                        onClick={() => handleOpenPhoto(i)}
                        className="inline-flex items-center gap-1.5 text-xs text-brand-navy-900 hover:text-brand-cyan-600 font-bold pt-2 transition"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-brand-cyan-500" />
                        <span>Ver fotografia ampliada</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ALL PHOTOS OF THE PROCESS (GALLERY GRID) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-brand-cyan-600" />
                <h4 className="font-heading font-bold text-brand-navy-900 text-lg">
                  Todas as Fotografias do Processo ({gallery.length} fotos)
                </h4>
              </div>
              <span className="text-xs text-slate-500">
                Clique em qualquer foto para ver em ecrã inteiro com setas
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {gallery.map((imgUrl, idx) => (
                <div
                  key={idx}
                  onClick={() => handleOpenPhoto(idx)}
                  className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-900 border border-slate-200 shadow-sm cursor-pointer"
                >
                  <img
                    src={imgUrl}
                    alt={`${selectedProject.title} foto ${idx + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 filter contrast-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-brand-navy-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="p-2 rounded-full bg-brand-cyan-500 text-brand-navy-950 font-bold shadow-lg">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded backdrop-blur-sm">
                    Foto {idx + 1} de {gallery.length}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer with Direct Conversion CTAs */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
          <p className="text-xs text-slate-500 text-center sm:text-left">
            Trabalho executado com equipa e supervisão técnica da Jotta Solution Lda.
          </p>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => {
                closeProjectDetail();
                openQuoteModal(selectedProject.category);
              }}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-brand-navy-900 hover:bg-brand-navy-800 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-xl transition shadow"
            >
              <span>Solicitar Orçamento</span>
              <ArrowRight className="w-4 h-4 text-brand-cyan-400" />
            </button>

            <button
              onClick={handleWhatsApp}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-3 rounded-xl transition shadow"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
