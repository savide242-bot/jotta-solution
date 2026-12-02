import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ light = false }) {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2.5 sm:gap-3 group focus:outline-none focus:ring-2 focus:ring-brand-cyan-600 rounded-sm py-0.5 min-w-0"
    >
      <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-brand-navy-950 border border-amber-500/60 overflow-hidden shrink-0 shadow-sm">
        <img
          src="/images/logo-official.png"
          alt="Logótipo Oficial Jotta Solution Lda"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex flex-col text-left min-w-0">
        <span
          className={`text-[13px] sm:text-lg font-bold tracking-tight font-heading leading-none whitespace-nowrap ${
            light ? 'text-white' : 'text-brand-navy-950'
          }`}
        >
          JOTTA <span className="text-brand-cyan-500">SOLUTION</span>{' '}
          <span className={`text-[10px] sm:text-xs font-semibold ${light ? 'text-slate-300' : 'text-slate-600'}`}>
            LDA
          </span>
        </span>
        <span
          className={`text-[8.5px] sm:text-[10px] tracking-[0.06em] sm:tracking-[0.14em] uppercase font-medium mt-1 whitespace-nowrap ${
            light ? 'text-slate-300' : 'text-slate-500'
          }`}
        >
          Arquitetura • Construção • Soluções
        </span>
      </div>
    </Link>
  );
}
