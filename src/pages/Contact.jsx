import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Phone, MessageSquare, MapPin, Clock, Mail, CheckCircle2, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, SERVICE_BRANCHES, SPECIALIZED_SERVICES, OTHER_SERVICES } from '../data/companyData';
import Reveal from '../components/Reveal';
import { trackQuoteSubmit, trackWhatsAppClick, trackPhoneClick } from '../utils/analytics';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('servico') || '';

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: initialService,
    spaceType: 'Residencial',
    location: '',
    description: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Indique o seu nome.';
    if (!formData.phone.trim()) {
      errs.phone = 'Indique o seu número de telefone.';
    } else if (formData.phone.replace(/\D/g, '').length < 8) {
      errs.phone = 'Indique um número de telefone válido.';
    }
    if (!formData.service) errs.service = 'Escolha o serviço pretendido.';
    if (!formData.location.trim()) errs.location = 'Indique o bairro e a província da obra.';
    if (!formData.description.trim() || formData.description.trim().length < 5) {
      errs.description = 'Descreva brevemente o que precisa.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const buildWhatsAppUrl = () => {
    const text = encodeURIComponent(
      `Olá *Jotta Solution Lda*! Gostaria de solicitar um orçamento.\n\n` +
        `*Nome:* ${formData.name.trim()}\n` +
        `*Telefone:* ${formData.phone.trim()}\n` +
        `*Serviço:* ${formData.service}\n` +
        `*Tipo de Espaço:* ${formData.spaceType}\n` +
        `*Local da Obra (Bairro e Província):* ${formData.location.trim()}\n\n` +
        `*O que preciso:*\n${formData.description.trim()}`
    );
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    trackQuoteSubmit(formData);
    setSubmitted(true);
    window.open(buildWhatsAppUrl(), '_blank');
  };

  const handleDirectWhatsApp = () => {
    trackWhatsAppClick('contact_page_direct');
    const msg = encodeURIComponent(
      'Olá Jotta Solution! Gostaria de solicitar um orçamento para um projeto em Moçambique.'
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${msg}`, '_blank');
  };

  return (
    <div className="bg-brand-cream text-slate-800 overflow-x-clip">
      
      {/* Header */}
      <section className="relative bg-brand-navy-950 text-white py-16 sm:py-20 border-b border-slate-800 overflow-hidden">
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
              Contactos e Orçamentos • {COMPANY_INFO.location}
            </p>
            <h1 className="hero-animate-2 text-3xl sm:text-5xl font-bold font-heading text-white leading-tight">
              Fale com a Jotta Solution
            </h1>
            <p className="hero-animate-3 mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Atendemos projetos residenciais, comerciais, escolares e industriais em todo Moçambique. Preencha o pedido de orçamento abaixo ou contacte-nos diretamente.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-24 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            
            {/* Left Column: Minimalist Editorial Quote Form (matching user reference) */}
            <Reveal direction="up" className="lg:col-span-7">
              <div className="bg-brand-cream-light border border-brand-cream-border p-7 sm:p-12 shadow-sm">
                <div className="mb-10">
                  <h2 className="text-2xl sm:text-4xl font-extrabold font-heading uppercase tracking-tight text-brand-navy-950">
                    Solicitar Orçamento
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 mt-2">
                    Preencha os dados. Ao enviar, a mensagem abre pronta no WhatsApp da Jotta Solution.
                  </p>
                </div>

                {submitted ? (
                  <div className="bg-brand-cream border border-emerald-300 p-8 text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold font-heading text-brand-navy-950">
                      Mensagem pronta no WhatsApp!
                    </h3>
                    <p className="text-sm text-slate-700 max-w-md mx-auto leading-relaxed">
                      Abrimos o WhatsApp com o pedido formulado para <strong>{formData.service}</strong> em <strong>{formData.location}</strong>. Basta confirmar e clicar em enviar no WhatsApp.
                    </p>
                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-6 py-3 rounded-sm"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Abrir novamente no WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="text-sm font-semibold text-slate-700 hover:text-brand-navy-950 px-4 py-3"
                      >
                        Editar ou novo pedido
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                    {/* Row 1: Nome & Telefone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500 mb-2">
                          Nome *
                        </label>
                        <input
                          type="text"
                          placeholder="O seu nome completo"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={`w-full pb-2.5 pt-1 border-b bg-transparent text-sm sm:text-base text-brand-navy-950 placeholder:text-slate-400 focus:outline-none transition-colors ${
                            errors.name
                              ? 'border-red-500'
                              : 'border-slate-300 focus:border-brand-navy-950'
                          }`}
                        />
                        {errors.name && <p className="text-xs text-red-600 mt-1.5">{errors.name}</p>}
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500 mb-2">
                          Telefone *
                        </label>
                        <input
                          type="tel"
                          placeholder="84 000 0000"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className={`w-full pb-2.5 pt-1 border-b bg-transparent text-sm sm:text-base text-brand-navy-950 placeholder:text-slate-400 focus:outline-none transition-colors ${
                            errors.phone
                              ? 'border-red-500'
                              : 'border-slate-300 focus:border-brand-navy-950'
                          }`}
                        />
                        {errors.phone && <p className="text-xs text-red-600 mt-1.5">{errors.phone}</p>}
                      </div>
                    </div>

                    {/* Row 2: Serviço & Tipo de Espaço */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500 mb-2">
                          Serviço *
                        </label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className={`w-full pb-2.5 pt-1 border-b bg-transparent text-sm sm:text-base text-brand-navy-950 focus:outline-none transition-colors cursor-pointer ${
                            errors.service
                              ? 'border-red-500'
                              : 'border-slate-300 focus:border-brand-navy-950'
                          }`}
                        >
                          <option value="">Escolha um serviço</option>
                          <optgroup label="Ramos Principais">
                            {SERVICE_BRANCHES.map((b) => (
                              <option key={b.id} value={b.name}>
                                {b.name}
                              </option>
                            ))}
                          </optgroup>
                          <optgroup label="Serviços Específicos">
                            {SPECIALIZED_SERVICES.map((s) => (
                              <option key={s.id} value={s.name}>
                                {s.name}
                              </option>
                            ))}
                            {OTHER_SERVICES.map((s) => (
                              <option key={s.id} value={s.name}>
                                {s.name}
                              </option>
                            ))}
                          </optgroup>
                        </select>
                        {errors.service && <p className="text-xs text-red-600 mt-1.5">{errors.service}</p>}
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500 mb-2">
                          Tipo de Espaço
                        </label>
                        <select
                          value={formData.spaceType}
                          onChange={(e) => setFormData({ ...formData, spaceType: e.target.value })}
                          className="w-full pb-2.5 pt-1 border-b border-slate-300 focus:border-brand-navy-950 bg-transparent text-sm sm:text-base text-brand-navy-950 focus:outline-none transition-colors cursor-pointer"
                        >
                          <option value="Residencial">Residencial</option>
                          <option value="Comercial">Comercial</option>
                          <option value="Empresarial">Empresarial</option>
                          <option value="Industrial">Industrial</option>
                        </select>
                      </div>
                    </div>

                    {/* Row 3: Local da Obra (Bairro e Província - digitado livremente pelo cliente) */}
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500 mb-2">
                        Local da Obra (Bairro e Província) *
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Tsalala, Matola — ou Bairro e Província"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className={`w-full pb-2.5 pt-1 border-b bg-transparent text-sm sm:text-base text-brand-navy-950 placeholder:text-slate-400 focus:outline-none transition-colors ${
                          errors.location
                            ? 'border-red-500'
                            : 'border-slate-300 focus:border-brand-navy-950'
                        }`}
                      />
                      {errors.location && <p className="text-xs text-red-600 mt-1.5">{errors.location}</p>}
                    </div>

                    {/* Row 4: Descreva o que precisa */}
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500 mb-2">
                        Descreva o que precisa *
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Conte-nos brevemente o que pretende construir, instalar ou reparar..."
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className={`w-full pb-2.5 pt-1 border-b bg-transparent text-sm sm:text-base text-brand-navy-950 placeholder:text-slate-400 focus:outline-none transition-colors resize-y ${
                          errors.description
                            ? 'border-red-500'
                            : 'border-slate-300 focus:border-brand-navy-950'
                        }`}
                      />
                      {errors.description && (
                        <p className="text-xs text-red-600 mt-1.5">{errors.description}</p>
                      )}
                    </div>

                    {/* Footer Row: Note & Submit Button */}
                    <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                      <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                        Os seus dados são usados apenas para preparar a sua proposta via WhatsApp.
                      </p>

                      <button
                        type="submit"
                        className="btn-sweep group inline-flex items-center justify-center gap-2.5 bg-brand-navy-950 hover:bg-brand-navy-800 text-white font-bold text-xs uppercase tracking-[0.15em] px-7 py-4 rounded-sm transition-colors shrink-0"
                      >
                        <span>Enviar Pedido de Orçamento</span>
                        <ArrowRight className="w-4 h-4 text-brand-cyan-400 transition-transform duration-300 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>

            {/* Right Column: Direct Contact Info */}
            <Reveal direction="right" delay={120} className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-cyan-700 mb-2">
                  Canais Diretos
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold font-heading text-brand-navy-950">
                  Atendimento 24 Horas
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                  Se preferir iniciar uma conversa direta enviando fotografias do local ou plantas existentes, fale connosco imediatamente no WhatsApp.
                </p>
              </div>

              <div className="border border-emerald-300 bg-emerald-50/80 p-6 space-y-4">
                <h3 className="font-heading font-bold text-lg text-emerald-950">
                  WhatsApp Comercial
                </h3>
                <p className="text-sm text-emerald-900 leading-relaxed">
                  Canal direto com a nossa equipa técnica para orçamentos e agendamento de visitas em todo Moçambique.
                </p>
                <button
                  onClick={handleDirectWhatsApp}
                  className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm py-3.5 rounded-sm transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Iniciar conversa no WhatsApp</span>
                </button>
              </div>

              <div className="space-y-4 border-t border-brand-cream-border pt-6">
                <div className="flex items-start gap-3.5 transition-transform duration-200 hover:translate-x-1">
                  <Phone className="w-5 h-5 text-brand-cyan-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Telefone e WhatsApp
                    </p>
                    <a
                      href={`tel:${COMPANY_INFO.phone}`}
                      onClick={() => trackPhoneClick('contact_page')}
                      className="text-base font-bold text-brand-navy-950 hover:text-brand-cyan-700"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 transition-transform duration-200 hover:translate-x-1">
                  <Mail className="w-5 h-5 text-brand-cyan-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Email Oficial
                    </p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-sm font-semibold text-brand-navy-950 hover:text-brand-cyan-700"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 transition-transform duration-200 hover:translate-x-1">
                  <MapPin className="w-5 h-5 text-brand-cyan-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Endereço
                    </p>
                    <p className="text-sm font-semibold text-brand-navy-950">
                      {COMPANY_INFO.address}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Prestamos serviços em todo {COMPANY_INFO.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 transition-transform duration-200 hover:translate-x-1">
                  <Clock className="w-5 h-5 text-brand-cyan-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Disponibilidade
                    </p>
                    <p className="text-sm font-semibold text-brand-navy-950">
                      {COMPANY_INFO.workingHours}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

    </div>
  );
}
