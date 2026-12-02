import React from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { trackWhatsAppClick } from '../utils/analytics';

export default function WhatsAppButton() {
  const handleClick = () => {
    trackWhatsAppClick('floating_button');
    const msg = encodeURIComponent(
      'Olá Jotta Solution! Gostaria de solicitar um orçamento para um serviço em Moçambique.'
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${msg}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-emerald-500/40 animate-soft-pulse"
      />
      <button
        onClick={handleClick}
        className="relative inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-4 py-3 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-400"
        aria-label="Contactar por WhatsApp"
        title="Conversar no WhatsApp com a Jotta Solution (24h)"
      >
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
            fill="currentColor"
          />
        </svg>
        <span className="hidden sm:inline">WhatsApp</span>
      </button>
    </div>
  );
}
