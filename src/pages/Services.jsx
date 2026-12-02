import React from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  HardHat,
  Zap,
  Camera,
  Droplets,
  Check,
  ArrowRight,
  MessageSquare
} from 'lucide-react';
import { SERVICE_BRANCHES, COMPANY_INFO } from '../data/companyData';
import ServicesMarquee from '../components/ServicesMarquee';
import BranchWorksReel from '../components/BranchWorksReel';
import Reveal from '../components/Reveal';
import BlueprintSpotlight from '../components/BlueprintSpotlight';
import { trackWhatsAppClick } from '../utils/analytics';

const iconMap = {
  Compass,
  HardHat,
  Zap,
  Camera,
  Droplets
};

export default function Services() {
  const handleWhatsApp = (branchName) => {
    trackWhatsAppClick('services_catalog', branchName);
    const msg = encodeURIComponent(
      `Olá Jotta Solution! Gostaria de solicitar um orçamento para a área de ${branchName} em Moçambique.`
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${msg}`, '_blank');
  };

  return (
    <div className="bg-brand-cream text-slate-800 overflow-x-clip">
      
      {/* Page Header */}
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
          <div className="max-w-3xl">
            <p className="hero-animate-1 text-xs font-bold uppercase tracking-[0.2em] text-brand-cyan-400 mb-3">
              Ramos de Atuação da Jotta Solution Lda
            </p>
            <h1 className="hero-animate-2 text-3xl sm:text-5xl font-bold font-heading text-white leading-tight">
              Serviços Organizados por Especialidade Técnica
            </h1>
            <p className="hero-animate-3 mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              Agrupámos todas as nossas valências em 5 grandes áreas para que encontre exatamente o que o seu imóvel, escola, loja, ginásio ou unidade industrial precisa em todo Moçambique.
            </p>
          </div>
        </div>
      </section>

      <ServicesMarquee />

      {/* 5 Main Branches Editorial Showcase — Uniform Cream Page */}
      <section className="py-20 bg-brand-cream border-b border-brand-cream-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-14">
            {SERVICE_BRANCHES.map((branch, idx) => {
              const IconComp = iconMap[branch.icon] || HardHat;
              const reverse = idx % 2 === 1;

              return (
                <Reveal key={branch.id} delay={80}>
                  <BlueprintSpotlight className="border border-brand-cream-border bg-brand-cream-light p-6 sm:p-10 transition-shadow duration-300 hover:shadow-lg">
                    <article
                      id={branch.id}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                    >
                      {/* Visual Column */}
                      <div className={`lg:col-span-5 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}>
                        {branch.hasRealPhotos && branch.coverImage ? (
                          <Reveal variant="curtain" delay={100}>
                            <Link
                              to={`/servicos/${branch.id}`}
                              className="block border border-brand-cream-border bg-white overflow-hidden group"
                            >
                              <img
                                src={branch.coverImage}
                                alt={branch.name}
                                className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                loading="lazy"
                              />
                            </Link>
                          </Reveal>
                        ) : (
                          <div className="aspect-[4/3] bg-brand-navy-950 text-white p-8 flex flex-col justify-between border border-slate-800 relative overflow-hidden">
                            <div
                              className="absolute inset-0 opacity-10 animate-grid-drift pointer-events-none"
                              style={{
                                backgroundImage:
                                  'linear-gradient(to right, #22D3EE 1px, transparent 1px), linear-gradient(to bottom, #22D3EE 1px, transparent 1px)',
                                backgroundSize: '30px 30px'
                              }}
                            />
                            <div className="relative z-10 flex items-center justify-between">
                              <span className="text-xs font-bold tracking-widest text-brand-cyan-400">
                                RAMO {branch.number}
                              </span>
                              <IconComp className="w-6 h-6 text-brand-cyan-400" />
                            </div>
                            <div className="relative z-10">
                              <p className="font-heading text-2xl font-bold text-white leading-snug">
                                {branch.name}
                              </p>
                              <p className="text-xs text-slate-400 mt-2">
                                Atuação em todo Moçambique • Jotta Solution Lda
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Editorial Content Column */}
                      <div className={`lg:col-span-7 ${reverse ? 'lg:order-1' : 'lg:order-2'} space-y-5`}>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-bold text-brand-cyan-700 tracking-widest shrink-0">
                            RAMO {branch.number}
                          </span>
                          <span className="h-px w-8 bg-brand-cyan-600/50" />
                          <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                            {branch.tagline}
                          </span>
                        </div>

                        <h2 className="text-2xl sm:text-3xl font-bold font-heading text-brand-navy-950">
                          {branch.name}
                        </h2>

                        <p className="text-base text-slate-700 leading-relaxed">
                          {branch.persuasiveCopy}
                        </p>

                        {branch.idealFor && (
                          <div className="border-l-2 border-brand-cyan-600 pl-4 py-2 text-sm text-slate-700 bg-brand-cream">
                            <span className="font-bold text-brand-navy-950">Indicação: </span>
                            <span>{branch.idealFor}</span>
                          </div>
                        )}

                        <div className="p-7 sm:p-8 bg-[#EBF0F6] border border-[#D4E0EC] border-l-[3px] border-l-brand-navy-800 space-y-4">
                          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-navy-800">
                            O que fazemos nesta área:
                          </p>
                          <ul className="space-y-3.5">
                            {branch.items.map((item, i) => (
                              <li key={i} className="group/item flex items-start gap-3 text-sm sm:text-base text-slate-800 font-medium leading-relaxed transition-transform duration-200 hover:translate-x-1">
                                <Check className="w-3.5 h-3.5 text-brand-navy-700/80 group-hover/item:text-brand-cyan-700 stroke-[2.2] shrink-0 mt-1.5 transition-colors" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-4 flex flex-wrap items-center gap-4">
                          <Link
                            to={`/servicos/${branch.id}`}
                            className="btn-sweep group inline-flex items-center gap-2 bg-brand-navy-950 hover:bg-brand-navy-800 text-white text-sm font-semibold px-6 py-3.5 rounded-sm transition-colors"
                          >
                            <span>Ver detalhes e fotografias</span>
                            <ArrowRight className="w-4 h-4 text-brand-cyan-400 transition-transform duration-300 group-hover:translate-x-1" />
                          </Link>

                          <button
                            onClick={() => handleWhatsApp(branch.name)}
                            className="inline-flex items-center gap-2 border border-brand-cream-border bg-brand-cream hover:border-emerald-600 text-slate-800 hover:text-emerald-700 text-sm font-semibold px-5 py-3.5 rounded-sm transition-colors"
                          >
                            <MessageSquare className="w-4 h-4 text-emerald-600" />
                            <span>Solicitar orçamento</span>
                          </button>
                        </div>
                      </div>
                    </article>

                    {branch.works && branch.works.length > 0 && (
                      <BranchWorksReel works={branch.works} branchName={branch.name} />
                    )}
                  </BlueprintSpotlight>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-brand-navy-900 text-white">
        <Reveal className="max-w-4xl mx-auto px-4 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold font-heading">
            Precisa de combinar várias especialidades numa única obra?
          </h2>
          <p className="text-slate-300 text-base max-w-2xl mx-auto">
            A Jotta Solution integra projeto, construção civil, eletricidade, canalização, climatização e segurança eletrónica para o seu projeto em todo Moçambique.
          </p>
          <div className="pt-2">
            <Link
              to="/contactos"
              className="btn-sweep group inline-flex items-center gap-2 bg-brand-cyan-500 hover:bg-brand-cyan-400 text-brand-navy-950 font-bold text-sm px-8 py-4 rounded-sm transition-colors"
            >
              <span>Solicitar orçamento</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </section>

    </div>
  );
}
