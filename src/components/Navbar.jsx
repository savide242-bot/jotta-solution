import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, MessageSquare, Menu, X, MapPin } from 'lucide-react';
import Logo from './Logo';
import { COMPANY_INFO } from '../data/companyData';
import { trackWhatsAppClick, trackPhoneClick } from '../utils/analytics';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Início', path: '/' },
    { name: 'Sobre Nós', path: '/sobre' },
    { name: 'Serviços', path: '/servicos' },
    { name: 'Projetos Realizados', path: '/projetos' },
    { name: 'Contactos', path: '/contactos' },
  ];

  const handleWhatsAppClick = () => {
    trackWhatsAppClick('navbar_top');
    const msg = encodeURIComponent(
      'Olá Jotta Solution! Gostaria de falar sobre um projeto em Moçambique.'
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${msg}`, '_blank');
  };

  return (
    <header className="relative z-40 w-full bg-brand-cream-light">
      {/* Top Institutional Bar */}
      <div className="bg-brand-navy-950 text-slate-300 text-[11px] sm:text-xs py-1.5 sm:py-2 px-3 sm:px-6 lg:px-8 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-slate-400 shrink-0">
            <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-brand-cyan-400 shrink-0" />
            <span>{COMPANY_INFO.location}</span>
          </div>

          <div className="flex items-center gap-3 sm:gap-5 ml-auto">
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              onClick={() => trackPhoneClick('navbar_top')}
              className="inline-flex items-center gap-1 text-slate-200 hover:text-white transition-colors font-medium whitespace-nowrap"
            >
              <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-brand-cyan-400 shrink-0" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>

            <button
              onClick={handleWhatsAppClick}
              className="inline-flex items-center gap-1 text-brand-cyan-400 hover:text-brand-cyan-300 transition-colors font-medium shrink-0"
            >
              <MessageSquare className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>WhatsApp</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation — Slim & Compact */}
      <nav className="w-full bg-brand-cream-light border-b border-brand-cream-border py-2.5 sm:py-3.5">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
          <Logo />

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive =
                link.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.path);

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-brand-cyan-600 after:origin-left after:transition-transform after:duration-300 ${
                    isActive
                      ? 'text-brand-navy-950 font-semibold after:scale-x-100'
                      : 'text-slate-600 hover:text-brand-navy-950 after:scale-x-0 hover:after:scale-x-100'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Primary Header CTA */}
          <div className="hidden lg:flex items-center">
            <Link
              to="/contactos"
              className="btn-sweep bg-brand-navy-950 hover:bg-brand-navy-800 text-white text-sm font-semibold px-5 py-2.5 rounded-sm transition-all duration-300 border border-brand-navy-900 hover:shadow-md"
            >
              Solicitar orçamento
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-1.5 lg:hidden shrink-0">
            <Link
              to="/contactos"
              className="bg-brand-navy-950 text-white text-[11px] font-semibold px-2.5 py-1.5 rounded-sm whitespace-nowrap"
            >
              Orçamento
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 text-slate-700 hover:text-brand-navy-950 transition-colors"
              aria-label="Menu de navegação"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="animate-dropdown lg:hidden bg-brand-cream-light border-t border-brand-cream-border px-4 py-4 space-y-1">
            {navLinks.map((link) => {
              const isActive =
                link.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block px-3 py-2.5 text-sm font-medium rounded-sm ${
                    isActive
                      ? 'bg-brand-cream-deep text-brand-navy-950 font-semibold border-l-2 border-brand-cyan-600'
                      : 'text-slate-700 hover:bg-brand-cream'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            <div className="pt-4 mt-3 border-t border-brand-cream-border flex flex-col gap-2.5">
              <Link
                to="/contactos"
                className="w-full text-center bg-brand-navy-950 text-white font-semibold text-sm py-3 rounded-sm"
              >
                Solicitar orçamento
              </Link>
              <button
                onClick={handleWhatsAppClick}
                className="w-full flex items-center justify-center gap-2 border border-slate-300 text-slate-800 font-semibold text-sm py-2.5 rounded-sm"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>Falar pelo WhatsApp</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
