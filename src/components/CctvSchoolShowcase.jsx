import React, { useState } from 'react';
import { Camera, ShieldAlert, Monitor, CheckCircle, ArrowRight, Maximize2, MessageSquare } from 'lucide-react';
import { useProjects } from '../context/ProjectContext';
import { COMPANY_INFO } from '../data/companyData';
import { trackWhatsAppClick } from '../utils/analytics';

const cctvImages = [
  {
    url: "/images/cftv-central-monitoramento-dahua.jpg",
    title: "Central de Monitorização Dahua (8 Canais Ativos)",
    caption: "Mosaico de 8 câmaras em funcionamento contínuo transmitindo imagens em alta definição dos corredores, salas e pátio da escolinha."
  },
  {
    url: "/images/cftv-montagem-camaras-sirene.jpg",
    title: "Instalação no Topo com Sirene Perimetral",
    caption: "Técnico da Jotta Solution no topo da escada articulada a fixar as câmaras bullet e a sirene acústica de emergência."
  },
  {
    url: "/images/cftv-instalacao-equipa-escadote.jpg",
    title: "Equipa Técnica em Ação com Fardamento Oficial",
    caption: "Operacionais da Jotta Solution devidamente equipados com coletes de identificação durante a passagem de cabos e fixação."
  },
  {
    url: "/images/cftv-tecnica-uniforme-verificacao.jpg",
    title: "Inspeção e Verificação dos Componentes em Campo",
    caption: "Técnica da Jotta Solution a verificar as ligações e calibração dos sensores antes da fixação final."
  },
  {
    url: "/images/cftv-equipamento-dahua-tioc.jpg",
    title: "Câmara Dahua HDCVI TiOC Three-in-One",
    caption: "Equipamento profissional com inteligência artificial, luz estroboscópica e aviso sonoro com tubagem corrugada para proteção dos cabos."
  }
];

export default function CctvSchoolShowcase() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const { openLightbox, openQuoteModal } = useProjects();

  const current = cctvImages[selectedIdx];

  const handleOpenLightbox = (idx) => {
    openLightbox(cctvImages.map(img => img.url), idx, cctvImages[idx].title, "Instalação de CFTV na Escolinha");
  };

  const handleWhatsApp = () => {
    trackWhatsAppClick('cctv_school_showcase', 'Instalação de CFTV e Alarmes');
    const msg = encodeURIComponent('Olá Jotta Solution! Vi a instalação de câmaras e alarme na escolinha e gostaria de um orçamento de segurança para o meu espaço em Matola/Maputo.');
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${msg}`, '_blank');
  };

  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold mb-3">
              <Camera className="w-3.5 h-3.5" />
              <span>Caso Real de Sucesso • Segurança Eletrónica</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-brand-navy-900 leading-tight">
              Instalação de Sistema de Vigilância e Alarme em Escolinha
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              Proteção integral para alunos e corpo docente em Matola: implementação de câmaras <strong>Dahua TiOC</strong> com sirene de dissuasão ativa, central de 8 canais em tempo real e cablagem protegida.
            </p>
          </div>

          <div className="mt-6 lg:mt-0 flex items-center gap-3">
            <button
              onClick={() => openQuoteModal('Instalação de CFTV (Câmaras)')}
              className="bg-brand-navy-900 hover:bg-brand-navy-800 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-xl transition shadow"
            >
              Pedir Orçamento de CFTV
            </button>
            <button
              onClick={handleWhatsApp}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-3 rounded-xl transition flex items-center gap-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Main Interactive Showcase Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Selected Image */}
          <div className="lg:col-span-7">
            <div
              className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-slate-900 shadow-2xl border border-slate-200 group cursor-pointer"
              onClick={() => handleOpenLightbox(selectedIdx)}
            >
              <img
                src={current.url}
                alt={current.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter contrast-105 brightness-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-950/90 via-transparent to-transparent opacity-80" />

              <div className="absolute top-4 left-4">
                <span className="bg-emerald-600/90 text-white text-xs font-bold px-3 py-1 rounded-md shadow backdrop-blur-sm">
                  Trabalho Real da Equipa Jotta Solution
                </span>
              </div>

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h4 className="text-lg sm:text-xl font-bold font-heading">{current.title}</h4>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 line-clamp-2">{current.caption}</p>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenLightbox(selectedIdx);
                }}
                className="absolute top-4 right-4 p-2.5 rounded-xl bg-black/60 text-white hover:bg-brand-cyan-500 transition shadow"
                title="Ampliar foto"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Thumbnails & Technical Highlights */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Gallery Thumbnails List */}
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-3">
                Fotografias da Obra ({cctvImages.length} imagens):
              </span>
              <div className="grid grid-cols-5 gap-2">
                {cctvImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedIdx(i)}
                    className={`relative rounded-xl overflow-hidden aspect-square border-2 transition-all ${
                      selectedIdx === i
                        ? 'border-brand-cyan-500 ring-2 ring-brand-cyan-300 scale-105'
                        : 'border-slate-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img.url} alt={img.title} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Checklist of what was done */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <h4 className="font-heading font-bold text-brand-navy-900 text-sm">
                Destaques da Instalação Efetuada:
              </h4>
              <div className="space-y-2 text-xs text-slate-700">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Câmaras Dahua TiOC:</strong> Áudio bidirecional, sirene e luz azul/vermelha dissuasora.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Proteção da Cablagem:</strong> Toda a rede protegida por tubagem corrugada flexível contra sol e chuva.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Central em Tempo Real:</strong> Monitor com visualização contínua de 8 canais de gravação digital.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Equipa Uniformizada:</strong> Técnicos credenciados com foco na segurança das crianças e estética do imóvel.</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
