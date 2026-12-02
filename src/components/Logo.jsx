import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ light = false }) {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-brand-cyan-600 rounded-sm py-0.5"
    >
      <div className="w-11 h-11 rounded-full bg-brand-navy-950 border border-amber-500/60 overflow-hidden shrink-0 shadow-sm">
        <img
          src="/images/logo-official.png"
          alt="Logótipo Oficial Jotta Solution Lda"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex flex-col text-left">
        <span
          className={`text-lg font-bold tracking-tight font-heading leading-none ${
            light ? 'text-white' : 'text-brand-navy-950'
          }`}
        >
          JOTTA <span className="text-brand-cyan-500">SOLUTION</span>{' '}
          <span className={`text-xs font-semibold ${light ? 'text-slate-400' : 'text-slate-500'}`}>
            LDA
          </span>
        </span>
        <span
          className={`text-[10px] tracking-[0.14em] uppercase font-medium mt-1 ${
            light ? 'text-slate-300' : 'text-slate-500'
          }`}
        >
          Arquitetura • Construção • Soluções Técnicas
        </span>
      </div>
    </Link>
  );
}
