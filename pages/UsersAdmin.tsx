
import React, { useState } from 'react';
import { User } from '../types';

const UsersAdmin: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  const [users] = useState<User[]>([
    { id: '1', name: 'Jackson Araújo', email: 'financeiro@optivu.co', role: 'Moderador', companies: 'Transnacional', tags: [], status: true },
    { id: '2', name: 'João Batista', email: 'cs@optivu.co', role: 'Gestor', companies: 'Transnacional', tags: [], status: true },
    { id: '3', name: 'João Paulo', email: 'joaopaulodasilva506@gmail.com', role: 'Admin', companies: 'Transnacional', tags: [], status: true },
    { id: '4', name: 'Katia Gouveia', email: 'katiargouveia@gmail.com', role: 'Admin', companies: 'Transnacional', tags: ['Novo', 'Obrigatório'], status: true },
    { id: '5', name: 'Lorena Melo', email: 'lorena@acandido.com.br', role: 'Admin', companies: 'Transnacional', tags: [], status: true },
    { id: '6', name: 'Luiz Cezar', email: 'luizcezar223@gmail.com', role: 'Admin', companies: 'Transnacional', tags: [], status: true },
    { id: '7', name: 'Monalysa Martins', email: 'suporte@optivu.co', role: 'Admin', companies: 'Transnacional', tags: [], status: true },
  ]);

  const filtered = users.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-white border border-[#EAECEF] rounded-2xl flex items-center justify-center text-[#10B981] shadow-sm">
          <i className="fa-solid fa-users text-xl"></i>
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Usuários</h1>
          <p className="text-sm text-gray-500 font-medium">Controle de acessos e permissões dos usuários</p>
        </div>
      </div>

      <div className="bg-white rounded-[24px] border border-[#EAECEF] shadow-sm overflow-hidden mb-6">
        <div className="p-6 border-b border-gray-50 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4 flex-grow">
            <div className="relative w-full md:max-w-md">
              <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
              <input 
                type="text" 
                placeholder="Buscar por nome ou email..."
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#10B981]/20 outline-none transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
             <button 
              onClick={() => setShowModal(true)}
              className="h-12 px-6 bg-[#10B981] text-white rounded-xl font-bold text-sm shadow-md hover:bg-[#059669] transition-all flex items-center gap-2"
            >
              <i className="fa-solid fa-plus"></i> Novo Usuário
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                <th className="px-8 py-4">Nome</th>
                <th className="px-8 py-4">Email</th>
                <th className="px-8 py-4">Perfil</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-emerald-100 text-[#10B981] rounded-full flex items-center justify-center font-bold text-xs">
                        {u.name.charAt(0)}
                      </div>
                      <span className="font-bold text-gray-700 text-sm">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-gray-500 text-sm font-medium">{u.email}</td>
                  <td className="px-8 py-5 text-[10px] font-bold text-emerald-600 uppercase tracking-widest">{u.role}</td>
                  <td className="px-8 py-5">
                    <button className={`w-11 h-6 rounded-full relative transition-all duration-300 ${u.status ? 'bg-[#10B981]' : 'bg-gray-200'}`}>
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 shadow-sm ${u.status ? 'left-6' : 'left-1'}`}></div>
                    </button>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                      <i className="fa-solid fa-ellipsis-vertical"></i>
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={5} className="py-20 text-center text-gray-400 font-medium italic">Nenhum usuário encontrado.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200" onClick={() => setShowModal(false)}></div>
          <div className="bg-white rounded-[32px] w-full max-w-2xl shadow-2xl relative z-10 animate-in zoom-in-95 duration-200 p-10">
            <h3 className="text-xl font-bold text-gray-800 mb-1">Novo Usuário</h3>
            <p className="text-sm text-gray-500 mb-10">Cadastre um novo integrante na plataforma</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Nome Completo*</label>
                  <input type="text" placeholder="Nome do usuário" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#10B981]/20 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Email*</label>
                  <input type="email" placeholder="usuario@email.com" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#10B981]/20 outline-none transition-all" />
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Perfil*</label>
                  <select className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#10B981]/20 outline-none transition-all appearance-none">
                    <option>Admin</option>
                    <option>Gestor</option>
                    <option>Moderador</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Ativo</label>
                  <button className="w-11 h-6 bg-[#10B981] rounded-full relative">
                    <div className="absolute top-1 left-6 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 mt-12 pt-8 border-t border-gray-50">
              <button onClick={() => setShowModal(false)} className="px-6 py-3 rounded-xl text-sm font-bold text-gray-500 hover:bg-gray-50 transition-colors">Cancelar</button>
              <button onClick={() => setShowModal(false)} className="bg-[#10B981] text-white px-10 py-3 rounded-xl font-bold text-sm shadow-xl shadow-emerald-50 hover:bg-[#059669] transition-all">Criar Usuário</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersAdmin;
