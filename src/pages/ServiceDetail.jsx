import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  Phone,
  ArrowLeft,
  Maximize2
} from 'lucide-react';
import {
  SERVICE_BRANCHES,
  SPECIALIZED_SERVICES,
  OTHER_SERVICES,
  COMPANY_INFO
} from '../data/companyData';
import { useProjects } from '../context/ProjectContext';
import ProjectCard from '../components/ProjectCard';
import BranchWorksReel from '../components/BranchWorksReel';
import Reveal from '../components/Reveal';
import { trackServiceView, trackWhatsAppClick, trackPhoneClick } from '../utils/analytics';

export default function ServiceDetail({ defaultSlug }) {
  const { slug: routeSlug } = useParams();
  const slug = routeSlug || defaultSlug;
  const { projects, openLightbox } = useProjects();

  const service =
    SERVICE_BRANCHES.find((b) => b.id === slug) ||
    SPECIALIZED_SERVICES.find((s) => s.id === slug) ||
    OTHER_SERVICES.find((s) => s.id === slug) ||
    SERVICE_BRANCHES[0];

  useEffect(() => {
    trackServiceView(service.name);
    window.scrollTo(0, 0);
  }, [slug, service.name]);

  const gallery = service.gallery || [];
  const items = service.items || [];
  const relatedProjects = projects.filter((p) => p.category === service.category);

  const handleWhatsApp = () => {
    trackWhatsAppClick(`service_detail_${service.id}`, service.name);
    const msg = encodeURIComponent(
      `Olá Jotta Solution! Gostaria de solicitar um orçamento para ${service.name} em Moçambique.`
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${msg}`, '_blank');
  };

  return (
    <div className="bg-brand-cream text-slate-800 overflow-x-clip">
      
      {/* Breadcrumb Bar */}
      <div className="bg-brand-cream-deep/70 border-b border-brand-cream-border py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <Link to="/" className="hover:text-brand-navy-950">Início</Link>
            <span>/</span>
            <Link to="/servicos" className="hover:text-brand-navy-950">Serviços</Link>
            <span>/</span>
            <span className="text-brand-navy-950 font-semibold">{service.name}</span>
          </div>
          <Link
            to="/servicos"
            className="hidden sm:inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-brand-navy-950"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Todos os ramos</span>
          </Link>
        </div>
      </div>

      {/* Hero Header */}
      <section className="relative bg-brand-navy-950 text-white py-16 sm:py-24 border-b border-slate-800 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.06] animate-grid-drift pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #22D3EE 1px, transparent 1px), linear-gradient(to bottom, #22D3EE 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-cyan-400/45 to-transparent animate-blueprint-scan pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="hero-animate-1 text-xs font-bold uppercase tracking-[0.2em] text-brand-cyan-400">
              Ramo Especializado • Atuação em todo {COMPANY_INFO.location}
            </p>
            <h1 className="hero-animate-2 text-3xl sm:text-5xl font-bold font-heading text-white leading-tight">
              {service.name}
            </h1>
            {service.tagline && (
              <p className="hero-animate-2 text-lg sm:text-xl text-brand-cyan-300 font-medium">
                {service.tagline}
              </p>
            )}
            <p className="hero-animate-3 text-base sm:text-lg text-slate-300 leading-relaxed">
              {service.persuasiveCopy || service.summary}
            </p>

            <div className="hero-animate-4 pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                to={`/contactos?servico=${encodeURIComponent(service.name)}`}
                className="btn-sweep group inline-flex items-center justify-center gap-2 bg-brand-cyan-500 hover:bg-brand-cyan-400 text-brand-navy-950 font-bold text-sm px-7 py-4 rounded-sm transition-colors"
              >
                <span>Solicitar orçamento nesta área</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <button
                onClick={handleWhatsApp}
                className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-6 py-4 rounded-sm transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Conversar no WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Scope & Included Services */}
      <section className="py-16 sm:py-20 bg-brand-cream border-b border-brand-cream-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <Reveal direction="left" className="lg:col-span-7 space-y-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-cyan-700 mb-2">
                  Âmbito Técnico Completo
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold font-heading text-brand-navy-950">
                  O que executamos em {service.name}
                </h2>
                <p className="mt-4 text-base text-slate-700 leading-relaxed">
                  {service.summary}
                </p>
              </div>

              {items.length > 0 && (
                <div className="space-y-3">
                  {items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-4 bg-brand-cream-light border border-brand-cream-border hover:border-brand-cyan-600/60 transition-colors"
                    >
                      <CheckCircle2 className="w-5 h-5 text-brand-cyan-600 shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base text-slate-800 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              )}

              {service.idealFor && (
                <div className="border-l-4 border-brand-cyan-600 pl-5 py-2.5 bg-brand-cream-light">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-navy-950">
                    Indicado para:
                  </p>
                  <p className="text-sm text-slate-700 mt-1">{service.idealFor}</p>
                </div>
              )}
            </Reveal>

            <Reveal direction="right" delay={120} className="lg:col-span-5">
              <div className="bg-brand-navy-950 text-white border border-slate-800 p-8 space-y-6 shadow-md">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-cyan-400">
                    {COMPANY_INFO.workingHours} • {COMPANY_INFO.location}
                  </p>
                  <h3 className="text-xl font-bold font-heading text-white mt-1">
                    Precisa de apoio em {service.name}?
                  </h3>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                    Fale diretamente com a nossa equipa técnica para avaliar o seu imóvel, escola, loja, ginásio ou empresa em todo Moçambique e receber uma proposta clara.
                  </p>
                </div>

                <div className="space-y-3">
                  <Link
                    to={`/contactos?servico=${encodeURIComponent(service.name)}`}
                    className="w-full block text-center bg-brand-cyan-500 hover:bg-brand-cyan-400 text-brand-navy-950 font-bold text-sm py-3.5 rounded-sm transition-colors"
                  >
                    Pedir orçamento no formulário
                  </Link>

                  <button
                    onClick={handleWhatsApp}
                    className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm py-3.5 rounded-sm transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Enviar mensagem no WhatsApp</span>
                  </button>

                  <a
                    href={`tel:${COMPANY_INFO.phone}`}
                    onClick={() => trackPhoneClick(`service_sidebar_${service.id}`)}
                    className="w-full inline-flex items-center justify-center gap-2 border border-slate-600 hover:border-white text-white font-semibold text-sm py-3 rounded-sm transition-colors"
                  >
                    <Phone className="w-4 h-4 text-brand-cyan-400" />
                    <span>Ligar: {COMPANY_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </Reveal>

          </div>

          {service.works && service.works.length > 0 && (
            <BranchWorksReel works={service.works} branchName={service.name} />
          )}
        </div>
      </section>

      {/* Real Photos Specifically for This Branch */}
      {gallery.length > 0 && (
        <section className="py-16 sm:py-20 bg-brand-cream-deep/50 border-b border-brand-cream-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-cyan-700 mb-2">
                Registo Real
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-brand-navy-950">
                Fotografias reais desta especialidade ({gallery.length})
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Clique em qualquer fotografia para ampliar e inspecionar os detalhes.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {gallery.map((item, idx) => (
                <Reveal key={idx} variant="curtain" delay={idx * 90}>
                  <figure className="bg-brand-cream-light border border-brand-cream-border overflow-hidden flex flex-col justify-between group h-full">
                    <div
                      onClick={() =>
                        openLightbox(
                          gallery.map((g) => g.src),
                          idx,
                          service.name,
                          service.category
                        )
                      }
                      className="relative aspect-[4/3] bg-white overflow-hidden cursor-pointer"
                    >
                      <img
                        src={item.src}
                        alt={item.caption}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        loading="lazy"
                      />
                      <span className="absolute bottom-3 right-3 p-2 bg-brand-navy-950/80 text-white rounded-sm opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>
                    <figcaption className="p-4 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-brand-cream-border">
                      {item.caption}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-16 sm:py-20 bg-brand-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-cyan-700 mb-2">
                  Portfólio Relacionado
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold font-heading text-brand-navy-950">
                  Obras executadas nesta área
                </h2>
              </div>
              <Link
                to="/projetos"
                className="text-sm font-semibold text-brand-navy-950 hover:text-brand-cyan-700 inline-flex items-center gap-1"
              >
                <span>Ver todos</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProjects.map((proj) => (
                <ProjectCard key={proj.id} project={proj} />
              ))}
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
