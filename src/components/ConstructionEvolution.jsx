import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronRight, Layers, Maximize2, ShieldCheck } from 'lucide-react';
import { useProjects } from '../context/ProjectContext';

const stages = [
  {
    step: "01",
    phase: "Fase Inicial (Menos Avançado)",
    title: "Escavação e Assentamento de Alicerces",
    image: "/images/obra-fase-1-alicerces.jpg",
    badge: "Etapa 1 • Terraplanagem & Fundação",
    desc: "Abertura de valas perimétricas e estruturais, nivelamento do solo avermelhado característico da região e primeiras fiadas de alvenaria em bloco maciço para sustentação das fundações.",
    highlights: [
      "Marcação e esquadria dos limites da construção",
      "Abertura manual e mecânica de sapatas e valas de fundação",
      "Posicionamento das armaduras de aço e arranques de pilares"
    ]
  },
  {
    step: "02",
    phase: "Fase Intermédia (Execução Ativa)",
    title: "Betonagem Estrutural com Equipa Técnica",
    image: "/images/obra-fase-2-betonagem.jpg",
    badge: "Etapa 2 • Mão de Obra Uniformizada",
    desc: "Equipa técnica da Jotta Solution devidamente identificada com colete oficial de segurança a efetuar a dosagem, mistura e lançamento de betão armado nos pontos críticos de apoio e vigas de fundação.",
    highlights: [
      "Operários qualificados e com equipamento de proteção individual",
      "Controlo rigoroso do traço do cimento, inertes e água",
      "Garantia de ancoragem perfeita do ferro com o betão"
    ]
  },
  {
    step: "03",
    phase: "Fase Avançada (Pavimento Estrutural)",
    title: "Laje de Piso Concluída e Infraestruturas",
    image: "/images/obra-fase-3-pavimento-laje.jpg",
    badge: "Etapa 3 • Base Concluída",
    desc: "Radier e pavimento totalmente betonados e regularizados, com as esperas de tubagem técnica (canalização hidrossanitária e eletrodutos azuis) já milimetricamente posicionadas para a fase de elevação das paredes.",
    highlights: [
      "Plataforma horizontal perfeitamente nivelada e curada",
      "Passagens de tubagens embutidas para canalização e eletricidade",
      "Pronto para a fase de alvenaria e levantamento de paredes"
    ]
  }
];

export default function ConstructionEvolution() {
  const [activeStage, setActiveStage] = useState(0);
  const { openLightbox, openQuoteModal } = useProjects();

  const current = stages[activeStage];

  const handleOpenLightbox = (imgUrl, title) => {
    openLightbox(stages.map(s => s.image), activeStage, title, "Construção civil - Evolução");
  };

  return (
    <section className="py-20 bg-brand-navy-950 text-white relative overflow-hidden border-t border-b border-slate-800">
      {/* Background glow & subtle pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#06B6D4_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-brand-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan-500/10 border border-brand-cyan-500/30 text-brand-cyan-400 text-xs font-semibold mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>Demonstração Real de Execução</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white leading-tight">
            Evolução da Obra Civil no Terreno
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
            Veja como a <strong>Jotta Solution</strong> desenvolve uma obra desde o estágio inicial de escavação e alicerces até ao pavimento estrutural concluído.
          </p>
        </div>

        {/* Stage Navigation Stepper (1 -> 2 -> 3) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
          {stages.map((st, idx) => {
            const isActive = activeStage === idx;
            return (
              <button
                key={st.step}
                onClick={() => setActiveStage(idx)}
                className={`text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between ${
                  isActive
                    ? 'bg-brand-navy-900 border-brand-cyan-400 shadow-lg shadow-cyan-500/10'
                    : 'bg-brand-navy-900/50 border-slate-800 hover:border-slate-700 text-slate-400'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                    isActive ? 'bg-brand-cyan-500 text-brand-navy-950 font-extrabold' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {st.step}
                  </span>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider block text-slate-400 font-medium">
                      {st.phase}
                    </span>
                    <h4 className={`text-xs sm:text-sm font-bold mt-0.5 line-clamp-1 ${isActive ? 'text-white' : 'text-slate-300'}`}>
                      {st.title}
                    </h4>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? 'text-brand-cyan-400 translate-x-1' : 'text-slate-600'}`} />
              </button>
            );
          })}
        </div>

        {/* Active Stage Detailed Display */}
        <div className="bg-brand-navy-900/90 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10">
            
            {/* Image Column */}
            <div className="lg:col-span-7">
              <div
                className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-950 border border-slate-700 shadow-xl group cursor-pointer"
                onClick={() => handleOpenLightbox(current.image, current.title)}
              >
                <img
                  src={current.image}
                  alt={current.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter contrast-105 brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-950/80 via-transparent to-transparent opacity-60" />

                <div className="absolute top-4 left-4">
                  <span className="bg-brand-navy-950/90 text-brand-cyan-400 border border-brand-cyan-500/40 text-xs font-bold px-3 py-1.5 rounded-lg shadow-md backdrop-blur-sm">
                    {current.badge}
                  </span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenLightbox(current.image, current.title);
                  }}
                  className="absolute bottom-4 right-4 p-2.5 rounded-xl bg-brand-cyan-500 text-brand-navy-950 font-bold shadow-lg hover:bg-brand-cyan-400 transition"
                  title="Ampliar fotografia"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-brand-cyan-400 font-bold">
                  {current.phase}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-white mt-1">
                  {current.title}
                </h3>
                <p className="mt-3 text-slate-300 text-sm leading-relaxed">
                  {current.desc}
                </p>
              </div>

              {/* Highlights List */}
              <div className="space-y-2.5 pt-2 border-t border-slate-800">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                  Trabalhos executados nesta etapa:
                </span>
                {current.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-brand-cyan-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex items-center gap-3">
                <button
                  onClick={() => openQuoteModal('Construção civil')}
                  className="inline-flex items-center gap-2 bg-brand-cyan-500 hover:bg-brand-cyan-400 text-brand-navy-950 font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-xl transition shadow"
                >
                  <span>Orçar Obra Semelhante</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    const next = (activeStage + 1) % stages.length;
                    setActiveStage(next);
                  }}
                  className="text-xs text-slate-300 hover:text-white px-3 py-2 font-semibold"
                >
                  Ver Próxima Etapa →
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
