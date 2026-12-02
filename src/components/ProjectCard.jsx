import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import BlueprintSpotlight from './BlueprintSpotlight';

export default function ProjectCard({ project }) {
  return (
    <article className="group bg-brand-cream-light border border-brand-cream-border transition-all duration-500 hover:shadow-xl hover:-translate-y-1 flex flex-col">
      <BlueprintSpotlight className="flex-1 flex flex-col justify-between">
        <div>
          {/* Real Project Cover Image or Architectural Frame */}
          <Link
            to={`/projetos/${project.id}`}
            className="block relative aspect-[16/10] overflow-hidden bg-brand-navy-950"
          >
            {project.coverImage ? (
              <img
                src={project.coverImage}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full p-6 flex flex-col justify-between text-white relative">
                <div
                  className="absolute inset-0 opacity-10 pointer-events-none"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #22D3EE 1px, transparent 1px), linear-gradient(to bottom, #22D3EE 1px, transparent 1px)',
                    backgroundSize: '24px 24px'
                  }}
                />
                <span className="relative z-10 text-[11px] font-bold uppercase tracking-widest text-brand-cyan-400">
                  {project.category}
                </span>
                <p className="relative z-10 font-heading font-bold text-lg leading-snug">
                  {project.title}
                </p>
              </div>
            )}
            <div className="absolute inset-0 bg-brand-navy-950/15 group-hover:bg-transparent transition-colors duration-500" />
          </Link>

          <div className="p-6 space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold uppercase tracking-wider text-brand-cyan-700">
                {project.category}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-500">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {project.location}
              </span>
            </div>

            <h3 className="font-heading font-bold text-xl text-brand-navy-950 leading-snug group-hover:text-brand-cyan-700 transition-colors">
              <Link to={`/projetos/${project.id}`}>
                {project.title}
              </Link>
            </h3>

            <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
              {project.description}
            </p>
          </div>
        </div>

        <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between">
          <Link
            to={`/projetos/${project.id}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy-950 hover:text-brand-cyan-700 transition-colors"
          >
            <span>Ver projeto completo</span>
            <ArrowRight className="w-4 h-4 text-brand-cyan-600 group-hover:translate-x-1.5 transition-transform duration-300" />
          </Link>
        </div>
      </BlueprintSpotlight>
    </article>
  );
}
