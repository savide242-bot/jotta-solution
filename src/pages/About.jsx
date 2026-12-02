import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import Reveal from '../components/Reveal';

export default function About() {
  return (
    <div className="bg-brand-cream text-slate-800 overflow-x-clip">
      
      {/* Header */}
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
              Sobre Nós • {COMPANY_INFO.location}
            </p>
            <h1 className="hero-animate-2 text-3xl sm:text-5xl font-bold font-heading text-white leading-tight">
              {COMPANY_INFO.name}
            </h1>
            <p className="hero-animate-3 mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              {COMPANY_INFO.slogan} Soluções técnicas completas em arquitetura, construção civil, eletricidade, segurança eletrónica, canalização e refrigeração em todo Moçambique.
            </p>
          </div>
        </div>
      </section>

      {/* Presentation */}
      <section className="py-20 bg-brand-cream border-b border-brand-cream-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <Reveal direction="left" className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-cyan-700">
                Apresentação da Empresa
              </p>
              <h2 className="text-3xl font-bold font-heading text-brand-navy-950 leading-tight">
                Qualidade, confiança e excelência em cada solução
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                A <strong>Jotta Solution Lda</strong> é uma empresa dedicada a oferecer soluções técnicas completas, pautadas pelo profissionalismo, qualidade e compromisso com cada cliente.
              </p>
              <p className="text-base text-slate-700 leading-relaxed">
                Actuamos em diferentes áreas, reunindo conhecimento técnico, experiência e uma equipa preparada para responder às necessidades de cada projecto, desde a concepção até à execução.
              </p>
              <p className="text-base text-slate-700 leading-relaxed">
                A nossa prioridade é entregar resultados com rigor, responsabilidade e atenção ao detalhe, construindo relações de confiança e garantindo um elevado padrão de qualidade em tudo o que fazemos.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                <div className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-cyan-600 shrink-0 mt-1" />
                  <span>Desenho técnico e planeamento rigoroso</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-cyan-600 shrink-0 mt-1" />
                  <span>Execução de obra acompanhada no local</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-cyan-600 shrink-0 mt-1" />
                  <span>Equipa identificada e preparada</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-cyan-600 shrink-0 mt-1" />
                  <span>Atendimento 24 horas em todo Moçambique</span>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-5">
              <Reveal variant="curtain" delay={120}>
                <div className="relative border border-brand-cream-border bg-brand-cream-light p-3 group shadow-sm hover:shadow-xl transition-all duration-500">
                  <span aria-hidden="true" className="pointer-events-none absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 border-brand-cyan-600/60 group-hover:border-brand-cyan-600 transition-colors z-10" />
                  <span aria-hidden="true" className="pointer-events-none absolute top-1.5 right-1.5 w-3 h-3 border-t-2 border-r-2 border-brand-cyan-600/60 group-hover:border-brand-cyan-600 transition-colors z-10" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-1.5 left-1.5 w-3 h-3 border-b-2 border-l-2 border-brand-cyan-600/60 group-hover:border-brand-cyan-600 transition-colors z-10" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 border-brand-cyan-600/60 group-hover:border-brand-cyan-600 transition-colors z-10" />
                  <div className="overflow-hidden">
                    <img
                      src="/images/obra-fase-2-betonagem.jpg"
                      alt="Equipa técnica da Jotta Solution em execução de obra"
                      className="w-full h-[380px] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="pt-3 px-2 text-xs text-slate-600">
                    Equipa Jotta Solution uniformizada durante trabalhos de betonagem em obra.
                  </p>
                </div>
              </Reveal>
            </div>

          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-brand-navy-900 text-white">
        <Reveal className="max-w-4xl mx-auto px-4 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold font-heading">
            Vamos conversar sobre o seu próximo projeto?
          </h2>
          <p className="text-slate-300 text-base max-w-xl mx-auto">
            A nossa equipa atende 24 horas para avaliar necessidades de construção, projetos e soluções técnicas em todo Moçambique.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contactos"
              className="btn-sweep inline-flex items-center gap-2 bg-brand-cyan-500 hover:bg-brand-cyan-400 text-brand-navy-950 font-bold text-sm px-7 py-3.5 rounded-sm transition-colors"
            >
              <span>Solicitar orçamento</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/servicos"
              className="inline-flex items-center gap-2 border border-slate-500 hover:border-white text-white font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors"
            >
              <span>Ver áreas de atuação</span>
            </Link>
          </div>
        </Reveal>
      </section>

    </div>
  );
}
