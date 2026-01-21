
import React, { useState } from 'react';
import { Category } from '../types';

const AdminSettings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Categorias');
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');

  const [categories] = useState<Category[]>([
    { id: '1', name: 'Casos de Sucesso', description: 'Histórias e estudos de caso inspiradores', status: 'Ativo', color: '#F97316' },
    { id: '2', name: 'Dicas', description: 'Dicas e truques úteis para o dia a dia', status: 'Ativo', color: '#3B82F6' },
    { id: '3', name: 'Funcionalidades', description: 'Conteúdos sobre recursos e funcionalidades', status: 'Ativo', color: '#A855F7' },
    { id: '4', name: 'Geral', description: 'Conteúdos gerais e diversos', status: 'Ativo', color: '#6366F1' },
    { id: '5', name: 'Integrações', description: 'Conteúdos sobre integrações e ferramentas', status: 'Ativo', color: '#EF4444' },
  ]);

  const tabs = [
    { id: 'Categorias', icon: 'fa-layer-group' },
    { id: 'Tags', icon: 'fa-tags' },
    { id: 'Tópicos', icon: 'fa-list-ul' },
    { id: 'Engajamento', icon: 'fa-chart-line' },
    { id: 'Turmas', icon: 'fa-users-rectangle' },
  ];

  const filteredCategories = categories.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3 text-gray-800 mb-1">
            <i className="fa-solid fa-gear text-2xl text-[#10B981]"></i>
            <h1 className="text-2xl font-bold tracking-tight">Configurações Gerais</h1>
          </div>
          <p className="text-sm text-gray-500 font-medium">Gerencie os parâmetros globais da plataforma</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 p-1 bg-white border border-[#EAECEF] rounded-2xl w-fit mb-8 overflow-x-auto max-w-full no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === tab.id 
              ? 'bg-[#10B981] text-white shadow-md shadow-emerald-50' 
              : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            <i className={`fa-solid ${tab.icon} text-xs`}></i>
            {tab.id}
          </button>
        ))}
      </div>

      {/* Content for Categorias */}
      {activeTab === 'Categorias' && (
        <div className="bg-white rounded-[24px] border border-[#EAECEF] shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:max-w-md">
              <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
              <input 
                type="text" 
                placeholder="Buscar categorias..."
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#10B981]/20 outline-none transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button 
              onClick={() => setShowModal(true)}
              className="bg-[#10B981] text-white px-6 py-3 rounded-xl font-bold text-sm shadow-md hover:bg-[#059669] transition-all flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <i className="fa-solid fa-plus"></i> Nova Categoria
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                  <th className="px-8 py-4 w-16 text-center">Cor</th>
                  <th className="px-8 py-4">Nome</th>
                  <th className="px-8 py-4">Descrição</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredCategories.map((cat) => (
                  <tr key={cat.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-5 text-center">
                      <div className="w-4 h-4 rounded-full mx-auto shadow-inner" style={{ backgroundColor: cat.color }}></div>
                    </td>
                    <td className="px-8 py-5 text-sm font-bold text-gray-700">{cat.name}</td>
                    <td className="px-8 py-5 text-sm text-gray-500 max-w-xs truncate">{cat.description}</td>
                    <td className="px-8 py-5">
                      <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-bold uppercase tracking-wider">
                        {cat.status}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                        <i className="fa-solid fa-ellipsis-vertical"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal Nova Categoria */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200" onClick={() => setShowModal(false)}></div>
          <div className="bg-white rounded-[24px] w-full max-w-lg shadow-2xl relative z-10 animate-in zoom-in-95 duration-200">
            <div className="p-8">
              <h3 className="text-xl font-bold text-gray-800 mb-1">Nova Categoria</h3>
              <p className="text-sm text-gray-500 mb-8">Preencha os dados para criar uma nova categoria</p>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Nome*</label>
                  <input type="text" placeholder="Nome da categoria" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#10B981]/20 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Descrição</label>
                  <textarea rows={3} placeholder="Breve descrição da categoria" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#10B981]/20 outline-none transition-all resize-none"></textarea>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Ícone</label>
                    <input type="text" placeholder="Ex: book, car" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#10B981]/20 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Cor (HEX)</label>
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-xl bg-[#10B981] border-2 border-white shadow-sm shrink-0"></div>
                      <input type="text" placeholder="#10b981" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm font-mono focus:bg-white focus:ring-2 focus:ring-[#10B981]/20 outline-none transition-all" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 mt-10">
                <button 
                  onClick={() => setShowModal(false)}
                  className="px-6 py-3 rounded-xl text-sm font-bold text-gray-500 hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button className="bg-[#10B981] text-white px-8 py-3 rounded-xl font-bold text-sm shadow-lg shadow-emerald-50 hover:bg-[#059669] transition-all">
                  Criar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSettings;
