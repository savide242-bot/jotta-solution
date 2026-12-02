import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Mail, MessageSquare } from 'lucide-react';
import Logo from './Logo';
import { COMPANY_INFO, SERVICE_BRANCHES } from '../data/companyData';
import { trackWhatsAppClick, trackPhoneClick } from '../utils/analytics';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleWhatsApp = () => {
    trackWhatsAppClick('footer');
    const msg = encodeURIComponent(
      'Olá Jotta Solution! Gostaria de solicitar mais informações sobre os vossos serviços em Moçambique.'
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${msg}`, '_blank');
  };

  return (
    <footer className="bg-brand-navy-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <Logo light={true} />
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {COMPANY_INFO.slogan} Atuamos em arquitetura, construção civil, engenharia elétrica, segurança eletrónica, canalização e refrigeração.
            </p>
            <div className="pt-2 space-y-2.5 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-cyan-400 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-cyan-400 shrink-0" />
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  onClick={() => trackPhoneClick('footer')}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-cyan-400 shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-white font-heading font-semibold text-sm uppercase tracking-wider">
              Website
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/" className="inline-block hover:text-brand-cyan-400 hover:translate-x-1 transition-all duration-200">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="inline-block hover:text-brand-cyan-400 hover:translate-x-1 transition-all duration-200">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link to="/servicos" className="inline-block hover:text-brand-cyan-400 hover:translate-x-1 transition-all duration-200">
                  Serviços
                </Link>
              </li>
              <li>
                <Link to="/projetos" className="inline-block hover:text-brand-cyan-400 hover:translate-x-1 transition-all duration-200">
                  Projetos Realizados
                </Link>
              </li>
              <li>
                <Link to="/contactos" className="inline-block hover:text-brand-cyan-400 hover:translate-x-1 transition-all duration-200">
                  Contactos
                </Link>
              </li>
            </ul>
          </div>

          {/* 5 Main Branches */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-heading font-semibold text-sm uppercase tracking-wider">
              Ramos de Atuação
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {SERVICE_BRANCHES.map((branch) => (
                <li key={branch.id}>
                  <Link
                    to={`/servicos/${branch.id}`}
                    className="inline-block hover:text-brand-cyan-400 hover:translate-x-1 transition-all duration-200"
                  >
                    {branch.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Action */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-white font-heading font-semibold text-sm uppercase tracking-wider">
              Atendimento
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              {COMPANY_INFO.workingHours}
            </p>
            <div className="pt-2">
              <button
                onClick={handleWhatsApp}
                className="w-full inline-flex items-center justify-center gap-2 bg-brand-cyan-600 hover:bg-brand-cyan-500 text-white font-semibold text-xs py-2.5 px-3 rounded-sm transition-colors"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>WhatsApp Direto</span>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Legal Line */}
      <div className="border-t border-slate-800/80 py-6 px-4 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p>© {currentYear} {COMPANY_INFO.name}. Todos os direitos reservados.</p>
          <p>Arquitetura, Construção Civil e Soluções Técnicas • Atuação em todo Moçambique</p>
        </div>
      </div>
    </footer>
  );
}
