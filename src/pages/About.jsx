import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import Reveal from '../components/Reveal';

export default function About() {
  return (
    <div className="bg-brand-cream text-slate-800 overflow-x-hidden">
      
      {/* Header */}
      <section className="bg-brand-navy-950 text-white py-16 sm:py-24 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="hero-animate-1 text-xs font-bold uppercase tracking-[0.2em] text-brand-cyan-400 mb-3">
              Sobre Nós • {COMPANY_INFO.location}
            </p>
            <h1 className="hero-animate-2 text-3xl sm:text-5xl font-bold font-heading text-white leading-tight">
              {COMPANY_INFO.name}
            </h1>
            <p className="hero-animate-3 mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              {COMPANY_INFO.slogan} Atuamos com compromisso e organização em arquitetura, construção civil e soluções técnicas em todo Moçambique.
            </p>
          </div>
        </div>
      </section>

      {/* Presentation */}
      <section className="py-20 bg-brand-cream border-b border-brand-cream-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <Reveal direction="left" className="lg:col-span-7 space-y-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-cyan-700">
                Apresentação da Empresa
              </p>
              <h2 className="text-3xl font-bold font-heading text-brand-navy-950 leading-tight">
                Do planeamento técnico à execução segura no terreno
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                A <strong>Jotta Solution Lda</strong> dedica-se à conceção de projetos arquitetónicos, execução de obras de construção civil, acabamentos e instalação de infraestruturas técnicas — incluindo engenharia elétrica, canalização, refrigeração, controlo de acessos, automação de portões, Starlink e sistemas de segurança eletrónica.
              </p>
              <p className="text-base text-slate-700 leading-relaxed">
                Com sede em <strong>{COMPANY_INFO.address}</strong> e atuação em todo <strong>Moçambique</strong>, estruturamos o nosso trabalho para que clientes particulares, escolas, ginásios, estabelecimentos comerciais e empresas encontrem rigor na execução, atenção aos detalhes e comunicação clara em todas as etapas.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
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
                  <span>Equipa identificada e comprometida</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-cyan-600 shrink-0 mt-1" />
                  <span>Soluções ajustadas às necessidades reais</span>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-5">
              <Reveal variant="curtain" delay={120}>
                <div className="border border-brand-cream-border bg-brand-cream-light p-3">
                  <img
                    src="/images/obra-fase-2-betonagem.jpg"
                    alt="Equipa técnica da Jotta Solution em execução de obra"
                    className="w-full h-[380px] object-cover"
                  />
                  <p className="pt-3 px-2 text-xs text-slate-600">
                    Equipa Jotta Solution uniformizada durante trabalhos de betonagem em obra.
                  </p>
                </div>
              </Reveal>
            </div>

          </div>
        </div>
      </section>

      {/* Missão, Visão e Valores */}
      <section className="py-20 bg-brand-cream-deep/60 border-b border-brand-cream-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-cyan-700 mb-2">
              Princípios Institucionais
            </p>
            <h2 className="text-3xl font-bold font-heading text-brand-navy-950">
              Missão, Visão e Valores
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Reveal delay={0} className="bg-brand-cream-light border border-brand-cream-border p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan-700 block mb-3">
                Missão
              </span>
              <h3 className="font-heading font-bold text-xl text-brand-navy-950 mb-3">
                Construir com seriedade e competência
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Prestar serviços de arquitetura, construção civil e soluções técnicas com organização, cuidado nos acabamentos e respeito pelas expectativas e pelo investimento de cada cliente.
              </p>
            </Reveal>

            <Reveal delay={80} className="bg-brand-cream-light border border-brand-cream-border p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan-700 block mb-3">
                Visão
              </span>
              <h3 className="font-heading font-bold text-xl text-brand-navy-950 mb-3">
                Referência em confiança e execução
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Consolidar a Jotta Solution Lda em todo Moçambique como um parceiro técnico reconhecido pela clareza dos projetos, solidez das obras e fiabilidade das instalações entregues.
              </p>
            </Reveal>

            <Reveal delay={160} className="bg-brand-cream-light border border-brand-cream-border p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan-700 block mb-3">
                Valores
              </span>
              <h3 className="font-heading font-bold text-xl text-brand-navy-950 mb-3">
                O que orienta cada trabalho
              </h3>
              <ul className="text-sm text-slate-700 space-y-2.5 leading-relaxed">
                <li><strong>Qualidade:</strong> atenção ao detalhe em materiais e execução.</li>
                <li><strong>Confiança:</strong> transparência no contacto e nos prazos.</li>
                <li><strong>Organização:</strong> método claro em cada etapa da obra.</li>
                <li><strong>Responsabilidade:</strong> compromisso real com a segurança.</li>
              </ul>
            </Reveal>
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
              to="/projetos"
              className="inline-flex items-center gap-2 border border-slate-500 hover:border-white text-white font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors"
            >
              <span>Ver projetos realizados</span>
            </Link>
          </div>
        </Reveal>
      </section>

    </div>
  );
}
