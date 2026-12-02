import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Send, AlertCircle, FileText, Phone, MessageSquare, MapPin } from 'lucide-react';
import { useProjects } from '../context/ProjectContext';
import { SPECIALIZED_SERVICES, OTHER_SERVICES, COMPANY_INFO } from '../data/companyData';
import { trackQuoteSubmit, trackWhatsAppClick } from '../utils/analytics';

export default function QuoteModal() {
  const { quoteModalOpen, quotePrefillService, closeQuoteModal, addLead } = useProjects();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    location: 'Matola',
    description: '',
    attachmentName: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (quotePrefillService) {
      setFormData(prev => ({ ...prev, service: quotePrefillService }));
    }
  }, [quotePrefillService]);

  if (!quoteModalOpen) return null;

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Por favor indique o seu nome completo.';
    if (!formData.phone.trim()) {
      errs.phone = 'Por favor indique o seu número de telefone.';
    } else if (formData.phone.replace(/\D/g, '').length < 8) {
      errs.phone = 'Número de telefone inválido.';
    }
    if (!formData.service) errs.service = 'Por favor selecione o serviço pretendido.';
    if (!formData.description.trim() || formData.description.trim().length < 10) {
      errs.description = 'Descreva brevemente o seu projeto (mínimo 10 caracteres).';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    // Simulate brief processing
    setTimeout(() => {
      addLead(formData);
      trackQuoteSubmit(formData);
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, attachmentName: file.name }));
    }
  };

  const handleSendToWhatsApp = () => {
    trackWhatsAppClick('quote_modal_redirect', formData.service);
    const text = encodeURIComponent(
      `*Pedido de Orçamento - Jotta Solution*\n\n` +
      `*Nome:* ${formData.name}\n` +
      `*Telefone:* ${formData.phone}\n` +
      `*Serviço:* ${formData.service}\n` +
      `*Localização:* ${formData.location}\n` +
      `*Detalhes:* ${formData.description}`
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`, '_blank');
    closeQuoteModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-navy-950/80 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-brand-navy-900 text-white px-6 py-5 flex items-center justify-between border-b border-brand-navy-800 shrink-0">
          <div>
            <span className="text-xs uppercase tracking-wider text-brand-cyan-400 font-semibold">
              Atendimento Matola & Maputo
            </span>
            <h3 className="text-xl font-heading font-bold text-white mt-0.5">
              Solicitar Orçamento Gratuito
            </h3>
          </div>
          <button
            onClick={closeQuoteModal}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-brand-navy-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold font-heading text-brand-navy-900">
                Pedido Recebido com Sucesso!
              </h4>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                A equipa técnica da <strong>Jotta Solution Lda</strong> agradece o seu contacto. Iremos analisar o seu projeto e entrar em contacto pelo número <strong>{formData.phone}</strong> com a maior brevidade.
              </p>
              
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleSendToWhatsApp}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-5 py-3 rounded-lg shadow transition"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Agilizar Resposta no WhatsApp</span>
                </button>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    closeQuoteModal();
                  }}
                  className="w-full sm:w-auto text-sm text-slate-600 hover:text-slate-900 font-semibold px-4 py-3"
                >
                  Fechar Janela
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs text-slate-500">
                Preencha os campos abaixo para receber uma proposta técnica detalhada sem compromisso.
              </p>

              {/* Nome */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nome Completo *
                </label>
                <input
                  type="text"
                  placeholder="Ex: João Tembe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 ${
                    errors.name ? 'border-red-500 focus:ring-red-200' : 'border-slate-300 focus:ring-brand-cyan-500'
                  }`}
                />
                {errors.name && <span className="text-xs text-red-500 mt-1 block">{errors.name}</span>}
              </div>

              {/* Telefone & Localização */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Número de Telefone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    placeholder="Ex: 87 902 6513"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 ${
                      errors.phone ? 'border-red-500 focus:ring-red-200' : 'border-slate-300 focus:ring-brand-cyan-500'
                    }`}
                  />
                  {errors.phone && <span className="text-xs text-red-500 mt-1 block">{errors.phone}</span>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Localização da Obra / Serviço *
                  </label>
                  <select
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-cyan-500 bg-white"
                  >
                    <option value="Matola">Matola (Todas as zonas)</option>
                    <option value="Maputo Cidade">Maputo Cidade</option>
                    <option value="Matola Rio">Matola Rio</option>
                    <option value="Marracuene">Marracuene</option>
                    <option value="Outra Província de Maputo">Outra localidade (Maputo)</option>
                  </select>
                </div>
              </div>

              {/* Serviço Pretendido */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Serviço Pretendido *
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 bg-white ${
                    errors.service ? 'border-red-500 focus:ring-red-200' : 'border-slate-300 focus:ring-brand-cyan-500'
                  }`}
                >
                  <option value="">Selecione um serviço...</option>
                  <optgroup label="Especialidades Principais">
                    {SPECIALIZED_SERVICES.map((s) => (
                      <option key={s.id} value={s.name}>{s.name}</option>
                    ))}
                  </optgroup>
                  <optgroup label="Outros Serviços Técnicos">
                    {OTHER_SERVICES.map((s) => (
                      <option key={s.id} value={s.name}>{s.name}</option>
                    ))}
                  </optgroup>
                </select>
                {errors.service && <span className="text-xs text-red-500 mt-1 block">{errors.service}</span>}
              </div>

              {/* Descrição */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Descrição das Necessidades do Projeto *
                </label>
                <textarea
                  rows={3}
                  placeholder="Ex: Dimensões aproximadas, tipo de intervenção, prazos pretendidos ou detalhes específicos..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className={`w-full px-3.5 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 ${
                    errors.description ? 'border-red-500 focus:ring-red-200' : 'border-slate-300 focus:ring-brand-cyan-500'
                  }`}
                />
                {errors.description && <span className="text-xs text-red-500 mt-1 block">{errors.description}</span>}
              </div>

              {/* Anexo de fotos ou plantas */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Anexar Fotografias do Local ou Planta (Opcional)
                </label>
                <label className="flex items-center justify-center gap-2 p-3 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer hover:border-brand-cyan-500 transition text-slate-600 bg-slate-50">
                  <FileText className="w-4 h-4 text-brand-cyan-600" />
                  <span className="text-xs font-medium">
                    {formData.attachmentName || 'Clique para selecionar ficheiro (PNG, JPG, PDF)'}
                  </span>
                  <input
                    type="file"
                    className="hidden"
                    onChange={handleFileChange}
                    accept="image/*,.pdf"
                  />
                </label>
              </div>

              {/* Botão de Envio */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-brand-navy-900 hover:bg-brand-navy-800 text-white font-bold py-3.5 rounded-lg shadow-md hover:shadow-lg transition disabled:opacity-50"
                >
                  <Send className="w-4 h-4 text-brand-cyan-400" />
                  <span>{loading ? 'A registar pedido...' : 'Enviar Pedido de Orçamento'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
