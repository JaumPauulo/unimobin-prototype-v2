
import React, { useState } from 'react';
import { Unit } from '../types';

const UnitsAdmin: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [units] = useState<Unit[]>([
    { id: '1', name: 'Paraíba', code: 'TNPB', company: 'Transnacional', status: true, createdAt: '16/12/2025' },
    { id: '2', name: 'Pernambuco', code: 'TNPE', company: 'Transnacional', status: true, createdAt: '17/12/2025' },
    { id: '3', name: 'Rio Grande do Norte', code: 'TNRN', company: 'Transnacional', status: true, createdAt: '16/12/2025' },
  ]);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-white border border-[#EAECEF] rounded-2xl flex items-center justify-center text-[#10B981] shadow-sm">
          <i className="fa-solid fa-location-dot text-xl"></i>
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Unidades</h1>
          <p className="text-sm text-gray-500 font-medium">Gerencie as filiais e locais cadastrados</p>
        </div>
      </div>

      <div className="bg-white rounded-[24px] border border-[#EAECEF] shadow-sm overflow-hidden mb-6">
        <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 flex-grow">
            <div className="relative w-full sm:max-w-xs">
              <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
              <input 
                type="text" 
                placeholder="Buscar por nome ou código..."
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#10B981]/20 outline-none transition-all"
              />
            </div>
            
            <div className="flex items-center gap-1 p-1 bg-gray-50 rounded-xl self-start sm:self-auto">
              {['Todos', 'Ativos', 'Inativos'].map(f => (
                <button key={f} className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${f === 'Todos' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
             <div className="flex items-center p-1 bg-gray-50 rounded-xl">
               <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white text-[#10B981] shadow-sm">
                 <i className="fa-solid fa-list-ul text-sm"></i>
               </button>
               <button className="w-10 h-10 flex items-center justify-center rounded-lg text-gray-400">
                 <i className="fa-solid fa-grip text-sm"></i>
               </button>
             </div>
             <button className="h-11 px-4 bg-white border border-[#EAECEF] rounded-xl text-gray-500 hover:text-[#10B981] transition-all shadow-sm flex items-center gap-2 font-bold text-sm">
               <i className="fa-solid fa-sliders text-xs"></i> Filtros
             </button>
             <button 
              onClick={() => setShowModal(true)}
              className="h-11 px-6 bg-[#10B981] text-white rounded-xl font-bold text-sm shadow-md hover:bg-[#059669] transition-all flex items-center gap-2"
            >
              <i className="fa-solid fa-plus"></i> Nova Unidade
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                <th className="px-8 py-4">Nome</th>
                <th className="px-8 py-4">Código</th>
                <th className="px-8 py-4">Empresa</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4">Criado em</th>
                <th className="px-8 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {units.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-8 py-5 font-bold text-gray-700 text-sm">{u.name}</td>
                  <td className="px-8 py-5 font-mono text-xs text-emerald-600 font-bold tracking-widest">{u.code}</td>
                  <td className="px-8 py-5 text-gray-500 text-sm">{u.company}</td>
                  <td className="px-8 py-5">
                    <button className={`w-11 h-6 rounded-full relative transition-all duration-300 ${u.status ? 'bg-[#10B981]' : 'bg-gray-200'}`}>
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 shadow-sm ${u.status ? 'left-6' : 'left-1'}`}></div>
                    </button>
                  </td>
                  <td className="px-8 py-5 text-gray-400 text-xs font-medium">{u.createdAt}</td>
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

        <div className="p-6 border-t border-gray-50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Mostrando 1-3 de 3</p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-tight">
              Itens por página: <select className="bg-gray-50 border-none rounded-lg py-1 px-2 focus:ring-0 outline-none"><option>10</option><option>20</option></select>
            </div>
            <div className="flex items-center gap-1">
              <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-300 hover:bg-gray-50"><i className="fa-solid fa-chevron-left text-[10px]"></i></button>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#10B981] text-white text-xs font-bold">1</button>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-300 hover:bg-gray-50"><i className="fa-solid fa-chevron-right text-[10px]"></i></button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Nova Unidade */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200" onClick={() => setShowModal(false)}></div>
          <div className="bg-white rounded-[24px] w-full max-w-lg shadow-2xl relative z-10 animate-in zoom-in-95 duration-200">
            <div className="p-8">
              <h3 className="text-xl font-bold text-gray-800 mb-1">Nova Unidade</h3>
              <p className="text-sm text-gray-500 mb-8">Preencha os dados da nova filial</p>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Empresa*</label>
                  <select className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#10B981]/20 outline-none transition-all appearance-none">
                    <option>Transnacional</option>
                    <option>Outra Empresa</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Nome*</label>
                  <input type="text" placeholder="Ex: Paraíba" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#10B981]/20 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Código*</label>
                  <input type="text" placeholder="Ex: UN001" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#10B981]/20 outline-none transition-all" />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 mt-10">
                <button onClick={() => setShowModal(false)} className="px-6 py-3 rounded-xl text-sm font-bold text-gray-500 hover:bg-gray-50">Cancelar</button>
                <button className="bg-[#10B981] text-white px-8 py-3 rounded-xl font-bold text-sm shadow-lg shadow-emerald-50 hover:bg-[#059669] transition-all">Criar</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UnitsAdmin;
