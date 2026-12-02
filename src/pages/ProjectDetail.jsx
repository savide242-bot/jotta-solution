import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, ArrowLeft, ArrowRight, MessageSquare, Maximize2 } from 'lucide-react';
import { useProjects } from '../context/ProjectContext';
import { COMPANY_INFO } from '../data/companyData';
import { trackWhatsAppClick, trackPhoneClick } from '../utils/analytics';

export default function ProjectDetail() {
  const { id } = useParams();
  const { projects, openLightbox } = useProjects();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const project = projects.find((p) => p.id === id) || projects[0];
  const gallery = (project.gallery || (project.coverImage ? [project.coverImage] : [])).filter(Boolean);
  const stages = project.stages || [];

  const handleWhatsApp = () => {
    trackWhatsAppClick('project_detail', project.title);
    const msg = encodeURIComponent(
      `Olá Jotta Solution! Vi o projeto "${project.title}" no vosso website e gostaria de solicitar um orçamento semelhante.`
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${msg}`, '_blank');
  };

  return (
    <div className="bg-brand-cream text-slate-800">
      
      {/* Breadcrumb */}
      <div className="bg-brand-cream-deep/70 border-b border-brand-cream-border py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Link to="/" className="hover:text-brand-navy-950">Início</Link>
            <span>/</span>
            <Link to="/projetos" className="hover:text-brand-navy-950">Projetos Realizados</Link>
            <span>/</span>
            <span className="text-brand-navy-950 font-semibold truncate max-w-xs sm:max-w-md">
              {project.title}
            </span>
          </div>
          <Link
            to="/projetos"
            className="hidden sm:inline-flex items-center gap-1.5 font-semibold text-slate-600 hover:text-brand-navy-950"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar aos projetos</span>
          </Link>
        </div>
      </div>

      {/* Header */}
      <section className="bg-brand-navy-950 text-white py-14 sm:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <span className="font-bold uppercase tracking-wider text-brand-cyan-400">
                {project.category}
              </span>
              <span className="text-slate-400 inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-brand-cyan-400" />
                {project.location}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold font-heading text-white leading-tight">
              {project.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-brand-cream border-b border-brand-cream-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Editorial Column */}
            <div className="lg:col-span-8 space-y-12">
              
              {/* Stage-by-Stage Progression */}
              {stages.length > 0 && (
                <div className="space-y-8">
                  <div className="border-b border-brand-cream-border pb-4">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-cyan-700 mb-1">
                      Evolução do Trabalho
                    </p>
                    <h2 className="text-2xl font-bold font-heading text-brand-navy-950">
                      Etapas Executadas no Terreno
                    </h2>
                  </div>

                  <div className="space-y-10">
                    {stages.map((st, idx) => (
                      <article
                        key={idx}
                        className="border border-brand-cream-border bg-brand-cream-light p-6 sm:p-8 space-y-4"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold uppercase tracking-wider text-brand-cyan-700">
                            {st.stage}
                          </span>
                          <span className="text-slate-400">
                            Fase {idx + 1} de {stages.length}
                          </span>
                        </div>

                        <h3 className="text-xl font-bold font-heading text-brand-navy-950">
                          {st.title}
                        </h3>

                        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                          {st.desc}
                        </p>

                        <div
                          onClick={() => openLightbox(gallery, idx, project.title, project.category)}
                          className="relative border border-slate-200 bg-slate-900 overflow-hidden cursor-pointer group"
                        >
                          <img
                            src={st.image}
                            alt={st.title}
                            className="w-full max-h-[480px] object-cover group-hover:scale-[1.02] transition-transform duration-300"
                          />
                          <span className="absolute bottom-3 right-3 p-2 bg-brand-navy-950/80 text-white rounded-sm opacity-0 group-hover:opacity-100 transition-opacity">
                            <Maximize2 className="w-4 h-4" />
                          </span>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {/* Complete Gallery Grid */}
              {gallery.length > 0 ? (
                <div className="space-y-6">
                  <div className="border-b border-slate-200 pb-4">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-cyan-700 mb-1">
                      Galeria do Projeto
                    </p>
                    <h2 className="text-2xl font-bold font-heading text-brand-navy-950">
                      Todas as fotografias ({gallery.length})
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {gallery.map((imgUrl, i) => (
                      <div
                        key={i}
                        onClick={() => openLightbox(gallery, i, project.title, project.category)}
                        className="border border-slate-200 bg-slate-900 overflow-hidden cursor-pointer group relative aspect-[4/3]"
                      >
                        <img
                          src={imgUrl}
                          alt={`${project.title} — imagem ${i + 1}`}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                          loading="lazy"
                        />
                        <span className="absolute bottom-3 right-3 p-2 bg-brand-navy-950/80 text-white rounded-sm opacity-0 group-hover:opacity-100 transition-opacity">
                          <Maximize2 className="w-4 h-4" />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="bg-slate-50 border border-slate-200 p-8 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-cyan-700">
                    Registo Fotográfico em Atualização
                  </p>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    As fotografias desta instalação estão a ser preparadas para publicação. Para conhecer casos semelhantes ou agendar uma demonstração técnica no seu espaço, contacte a nossa equipa pelo WhatsApp.
                  </p>
                </div>
              )}

            </div>

            {/* Right Technical Sheet Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-brand-cream-light border border-brand-cream-border p-6 space-y-5">
                <h3 className="font-heading font-bold text-base uppercase tracking-wider text-brand-navy-950 border-b border-brand-cream-border pb-3">
                  Ficha Técnica
                </h3>

                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Empresa Responsável
                    </dt>
                    <dd className="font-semibold text-brand-navy-950 mt-0.5">{COMPANY_INFO.name}</dd>
                  </div>

                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Localização
                    </dt>
                    <dd className="font-semibold text-brand-navy-950 mt-0.5">{project.location}</dd>
                  </div>

                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Categoria
                    </dt>
                    <dd className="font-semibold text-brand-navy-950 mt-0.5">{project.category}</dd>
                  </div>

                  {project.clientType && (
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Tipologia
                      </dt>
                      <dd className="font-semibold text-brand-navy-950 mt-0.5">{project.clientType}</dd>
                    </div>
                  )}

                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Contacto Direto
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`tel:${COMPANY_INFO.phone}`}
                        onClick={() => trackPhoneClick('project_detail_sidebar')}
                        className="font-semibold text-brand-cyan-700 hover:underline"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="bg-brand-navy-950 text-white p-6 space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-cyan-400">
                  Solicite uma Proposta
                </p>
                <h4 className="font-heading font-bold text-xl">
                  Tem um projeto semelhante?
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Fale com a nossa equipa técnica para avaliar o seu imóvel ou obra em todo Moçambique.
                </p>
                <div className="space-y-3 pt-2">
                  <Link
                    to={`/contactos?servico=${encodeURIComponent(project.category)}`}
                    className="w-full block text-center bg-brand-cyan-500 hover:bg-brand-cyan-400 text-brand-navy-950 font-bold text-sm py-3 rounded-sm transition-colors"
                  >
                    Pedir orçamento
                  </Link>
                  <button
                    onClick={handleWhatsApp}
                    className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm py-3 rounded-sm transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Conversar no WhatsApp</span>
                  </button>
                </div>
              </div>
            </aside>

          </div>
        </div>
      </section>

    </div>
  );
}
