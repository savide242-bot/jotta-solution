import React, { useState } from 'react';
import {
  FolderPlus,
  Trash2,
  Edit,
  Users,
  MessageSquare,
  Phone,
  CheckCircle,
  Clock,
  PlusCircle,
  RotateCcw,
  Sparkles,
  ExternalLink,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { useProjects } from '../context/ProjectContext';
import { CATEGORIES, COMPANY_INFO } from '../data/companyData';

export default function Admin() {
  const {
    projects,
    addProject,
    deleteProject,
    resetProjects,
    leads,
    updateLeadStatus,
    deleteLead
  } = useProjects();

  const [activeTab, setActiveTab] = useState('projects'); // 'projects' or 'leads'
  
  // New Project Form State
  const [newProject, setNewProject] = useState({
    title: '',
    category: 'Construção civil',
    location: 'Matola, Moçambique',
    description: '',
    coverImage: '',
    clientType: 'Residencial'
  });

  const [successMsg, setSuccessMsg] = useState('');

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!newProject.title.trim() || !newProject.coverImage.trim()) {
      alert('Por favor preencha o título e o link da fotografia.');
      return;
    }

    addProject({
      ...newProject,
      gallery: [newProject.coverImage]
    });

    setSuccessMsg('Projeto adicionado com sucesso ao website!');
    setTimeout(() => setSuccessMsg(''), 4000);

    setNewProject({
      title: '',
      category: 'Construção civil',
      location: 'Matola, Moçambique',
      description: '',
      coverImage: '',
      clientType: 'Residencial'
    });
  };

  const handleWhatsAppLead = (lead) => {
    const text = encodeURIComponent(
      `Olá ${lead.name}! Sou da equipa técnica da Jotta Solution. Recebemos o seu pedido de orçamento para ${lead.service} em ${lead.location}. Como podemos ajudá-lo?`
    );
    window.open(`https://wa.me/258${lead.phone.replace(/\D/g, '')}?text=${text}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Admin Header */}
        <div className="bg-brand-navy-950 text-white rounded-2xl p-6 sm:p-8 mb-8 border border-slate-800 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-brand-cyan-400 font-bold">
              Painel de Gestão Interna
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold font-heading text-white mt-1">
              Administração Jotta Solution
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Faça a gestão dos projetos do portfólio e visualize os pedidos de orçamento recebidos de clientes.
            </p>
          </div>

          {/* Tab buttons */}
          <div className="flex items-center gap-2 bg-brand-navy-900 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('projects')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
                activeTab === 'projects'
                  ? 'bg-brand-cyan-500 text-brand-navy-950 shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Projetos ({projects.length})
            </button>
            <button
              onClick={() => setActiveTab('leads')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                activeTab === 'leads'
                  ? 'bg-brand-cyan-500 text-brand-navy-950 shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <span>Pedidos de Orçamento</span>
              <span className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px]">
                {leads.length}
              </span>
            </button>
          </div>
        </div>

        {/* TAB 1: GESTÃO DE PROJETOS */}
        {activeTab === 'projects' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Form to add a new project */}
            <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm h-fit">
              <div className="flex items-center gap-2 text-brand-navy-900 mb-4">
                <FolderPlus className="w-5 h-5 text-brand-cyan-600" />
                <h3 className="text-lg font-bold font-heading">Adicionar Novo Trabalho</h3>
              </div>
              <p className="text-xs text-slate-500 mb-6">
                Insira fotografias de trabalhos reais concluídos pela Jotta Solution. O projeto ficará imediatamente visível no site.
              </p>

              {successMsg && (
                <div className="mb-4 p-3 bg-emerald-50 text-emerald-700 text-xs rounded-lg border border-emerald-200">
                  {successMsg}
                </div>
              )}

              <form onSubmit={handleAddProject} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Título da Obra / Serviço *
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Pintura Externa e Impermeabilização"
                    value={newProject.title}
                    onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-brand-cyan-500 outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Categoria *
                    </label>
                    <select
                      value={newProject.category}
                      onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-brand-cyan-500 outline-none bg-white"
                    >
                      {CATEGORIES.filter(c => c !== 'Todos').map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Localização
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Matola, Moçambique"
                      value={newProject.location}
                      onChange={(e) => setNewProject({ ...newProject, location: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-brand-cyan-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Link da Fotografia Principal (URL ou ficheiro) *
                  </label>
                  <input
                    type="url"
                    placeholder="https://exemplo.com/foto-obra.jpg"
                    value={newProject.coverImage}
                    onChange={(e) => setNewProject({ ...newProject, coverImage: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-brand-cyan-500 outline-none"
                    required
                  />
                  <span className="text-[10px] text-slate-400 mt-0.5 block">
                    Pode usar links de fotos reais ou hospedar em serviços gratuitos.
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Descrição do Trabalho
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Descreva brevemente a intervenção realizada..."
                    value={newProject.description}
                    onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-brand-cyan-500 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-navy-900 hover:bg-brand-navy-800 text-white font-bold py-3 rounded-xl text-xs transition flex items-center justify-center gap-2"
                >
                  <PlusCircle className="w-4 h-4 text-brand-cyan-400" />
                  <span>Gravar e Publicar Projeto</span>
                </button>
              </form>

              <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
                <button
                  onClick={resetProjects}
                  className="text-[11px] text-slate-500 hover:text-red-600 flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restaurar projetos originais</span>
                </button>
              </div>
            </div>

            {/* List of existing projects */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-800">
                  Projetos Publicados ({projects.length})
                </h3>
              </div>

              <div className="space-y-3">
                {projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={proj.coverImage}
                        alt={proj.title}
                        className="w-16 h-16 rounded-lg object-cover bg-slate-100 shrink-0"
                      />
                      <div>
                        <span className="text-[10px] font-bold uppercase text-brand-cyan-700 bg-brand-cyan-50 px-2 py-0.5 rounded">
                          {proj.category}
                        </span>
                        <h4 className="font-heading font-bold text-sm text-slate-900 mt-1">
                          {proj.title}
                        </h4>
                        <span className="text-xs text-slate-500">{proj.location}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => deleteProject(proj.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                        title="Remover projeto"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: PEDIDOS DE ORÇAMENTO (LEADS) */}
        {activeTab === 'leads' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-800">
                Pedidos de Orçamento Recebidos ({leads.length})
              </h3>
              <span className="text-xs text-slate-500">
                Os pedidos preenchidos pelos clientes no site são guardados aqui.
              </span>
            </div>

            {leads.length === 0 ? (
              <div className="p-12 bg-white rounded-2xl border border-slate-200 text-center text-slate-500 text-sm">
                Nenhum pedido de orçamento registado no momento.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {leads.map((lead) => (
                  <div
                    key={lead.id}
                    className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-4"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-400">{lead.date}</span>
                        <select
                          value={lead.status}
                          onChange={(e) => updateLeadStatus(lead.id, e.target.value)}
                          className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
                            lead.status === 'Novo'
                              ? 'bg-amber-50 text-amber-700 border-amber-200'
                              : lead.status === 'Contactado'
                              ? 'bg-blue-50 text-blue-700 border-blue-200'
                              : lead.status === 'Fechado'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-slate-50 text-slate-700 border-slate-200'
                          }`}
                        >
                          <option value="Novo">Novo</option>
                          <option value="Contactado">Contactado</option>
                          <option value="Em Negociação">Em Negociação</option>
                          <option value="Fechado">Fechado</option>
                        </select>
                      </div>

                      <h4 className="text-lg font-bold font-heading text-slate-900 mt-2">
                        {lead.name}
                      </h4>

                      <div className="mt-2 space-y-1 text-xs text-slate-600">
                        <p><strong>Serviço:</strong> {lead.service}</p>
                        <p><strong>Local:</strong> {lead.location}</p>
                        <p><strong>Telefone:</strong> {lead.phone}</p>
                        {lead.attachmentName && (
                          <p><strong>Anexo:</strong> {lead.attachmentName}</p>
                        )}
                        <p className="mt-2 p-2 bg-slate-50 rounded-lg text-slate-700 italic border border-slate-100">
                          "{lead.description || lead.details}"
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <button
                        onClick={() => handleWhatsAppLead(lead)}
                        className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-2 rounded-lg transition"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Responder no WhatsApp</span>
                      </button>

                      <button
                        onClick={() => deleteLead(lead.id)}
                        className="text-slate-400 hover:text-red-600 p-1.5 rounded-lg"
                        title="Eliminar pedido"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
