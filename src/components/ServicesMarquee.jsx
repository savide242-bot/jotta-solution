import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICE_BRANCHES } from '../data/companyData';

export default function ServicesMarquee() {
  // Repeat twice per track for dense seamless loop
  const trackBranches = [...SERVICE_BRANCHES, ...SERVICE_BRANCHES];

  const renderTrackItems = (keyPrefix) =>
    trackBranches.map((branch, idx) => (
      <React.Fragment key={`${keyPrefix}-${branch.id}-${idx}`}>
        <Link
          to={`/servicos/${branch.id}`}
          className="text-xs sm:text-sm font-heading font-bold uppercase tracking-[0.2em] text-white hover:text-brand-cyan-400 transition-colors duration-300 whitespace-nowrap px-5 sm:px-8"
        >
          {branch.name}
        </Link>
        <span
          aria-hidden="true"
          className="text-brand-cyan-400 text-xs select-none shrink-0"
        >
          ◆
        </span>
      </React.Fragment>
    ));

  return (
    <div
      className="marquee-container relative w-full bg-[#060E1A] border-y border-slate-800/90 overflow-hidden py-4 select-none"
      aria-label="Ramos principais de atuação da Jotta Solution Lda"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-14 sm:w-28 bg-gradient-to-r from-[#060E1A] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-14 sm:w-28 bg-gradient-to-l from-[#060E1A] to-transparent z-10" />

      <div className="marquee-track items-center">
        <div className="flex items-center">{renderTrackItems('a')}</div>
        <div className="flex items-center" aria-hidden="true">
          {renderTrackItems('b')}
        </div>
      </div>
    </div>
  );
}
