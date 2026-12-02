import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Phone, MessageSquare, MapPin, Clock, Mail, CheckCircle2, Send } from 'lucide-react';
import { COMPANY_INFO, SERVICE_BRANCHES, SPECIALIZED_SERVICES, OTHER_SERVICES } from '../data/companyData';
import { trackQuoteSubmit, trackWhatsAppClick, trackPhoneClick } from '../utils/analytics';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('servico') || '';

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: initialService,
    location: 'Maputo Província / Matola',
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
    if (!formData.name.trim()) errs.name = 'Por favor indique o seu nome completo.';
    if (!formData.phone.trim()) {
      errs.phone = 'Por favor indique o seu número de telefone.';
    } else if (formData.phone.replace(/\D/g, '').length < 8) {
      errs.phone = 'Indique um número de telefone válido.';
    }
    if (!formData.service) errs.service = 'Selecione o serviço pretendido.';
    if (!formData.description.trim() || formData.description.trim().length < 10) {
      errs.description = 'Descreva brevemente o que necessita (mínimo 10 caracteres).';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const buildWhatsAppUrl = () => {
    const text = encodeURIComponent(
      `Pedido de Orçamento — Jotta Solution Lda\n\n` +
        `Nome: ${formData.name}\n` +
        `Telefone: ${formData.phone}\n` +
        `Serviço: ${formData.service}\n` +
        `Localização: ${formData.location}\n` +
        `Descrição: ${formData.description}`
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
    <div className="bg-brand-cream text-slate-800">
      
      {/* Header */}
      <section className="bg-brand-navy-950 text-white py-16 sm:py-24 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="hero-animate-1 text-xs font-bold uppercase tracking-[0.2em] text-brand-cyan-400 mb-3">
              Contactos e Orçamentos • {COMPANY_INFO.location}
            </p>
            <h1 className="hero-animate-2 text-3xl sm:text-5xl font-bold font-heading text-white leading-tight">
              Fale com a Jotta Solution
            </h1>
            <p className="hero-animate-3 mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              Atendemos projetos residenciais, comerciais, escolares e industriais em todo Moçambique. Utilize o formulário abaixo ou contacte-nos diretamente pelo telefone ou WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-16 sm:py-20 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Direct Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-cyan-700 mb-2">
                  Canais Diretos
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold font-heading text-brand-navy-950">
                  Atendimento Rápido
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                  Se preferir agilizar o atendimento enviando fotografias do espaço, plantas ou localização, fale connosco diretamente no WhatsApp.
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

              <div className="space-y-4 border-t border-slate-200 pt-6">
                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-brand-cyan-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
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

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-brand-cyan-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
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

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-brand-cyan-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Endereço
                    </p>
                    <p className="text-sm font-semibold text-brand-navy-950">
                      {COMPANY_INFO.address}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Atuação em {COMPANY_INFO.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-brand-cyan-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Disponibilidade
                    </p>
                    <p className="text-sm font-semibold text-brand-navy-950">
                      {COMPANY_INFO.workingHours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quote Form */}
            <div className="lg:col-span-7">
              <div className="bg-brand-cream-light border border-brand-cream-border p-6 sm:p-10">
                <div className="mb-8">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-cyan-700 mb-1">
                    Pedido de Orçamento
                  </p>
                  <h2 className="text-2xl font-bold font-heading text-brand-navy-950">
                    Descreva o seu projeto
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Ao submeter, o seu pedido estruturado é encaminhado diretamente para o WhatsApp oficial da Jotta Solution ({COMPANY_INFO.phone}).
                  </p>
                </div>

                {submitted ? (
                  <div className="bg-white border border-emerald-200 p-8 text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold font-heading text-brand-navy-950">
                      Pedido preparado para envio
                    </h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                      Os dados do seu pedido para <strong>{formData.service}</strong> em <strong>{formData.location}</strong> foram formatados e abertos no WhatsApp da Jotta Solution. Caso a janela não tenha aberto automaticamente, utilize o botão abaixo.
                    </p>
                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-6 py-3 rounded-sm"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Abrir no WhatsApp</span>
                      </a>
                      <button
                        onClick={() => setSubmitted(false)}
                        className="text-sm font-semibold text-slate-600 hover:text-brand-navy-950 px-4 py-3"
                      >
                        Editar ou novo pedido
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Nome completo *
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Manuel Langa"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full px-4 py-3 border bg-white text-sm rounded-sm focus:outline-none focus:ring-1 ${
                          errors.name
                            ? 'border-red-500 focus:ring-red-500'
                            : 'border-slate-300 focus:border-brand-cyan-600 focus:ring-brand-cyan-600'
                        }`}
                      />
                      {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Número de telefone *
                        </label>
                        <input
                          type="tel"
                          placeholder="Ex: 84 886 6254"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className={`w-full px-4 py-3 border bg-white text-sm rounded-sm focus:outline-none focus:ring-1 ${
                            errors.phone
                              ? 'border-red-500 focus:ring-red-500'
                              : 'border-slate-300 focus:border-brand-cyan-600 focus:ring-brand-cyan-600'
                          }`}
                        />
                        {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Localização do projeto *
                        </label>
                        <select
                          value={formData.location}
                          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                          className="w-full px-4 py-3 border border-slate-300 bg-white text-sm rounded-sm focus:outline-none focus:border-brand-cyan-600 focus:ring-1 focus:ring-brand-cyan-600"
                        >
                          <option value="Maputo Província / Matola">Maputo Província / Matola</option>
                          <option value="Maputo Cidade">Maputo Cidade</option>
                          <option value="Gaza">Gaza</option>
                          <option value="Inhambane">Inhambane</option>
                          <option value="Sofala / Beira">Sofala / Beira</option>
                          <option value="Manica">Manica</option>
                          <option value="Tete">Tete</option>
                          <option value="Zambézia">Zambézia</option>
                          <option value="Nampula">Nampula</option>
                          <option value="Cabo Delgado">Cabo Delgado</option>
                          <option value="Niassa">Niassa</option>
                          <option value="Moçambique (Outra localidade)">Outra localidade em Moçambique</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Serviço pretendido *
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className={`w-full px-4 py-3 border bg-white text-sm rounded-sm focus:outline-none focus:ring-1 ${
                          errors.service
                            ? 'border-red-500 focus:ring-red-500'
                            : 'border-slate-300 focus:border-brand-cyan-600 focus:ring-brand-cyan-600'
                        }`}
                      >
                        <option value="">Selecione um ramo ou serviço...</option>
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
                      {errors.service && <p className="text-xs text-red-600 mt-1">{errors.service}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Descrição das necessidades *
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Indique o que pretende construir, reparar ou instalar, dimensões aproximadas e quando deseja iniciar..."
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className={`w-full px-4 py-3 border bg-white text-sm rounded-sm focus:outline-none focus:ring-1 ${
                          errors.description
                            ? 'border-red-500 focus:ring-red-500'
                            : 'border-slate-300 focus:border-brand-cyan-600 focus:ring-brand-cyan-600'
                        }`}
                      />
                      {errors.description && (
                        <p className="text-xs text-red-600 mt-1">{errors.description}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 bg-brand-navy-950 hover:bg-brand-navy-800 text-white font-bold text-sm py-4 rounded-sm transition-colors"
                    >
                      <Send className="w-4 h-4 text-brand-cyan-400" />
                      <span>Enviar pedido de orçamento</span>
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
