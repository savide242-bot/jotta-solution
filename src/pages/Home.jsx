import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, MessageSquare, MapPin, Check, Compass, ShieldCheck, Clock } from 'lucide-react';
import { COMPANY_INFO, SERVICE_BRANCHES } from '../data/companyData';
import ServicesMarquee from '../components/ServicesMarquee';
import BranchWorksReel from '../components/BranchWorksReel';
import Reveal from '../components/Reveal';
import BlueprintSpotlight from '../components/BlueprintSpotlight';
import AnimatedCounter from '../components/AnimatedCounter';
import { trackWhatsAppClick, trackPhoneClick } from '../utils/analytics';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let rafId = null;
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          setScrollY(Math.min(window.scrollY, 800));
          rafId = null;
        });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleWhatsApp = () => {
    trackWhatsAppClick('home_cta');
    const msg = encodeURIComponent(
      'Olá Jotta Solution! Gostaria de solicitar um orçamento para um projeto em Moçambique.'
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${msg}`, '_blank');
  };

  return (
    <div className="bg-brand-cream text-slate-800 overflow-x-clip">
      
      {/* =========================================================================
          HERO SECTION — PRIMEIRA IMPRESSÃO DE AUTORIDADE
          ========================================================================= */}
      <section className="relative bg-brand-navy-950 text-white overflow-hidden">
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ transform: `translate3d(0, ${scrollY * 0.16}px, 0)` }}
        >
          <img
            src="/images/obra-fase-3-pavimento-laje.jpg"
            alt="Execução de obra civil pela Jotta Solution Lda em Moçambique"
            className="w-full h-full object-cover object-center opacity-30 animate-kenburns"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy-950 via-brand-navy-950/92 to-brand-navy-900/75" />
          <div
            className="absolute inset-0 opacity-[0.06] animate-grid-drift"
            style={{
              backgroundImage:
                'linear-gradient(to right, #22D3EE 1px, transparent 1px), linear-gradient(to bottom, #22D3EE 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }}
          />
          {/* Subtle CAD Laser Scanline */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-cyan-400/50 to-transparent shadow-[0_0_16px_rgba(34,211,238,0.45)] animate-blueprint-scan"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-36">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="hero-animate-1 inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-brand-cyan-400 mb-5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-cyan-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-cyan-400" />
                </span>
                <span>{COMPANY_INFO.location} • {COMPANY_INFO.slogan}</span>
              </p>

              <h1 className="hero-animate-2 text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-white leading-[1.08] tracking-tight">
                Construímos soluções. <br />
                <span className="text-brand-cyan-400">Transformamos espaços.</span>
              </h1>

              <p className="hero-animate-3 mt-6 text-base sm:text-xl text-slate-300 leading-relaxed max-w-2xl font-normal">
                Excelência, profissionalismo e compromisso em cada projecto. Na Jotta Solution Lda, transformamos ideias em soluções de qualidade, com rigor técnico, atenção ao detalhe e dedicação em cada etapa.
              </p>

              <div className="hero-animate-4 mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link
                  to="/contactos"
                  className="btn-sweep group inline-flex items-center justify-center gap-2.5 bg-brand-cyan-500 hover:bg-brand-cyan-400 text-brand-navy-950 font-bold text-sm sm:text-base px-8 py-4 rounded-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-cyan-500/25"
                >
                  <span>Solicite um orçamento</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </Link>

                <Link
                  to="/servicos"
                  className="inline-flex items-center justify-center gap-2 border border-slate-500 hover:border-brand-cyan-400 hover:bg-white/5 text-white font-semibold text-sm sm:text-base px-7 py-4 rounded-sm transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Explorar áreas de atuação</span>
                </Link>
              </div>

              {/* Key Facts Strip */}
              <div className="hero-animate-4 mt-14 pt-8 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
                <div>
                  <p className="font-semibold text-white">
                    <AnimatedCounter target={5} /> Ramos Estruturados
                  </p>
                  <p className="text-slate-400 mt-1">Da arquitetura à energia e segurança</p>
                </div>
                <div>
                  <p className="font-semibold text-white">Cobertura Nacional</p>
                  <p className="text-slate-400 mt-1">Prestamos serviço em todo Moçambique</p>
                </div>
                <div>
                  <p className="font-semibold text-white inline-flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span>{COMPANY_INFO.workingHours}</span>
                  </p>
                  <br />
                  <a
                    href={`tel:${COMPANY_INFO.phone}`}
                    onClick={() => trackPhoneClick('home_hero')}
                    className="text-brand-cyan-400 hover:underline mt-1 inline-block"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Floating Architectural & Engineering CAD Spec Panel (Desktop) */}
            <div className="hidden lg:block lg:col-span-5 hero-animate-3">
              <div className="animate-arch-float relative bg-brand-navy-900/65 backdrop-blur-md border border-brand-cyan-500/25 p-7 shadow-2xl">
                {/* CAD Crosshair Corners */}
                <span className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-brand-cyan-400" />
                <span className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-brand-cyan-400" />
                <span className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-brand-cyan-400" />
                <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-brand-cyan-400" />

                <div className="flex items-center justify-between border-b border-slate-700/80 pb-4 mb-5">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand-cyan-400">
                      Padrão Técnico Jotta Solution
                    </p>
                    <p className="text-sm font-heading font-bold text-white mt-0.5">
                      Engenharia • Obra • Segurança
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Online 24h
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-5">
                  <div className="bg-brand-navy-950/75 border border-slate-800 p-4">
                    <Compass className="w-4 h-4 text-brand-cyan-400 mb-2" />
                    <p className="text-2xl font-heading font-bold text-white">
                      <AnimatedCounter target={5} /> Ramos
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Especialidades integradas
                    </p>
                  </div>

                  <div className="bg-brand-navy-950/75 border border-slate-800 p-4">
                    <Clock className="w-4 h-4 text-brand-cyan-400 mb-2" />
                    <p className="text-2xl font-heading font-bold text-white">
                      <AnimatedCounter target={24} suffix=" Horas" />
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Resposta técnica contínua
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs text-slate-300 border-t border-slate-800 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-brand-cyan-400" />
                      <span>Equipa identificada em obra</span>
                    </span>
                    <span className="text-brand-cyan-400 font-semibold">100%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Cobertura geográfica</span>
                    <span className="text-white font-semibold">Todo Moçambique</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Projetos de arquitetura</span>
                    <span className="text-white font-semibold">Escala 1:100</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          FAIXA DE RAMOS PRINCIPAIS EM SCROLL INFINITO
          ========================================================================= */}
      <ServicesMarquee />

      {/* =========================================================================
          APRESENTAÇÃO DA EMPRESA — PROPOSTA DE VALOR & CONFIANÇA
          ========================================================================= */}
      <section className="py-20 sm:py-24 bg-brand-cream border-b border-brand-cream-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <Reveal direction="left" className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-cyan-700">
                Quem Somos
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-brand-navy-950 leading-tight">
                Conheça a Jotta Solution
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
              <p className="text-base font-bold text-brand-navy-950 border-l-4 border-brand-cyan-600 pl-4 py-1">
                Jotta Solution Lda: Qualidade, confiança e excelência em cada solução.
              </p>

              <div className="pt-3">
                <Link
                  to="/sobre"
                  className="group inline-flex items-center gap-2 text-sm font-bold text-brand-navy-950 hover:text-brand-cyan-700 transition-colors border-b-2 border-brand-cyan-500 pb-1"
                >
                  <span>Conhecer melhor a Jotta Solution</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-6">
              <Reveal variant="curtain" delay={120}>
                <div className="relative border border-brand-cream-border bg-brand-cream-light p-3 shadow-sm hover:shadow-xl transition-all duration-500 group overflow-hidden">
                  {/* Architectural Drafting Corner Calibration Ticks */}
                  <span aria-hidden="true" className="pointer-events-none absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 border-brand-cyan-600/60 group-hover:border-brand-cyan-600 transition-colors z-10" />
                  <span aria-hidden="true" className="pointer-events-none absolute top-1.5 right-1.5 w-3 h-3 border-t-2 border-r-2 border-brand-cyan-600/60 group-hover:border-brand-cyan-600 transition-colors z-10" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-1.5 left-1.5 w-3 h-3 border-b-2 border-l-2 border-brand-cyan-600/60 group-hover:border-brand-cyan-600 transition-colors z-10" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 border-brand-cyan-600/60 group-hover:border-brand-cyan-600 transition-colors z-10" />

                  <div className="overflow-hidden bg-white">
                    <img
                      src="/images/planta-alcados-tipo4.jpg"
                      alt="Alçados arquitetónicos elaborados pela Jotta Solution Lda"
                      className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="pt-3 px-2 flex items-center justify-between text-xs text-slate-600">
                    <span className="font-semibold text-brand-navy-900">
                      Projeto Arquitetónico — Residência Tipo 4
                    </span>
                    <span>Escala 1:100 • Jotta Solution</span>
                  </div>
                </div>
              </Reveal>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          5 RAMOS PRINCIPAIS — FUNDO CREME UNIFORME E HARMONIOSO
          ========================================================================= */}
      <section className="py-20 sm:py-24 bg-brand-cream-deep/65 border-b border-brand-cream-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-cyan-700 mb-2">
                Áreas de Atuação da Jotta Solution
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-brand-navy-950">
                Tudo o que executamos, organizado por especialidade
              </h2>
              <p className="mt-3 text-base text-slate-700 leading-relaxed">
                Cada ramo abrange soluções completas para responder ao que o seu projeto realmente precisa — sem termos vagos nem serviços isolados.
              </p>
            </div>

            <Link
              to="/servicos"
              className="group inline-flex items-center gap-2 text-sm font-bold text-brand-navy-950 hover:text-brand-cyan-700 transition-colors shrink-0"
            >
              <span>Ver detalhe de todos os ramos</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </Reveal>

          <div className="space-y-12">
            {SERVICE_BRANCHES.map((branch, idx) => (
              <Reveal key={branch.id} delay={idx * 60}>
                <BlueprintSpotlight className="bg-brand-cream-light border border-brand-cream-border p-7 sm:p-10 transition-all duration-300 hover:border-brand-cyan-600/60 hover:shadow-lg">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left: Ramo Header & Persuasive Copy */}
                    <div className="lg:col-span-6 space-y-4">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold tracking-[0.2em] text-brand-cyan-700 shrink-0">
                          RAMO {branch.number}
                        </span>
                        <span className="h-px flex-1 bg-brand-cream-border group-hover/spot:bg-brand-cyan-600/60 transition-colors duration-300" />
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bold font-heading text-brand-navy-950 group-hover/spot:text-brand-cyan-700 transition-colors">
                        {branch.name}
                      </h3>

                      <p className="text-sm sm:text-base font-semibold text-brand-navy-800">
                        {branch.tagline}
                      </p>

                      <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                        {branch.persuasiveCopy || branch.summary}
                      </p>

                      {branch.idealFor && (
                        <div className="border-l-2 border-brand-cyan-600 pl-3.5 py-2 text-xs sm:text-sm text-slate-700 bg-brand-cream">
                          <span className="font-bold text-brand-navy-950">Indicação: </span>
                          <span>{branch.idealFor}</span>
                        </div>
                      )}

                      <div className="pt-2 flex flex-wrap items-center gap-5">
                        <Link
                          to={`/servicos/${branch.id}`}
                          className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy-950 hover:text-brand-cyan-700 transition-colors"
                        >
                          <span>Explorar ramo completo</span>
                          <ArrowRight className="w-4 h-4 text-brand-cyan-600 transition-transform duration-300 group-hover/spot:translate-x-1.5" />
                        </Link>

                        <Link
                          to={`/contactos?servico=${encodeURIComponent(branch.name)}`}
                          className="text-sm font-semibold text-brand-cyan-700 hover:text-brand-navy-950 transition-colors underline underline-offset-4"
                        >
                          Pedir orçamento
                        </Link>
                      </div>
                    </div>

                    {/* Right: Soft Integrated Architectural Slate-Blue Services Panel */}
                    <div className="lg:col-span-6 p-7 sm:p-9 bg-[#EBF0F6] border border-[#D4E0EC] border-l-[3px] border-l-brand-navy-800">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-navy-800 mb-5">
                        O que fazemos nesta área:
                      </p>
                      <ul className="space-y-4">
                        {branch.items.map((sub, i) => (
                          <li
                            key={i}
                            className="group/item flex items-start gap-3 text-sm sm:text-base text-slate-800 font-medium leading-relaxed transition-transform duration-200 hover:translate-x-1"
                          >
                            <Check className="w-3.5 h-3.5 text-brand-navy-700/80 group-hover/item:text-brand-cyan-700 stroke-[2.2] mt-1.5 shrink-0 transition-colors" />
                            <span>{sub}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Works Done in This Branch — Slow Infinite Draggable Reel (No duplicate descriptions above) */}
                  {branch.works && branch.works.length > 0 && (
                    <BranchWorksReel works={branch.works} branchName={branch.name} />
                  )}
                </BlueprintSpotlight>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          PORQUÊ ESCOLHER A JOTTA SOLUTION? + PROCESSO DE TRABALHO
          ========================================================================= */}
      <section className="py-20 sm:py-24 bg-brand-cream border-b border-brand-cream-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <Reveal className="max-w-2xl mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-cyan-700 mb-2">
              Compromisso de Execução
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-brand-navy-950">
              Porquê escolher a Jotta Solution?
            </h2>
            <p className="mt-3 text-base text-slate-700 leading-relaxed">
              Cada obra representa um investimento importante. Estruturamos o nosso trabalho para oferecer segurança técnica do primeiro esboço à conclusão.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            <Reveal delay={0} className="group border-t-2 border-brand-navy-950 pt-5 transition-all duration-300 hover:-translate-y-1">
              <span className="text-[11px] font-bold tracking-[0.2em] text-brand-cyan-700 block mb-2">
                01
              </span>
              <h3 className="font-heading font-bold text-base text-brand-navy-950 group-hover:text-brand-cyan-700 transition-colors">
                Diversidade de soluções
              </h3>
              <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                Arquitetura, construção civil, eletricidade, climatização, canalização e segurança coordenados num único parceiro.
              </p>
            </Reveal>

            <Reveal delay={90} className="group border-t-2 border-brand-cyan-600 pt-5 transition-all duration-300 hover:-translate-y-1">
              <span className="text-[11px] font-bold tracking-[0.2em] text-brand-cyan-700 block mb-2">
                02
              </span>
              <h3 className="font-heading font-bold text-base text-brand-navy-950 group-hover:text-brand-cyan-700 transition-colors">
                Atenção aos detalhes
              </h3>
              <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                Cuidado no alinhamento, nivelamento de superfícies, proteção de cablagens e limpeza de acabamento.
              </p>
            </Reveal>

            <Reveal delay={180} className="group border-t-2 border-brand-navy-950 pt-5 transition-all duration-300 hover:-translate-y-1">
              <span className="text-[11px] font-bold tracking-[0.2em] text-brand-cyan-700 block mb-2">
                03
              </span>
              <h3 className="font-heading font-bold text-base text-brand-navy-950 group-hover:text-brand-cyan-700 transition-colors">
                Organização na execução
              </h3>
              <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                Sequência lógica das fases em obra para evitar demolições corretivas, atrasos e custos duplicados.
              </p>
            </Reveal>

            <Reveal delay={270} className="group border-t-2 border-brand-cyan-600 pt-5 transition-all duration-300 hover:-translate-y-1">
              <span className="text-[11px] font-bold tracking-[0.2em] text-brand-cyan-700 block mb-2">
                04
              </span>
              <h3 className="font-heading font-bold text-base text-brand-navy-950 group-hover:text-brand-cyan-700 transition-colors">
                Compromisso com a qualidade
              </h3>
              <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                Seleção rigorosa de materiais e técnicas adequadas às exigências estruturais e climáticas locais.
              </p>
            </Reveal>

            <Reveal delay={360} className="group border-t-2 border-brand-navy-950 pt-5 transition-all duration-300 hover:-translate-y-1">
              <span className="text-[11px] font-bold tracking-[0.2em] text-brand-cyan-700 block mb-2">
                05
              </span>
              <h3 className="font-heading font-bold text-base text-brand-navy-950 group-hover:text-brand-cyan-700 transition-colors">
                Soluções adaptadas
              </h3>
              <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                Cada proposta é ajustada às reais necessidades do seu imóvel, escola, loja, ginásio ou espaço industrial.
              </p>
            </Reveal>
          </div>

          {/* Como funciona o atendimento */}
          <Reveal delay={100} className="mt-16 bg-brand-cream-light border border-brand-cream-border p-8 sm:p-10 relative">
            <h3 className="font-heading font-bold text-xl text-brand-navy-950 mb-10">
              Como iniciamos o seu projeto em 3 passos simples
            </h3>
            <div className="relative">
              {/* Architectural horizontal connector line on desktop */}
              <Reveal
                variant="line"
                delay={220}
                className="hidden md:block absolute top-4 left-4 right-1/3 h-px bg-gradient-to-r from-brand-navy-800 via-brand-cyan-600 to-brand-cyan-500/40 pointer-events-none"
              >
                <span className="sr-only">Linha de progresso</span>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm relative z-10">
                <Reveal delay={80} className="group">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-8 rounded-full bg-brand-navy-950 text-white text-xs font-bold flex items-center justify-center border border-brand-cyan-500/40 group-hover:bg-brand-cyan-600 group-hover:scale-105 transition-all duration-300">
                      01
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan-700">
                      Passo 1
                    </span>
                  </div>
                  <h4 className="font-heading font-bold text-base text-brand-navy-950">
                    Contacto e Levantamento
                  </h4>
                  <p className="text-slate-700 mt-2 leading-relaxed">
                    Conversamos pelo telefone, WhatsApp ou agendamos uma visita técnica ao local em qualquer ponto de Moçambique para avaliar o espaço.
                  </p>
                </Reveal>

                <Reveal delay={200} className="group">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-8 rounded-full bg-brand-navy-950 text-white text-xs font-bold flex items-center justify-center border border-brand-cyan-500/40 group-hover:bg-brand-cyan-600 group-hover:scale-105 transition-all duration-300">
                      02
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan-700">
                      Passo 2
                    </span>
                  </div>
                  <h4 className="font-heading font-bold text-base text-brand-navy-950">
                    Proposta Técnica e Orçamento
                  </h4>
                  <p className="text-slate-700 mt-2 leading-relaxed">
                    Apresentamos o escopo dos trabalhos, especificações técnicas e orçamento detalhado para sua aprovação sem surpresas.
                  </p>
                </Reveal>

                <Reveal delay={320} className="group">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-8 rounded-full bg-brand-navy-950 text-white text-xs font-bold flex items-center justify-center border border-brand-cyan-500/40 group-hover:bg-brand-cyan-600 group-hover:scale-105 transition-all duration-300">
                      03
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan-700">
                      Passo 3
                    </span>
                  </div>
                  <h4 className="font-heading font-bold text-base text-brand-navy-950">
                    Execução e Entrega
                  </h4>
                  <p className="text-slate-700 mt-2 leading-relaxed">
                    A nossa equipa fardada executa a obra com acompanhamento contínuo até aos testes finais e entrega do espaço pronto.
                  </p>
                </Reveal>
              </div>
            </div>
          </Reveal>

        </div>
      </section>

      {/* =========================================================================
          CHAMADA PARA AÇÃO FINAL
          ========================================================================= */}
      <section className="py-20 bg-brand-navy-900 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.05] animate-grid-drift pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #22D3EE 1px, transparent 1px), linear-gradient(to bottom, #22D3EE 1px, transparent 1px)',
            backgroundSize: '36px 36px'
          }}
        />
        <Reveal className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white">
            Tem um projeto em mente?
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Estamos disponíveis 24 horas para conhecer as suas necessidades e apresentar uma solução adequada para a sua obra ou instalação técnica em todo Moçambique.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contactos"
              className="btn-sweep group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-cyan-500 hover:bg-brand-cyan-400 text-brand-navy-950 font-bold text-sm px-8 py-4 rounded-sm transition-all duration-300 hover:shadow-xl hover:shadow-brand-cyan-500/25"
            >
              <span>Solicitar orçamento</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>

            <button
              onClick={handleWhatsApp}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-7 py-4 rounded-sm transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Falar no WhatsApp ({COMPANY_INFO.phoneDisplay})</span>
            </button>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-brand-cyan-400" />
              {COMPANY_INFO.address}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-brand-cyan-400" />
              {COMPANY_INFO.phoneDisplay} • {COMPANY_INFO.workingHours}
            </span>
          </div>
        </Reveal>
      </section>

    </div>
  );
}
