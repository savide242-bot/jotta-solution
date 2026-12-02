import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/companyData';
import { useProjects } from '../context/ProjectContext';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';

export default function Projects() {
  const { projects } = useProjects();
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const filteredProjects =
    selectedCategory === 'Todos'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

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
              Portfólio de Trabalhos • Moçambique
            </p>
            <h1 className="hero-animate-2 text-3xl sm:text-5xl font-bold font-heading text-white leading-tight">
              Projetos Realizados
            </h1>
            <p className="hero-animate-3 mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              Registo fotográfico de obras e instalações técnicas executadas pela Jotta Solution Lda em Moçambique. Selecione qualquer trabalho para acompanhar todas as etapas e fotografias do processo.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-16 sm:py-20 bg-brand-cream border-b border-brand-cream-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-2 pb-6 mb-10 border-b border-brand-cream-border">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-sm transition-colors ${
                  selectedCategory === cat
                    ? 'bg-brand-navy-950 text-white'
                    : 'bg-brand-cream-light border border-brand-cream-border text-slate-700 hover:bg-brand-cream-deep'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.id} variant="scale" delay={idx * 70}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="py-16 text-center bg-brand-cream-light border border-brand-cream-border text-sm text-slate-600">
              Novos projetos reais serão publicados nesta categoria à medida que forem disponibilizados.
            </div>
          )}

        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-cream-deep/60">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-brand-navy-950">
            Quer executar o seu projeto com este nível de acompanhamento?
          </h2>
          <p className="text-slate-700 text-base max-w-xl mx-auto">
            Entre em contacto para avaliarmos o seu espaço ou obra em qualquer província de Moçambique.
          </p>
          <div className="pt-2">
            <Link
              to="/contactos"
              className="btn-sweep inline-flex items-center gap-2 bg-brand-navy-950 hover:bg-brand-navy-800 text-white font-semibold text-sm px-8 py-4 rounded-sm transition-colors"
            >
              <span>Solicitar orçamento</span>
              <ArrowRight className="w-4 h-4 text-brand-cyan-400" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
