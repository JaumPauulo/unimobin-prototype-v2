
import React, { useState, useMemo } from 'react';

interface UserRankingDetail {
  pos: number;
  id: string;
  name: string;
  role: string;
  unit: string;
  sector: 'Operações' | 'Administrativo' | 'Manutenção' | 'Logística' | 'Unimobin';
  pts: number;
  img: string;
  efficiency: number;
  level: number;
  achievements: string[];
  totalCourses: number;
  socialScore: number;
  tenure: string;
  recentComments: { text: string; time: string }[];
  engagement: {
    likes: number;
    comments: number;
    reposts: number;
  };
  trend?: 'up' | 'down' | 'stable';
}

interface UnitRanking {
  pos: number;
  id: string;
  name: string;
  code: string;
  pts: number;
  avgEfficiency: number;
  memberCount: number;
  img: string;
}

const RankingPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'colaboradores' | 'unidades' | 'setores' | 'engajamento'>('colaboradores');
  const [sectorFilter, setSectorFilter] = useState<'Todos' | 'Operações' | 'Administrativo' | 'Manutenção' | 'Logística'>('Todos');
  const [selectedUser, setSelectedUser] = useState<UserRankingDetail | null>(null);

  const allUsers: UserRankingDetail[] = useMemo(() => [
    { 
      pos: 1, id: 'u4', name: 'João Paulo (Você)', role: 'Desenvolvedor Senior', unit: 'TNPB - Paraíba', sector: 'Unimobin',
      pts: 3200, img: 'https://avatars.githubusercontent.com/u/105255303?v=4',
      efficiency: 99, level: 32, achievements: ['Economista Ouro', 'Pioneer 2024', 'Arquiteto Tech'],
      totalCourses: 42, socialScore: 450, tenure: '1 ano e 2 meses',
      recentComments: [{ text: "Sistema de ranking atualizado!", time: "há 10m" }, { text: "Nova trilha de dev em breve.", time: "há 1h" }],
      engagement: { likes: 310, comments: 90, reposts: 50 }, trend: 'up'
    },
    { 
      pos: 2, id: 'u1', name: 'Carlos Alberto Silva', role: 'Motorista Nível 3', unit: 'TNPB - Paraíba', sector: 'Operações',
      pts: 2850, img: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=400',
      efficiency: 98, level: 42, achievements: ['Mestre do Volante', 'Zero Sinistro'],
      totalCourses: 28, socialScore: 120, tenure: '3 anos',
      recentComments: [{ text: "Dicas de segurança muito boas!", time: "há 2d" }],
      engagement: { likes: 80, comments: 30, reposts: 10 }, trend: 'stable'
    },
    { 
      pos: 3, id: 'u2', name: 'Ana Carolina Santos', role: 'Gestora Pleno', unit: 'SEDE - Adm', sector: 'Administrativo',
      pts: 2420, img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
      efficiency: 96, level: 38, achievements: ['Liderança Ágil'],
      totalCourses: 34, socialScore: 210, tenure: '2 anos',
      recentComments: [{ text: "Foco no atendimento excelente.", time: "há 1d" }],
      engagement: { likes: 150, comments: 45, reposts: 15 }, trend: 'up'
    },
    { 
      pos: 4, id: 'u3', name: 'Ricardo Mendes', role: 'Logística Master', unit: 'TNPE - Pernambuco', sector: 'Logística',
      pts: 2100, img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
      efficiency: 94, level: 30, achievements: ['Mestre de Pátio'],
      totalCourses: 20, socialScore: 85, tenure: '5 anos',
      recentComments: [],
      engagement: { likes: 40, comments: 12, reposts: 5 }, trend: 'down'
    }
  ], []);

  const unitsRanking: UnitRanking[] = useMemo(() => [
    { pos: 1, id: 'un1', name: 'Unidade Paraíba', code: 'TNPB', pts: 45200, avgEfficiency: 92, memberCount: 450, img: 'https://images.unsplash.com/photo-1577412647305-991150c7d163?auto=format&fit=crop&q=80&w=400' },
    { pos: 2, id: 'un2', name: 'Unidade Pernambuco', code: 'TNPE', pts: 38400, avgEfficiency: 88, memberCount: 380, img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=400' },
    { pos: 3, id: 'un3', name: 'Unidade Rio G. do Norte', code: 'TNRN', pts: 31200, avgEfficiency: 85, memberCount: 290, img: 'https://images.unsplash.com/photo-1566443280617-35db331c54fb?auto=format&fit=crop&q=80&w=400' }
  ], []);

  const filteredUsers = useMemo(() => {
    let list = [...allUsers];
    if (activeTab === 'setores' && sectorFilter !== 'Todos') {
      list = list.filter(u => u.sector === sectorFilter);
    }
    if (activeTab === 'engajamento') {
      list.sort((a, b) => b.socialScore - a.socialScore);
    } else {
      list.sort((a, b) => b.pts - a.pts);
    }
    return list.map((u, idx) => ({ ...u, pos: idx + 1 }));
  }, [allUsers, activeTab, sectorFilter]);

  // Lógica de Pódio Dinâmica: Mostra Unidades ou Colaboradores
  const podiumData = useMemo(() => {
    if (activeTab === 'unidades') {
      const top3 = unitsRanking.slice(0, 3);
      return [top3[1], top3[0], top3[2]]; // Ordem: 2, 1, 3
    }
    const top3 = filteredUsers.slice(0, 3);
    return [top3[1], top3[0], top3[2]]; // Ordem: 2, 1, 3
  }, [activeTab, filteredUsers, unitsRanking]);

  const sectors = ['Todos', 'Operações', 'Administrativo', 'Manutenção', 'Logística'];

  return (
    <div className="animate-in fade-in duration-700 pb-20 dark:bg-[#0F172A] overflow-x-hidden">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 px-4 md:px-0 mt-8">
        <div>
          <span className="text-[10px] font-black text-[#06C0BA] uppercase tracking-[0.4em] mb-3 block italic">Arena de Performance</span>
          <h1 className="text-4xl md:text-5xl font-black text-gray-800 dark:text-white tracking-tighter mb-4">
            {activeTab === 'unidades' ? 'Performance das Unidades' : 'Elite UniMobin'}
          </h1>
          <p className="text-sm text-gray-500 dark:text-zinc-400 font-medium max-w-md leading-relaxed">
            {activeTab === 'unidades' 
              ? 'Competição saudável entre filiais para máxima excelência operacional.' 
              : 'Onde os melhores talentos da mobilidade urbana se encontram diariamente.'}
          </p>
        </div>

        <div className="flex bg-white dark:bg-zinc-900 border border-[#EAECEF] dark:border-zinc-800 p-1.5 rounded-2xl shadow-sm overflow-x-auto no-scrollbar gap-1">
          {[
            { id: 'colaboradores', label: 'Geral', icon: 'fa-users' },
            { id: 'unidades', label: 'Unidades', icon: 'fa-location-dot' },
            { id: 'setores', label: 'Setores', icon: 'fa-building' },
            { id: 'engajamento', label: 'Hyper-Ativos', icon: 'fa-bolt' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                activeTab === tab.id 
                ? 'bg-[#06C0BA] text-white shadow-lg shadow-emerald-500/20' 
                : 'text-gray-400 dark:text-zinc-500 hover:text-[#06C0BA] hover:bg-emerald-50 dark:hover:bg-zinc-800'
              }`}
            >
              <i className={`fa-solid ${tab.icon} text-xs`}></i>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* FILTRO DE SETORES DINÂMICO */}
      {activeTab === 'setores' && (
        <div className="flex justify-center mb-12 animate-in slide-in-from-top-4">
          <div className="flex bg-gray-100 dark:bg-zinc-800/50 p-1 rounded-2xl gap-1">
             {sectors.map(s => (
               <button 
                 key={s} 
                 onClick={() => setSectorFilter(s as any)}
                 className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${sectorFilter === s ? 'bg-white dark:bg-zinc-700 text-[#06C0BA] shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
               >
                 {s}
               </button>
             ))}
          </div>
        </div>
      )}

      {/* PÓDIO ESTILO REFERÊNCIA (DINÂMICO) */}
      <div className="relative mb-20 mt-16 px-4 md:px-0">
        <div className="flex items-end justify-center max-w-4xl mx-auto">
          
          {/* 2º LUGAR */}
          <div className="flex flex-col items-center w-1/3 animate-in slide-in-from-bottom-8 duration-700 delay-100">
             <div className="mb-6 flex flex-col items-center">
                <div className="w-24 h-24 md:w-28 md:h-28 rounded-full border-4 border-[#B0B0B0] overflow-hidden shadow-lg mb-4">
                   <img src={podiumData[0]?.img} className="w-full h-full object-cover" alt="2nd" />
                </div>
                <h3 className="text-sm md:text-base font-bold text-gray-800 dark:text-white text-center leading-tight mb-1">{podiumData[0]?.name}</h3>
                <p className="text-xs text-gray-400 font-medium">{podiumData[0]?.pts?.toLocaleString()} pts</p>
             </div>
             <div className="w-full h-40 bg-[#B0B0B0] rounded-t-[24px] flex items-center justify-center relative shadow-lg">
                <span className="text-6xl font-black text-white/90 drop-shadow-sm">2</span>
             </div>
          </div>

          {/* 1º LUGAR */}
          <div className="flex flex-col items-center w-[38%] z-10 animate-in slide-in-from-bottom-12 duration-700">
             <div className="mb-6 flex flex-col items-center relative">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-[#FFB800] text-4xl drop-shadow-md animate-bounce-slow">
                   <i className="fa-solid fa-crown"></i>
                </div>
                <div className="w-28 h-28 md:w-36 md:h-36 rounded-full border-[6px] border-[#FFB800] overflow-hidden shadow-2xl mb-4 relative">
                   <img src={podiumData[1]?.img} className="w-full h-full object-cover" alt="1st" />
                </div>
                <h3 className="text-base md:text-lg font-black text-gray-800 dark:text-white text-center leading-tight mb-1">{podiumData[1]?.name}</h3>
                <p className="text-sm text-gray-400 font-black">{podiumData[1]?.pts?.toLocaleString()} pts</p>
             </div>
             <div className="w-full h-60 bg-[#FFB800] rounded-t-[28px] flex items-center justify-center relative shadow-[0_-10px_40px_rgba(255,184,0,0.2)]">
                <span className="text-8xl font-black text-white drop-shadow-md">1</span>
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/10 to-transparent"></div>
             </div>
          </div>

          {/* 3º LUGAR */}
          <div className="flex flex-col items-center w-1/3 animate-in slide-in-from-bottom-8 duration-700 delay-200">
             <div className="mb-6 flex flex-col items-center">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-[#A15F24] overflow-hidden shadow-lg mb-4">
                   <img src={podiumData[2]?.img} className="w-full h-full object-cover" alt="3rd" />
                </div>
                <h3 className="text-sm md:text-base font-bold text-gray-800 dark:text-white text-center leading-tight mb-1">{podiumData[2]?.name}</h3>
                <p className="text-xs text-gray-400 font-medium">{podiumData[2]?.pts?.toLocaleString()} pts</p>
             </div>
             <div className="w-full h-32 bg-[#A15F24] rounded-t-[24px] flex items-center justify-center relative shadow-lg">
                <span className="text-5xl font-black text-white/80 drop-shadow-sm">3</span>
             </div>
          </div>
        </div>
      </div>

      {/* LISTA DINÂMICA (COLABORADORES OU UNIDADES) */}
      <div className="bg-white dark:bg-zinc-900 border border-[#EAECEF] dark:border-zinc-800 rounded-[32px] shadow-sm overflow-hidden animate-in fade-in duration-700 mx-4 md:mx-0">
         <div className="px-10 py-8 border-b border-gray-50 dark:border-zinc-800 flex items-center justify-between">
            <h3 className="text-[10px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-[0.2em]">
              {activeTab === 'unidades' ? 'Classificação das Unidades' : 'Classificação de Colaboradores'}
            </h3>
            <span className="text-[9px] font-bold text-gray-300 italic uppercase">Atualizado Diariamente</span>
         </div>
         
         <div className="overflow-x-auto">
             <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50/50 dark:bg-zinc-800/50 text-gray-400 dark:text-zinc-500 text-[10px] font-black uppercase tracking-widest">
                    <th className="px-10 py-5 w-24 text-center">Pos</th>
                    <th className="px-10 py-5">{activeTab === 'unidades' ? 'Unidade' : 'Colaborador'}</th>
                    <th className="px-10 py-5">{activeTab === 'unidades' ? 'Membros' : 'Setor'}</th>
                    <th className="px-10 py-5 text-center">Eficiência</th>
                    <th className="px-10 py-5 text-right">Performance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-zinc-800">
                  {activeTab === 'unidades' ? (
                    unitsRanking.map((unit) => (
                      <tr key={unit.id} className="group hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-all cursor-pointer">
                        <td className="px-10 py-6 text-center">
                           <span className={`text-sm font-black ${unit.pos <= 3 ? 'text-[#06C0BA]' : 'text-gray-400 dark:text-zinc-600'}`}>{unit.pos}º</span>
                        </td>
                        <td className="px-10 py-6">
                           <div className="flex items-center gap-5">
                              <div className="w-12 h-12 rounded-2xl overflow-hidden shrink-0 border-2 border-white dark:border-zinc-800 shadow-sm group-hover:scale-105 transition-transform">
                                 <img src={unit.img} className="w-full h-full object-cover" alt={unit.name} />
                              </div>
                              <div>
                                 <p className="text-sm font-black text-gray-800 dark:text-zinc-100 leading-none mb-1.5">{unit.name}</p>
                                 <p className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest">{unit.code}</p>
                              </div>
                           </div>
                        </td>
                        <td className="px-10 py-6">
                           <span className="text-[10px] font-black text-gray-500 dark:text-zinc-400">{unit.memberCount} Membros</span>
                        </td>
                        <td className="px-10 py-6 text-center">
                           <span className="text-[10px] font-black text-emerald-500">{unit.avgEfficiency}%</span>
                        </td>
                        <td className="px-10 py-6 text-right">
                           <div className="flex flex-col items-end">
                              <span className="text-lg font-black text-gray-800 dark:text-zinc-100 tabular-nums">{unit.pts.toLocaleString()}</span>
                              <span className="text-[9px] font-black text-gray-300 dark:text-zinc-600 uppercase tracking-widest">PONTOS ACUMULADOS</span>
                           </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    filteredUsers.map((user) => (
                      <tr 
                        key={user.id} 
                        onClick={() => setSelectedUser(user)}
                        className={`group hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-all cursor-pointer ${user.name.includes('Você') ? 'bg-emerald-50/20 dark:bg-emerald-950/10' : ''}`}
                      >
                        <td className="px-10 py-6 text-center">
                           <span className={`text-sm font-black ${user.pos <= 3 ? 'text-[#06C0BA]' : 'text-gray-400 dark:text-zinc-600'}`}>{user.pos}º</span>
                        </td>
                        <td className="px-10 py-6">
                           <div className="flex items-center gap-5">
                              <div className="w-12 h-12 rounded-2xl overflow-hidden shrink-0 border-2 border-white dark:border-zinc-800 shadow-sm group-hover:scale-105 transition-transform">
                                 <img src={user.img} className="w-full h-full object-cover" alt={user.name} />
                              </div>
                              <div>
                                 <p className="text-sm font-black text-gray-800 dark:text-zinc-100 leading-none mb-1.5">{user.name}</p>
                                 <p className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest">{user.role}</p>
                              </div>
                           </div>
                        </td>
                        <td className="px-10 py-6">
                           <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg ${user.sector === 'Unimobin' ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-500' : 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500'}`}>{user.sector}</span>
                        </td>
                        <td className="px-10 py-6">
                           <div className="flex flex-col items-center gap-2">
                             <span className="text-[10px] font-black text-gray-600 dark:text-zinc-300">{user.efficiency}%</span>
                             <div className="w-24 h-1.5 bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-500" style={{ width: `${user.efficiency}%` }}></div>
                             </div>
                           </div>
                        </td>
                        <td className="px-10 py-6 text-right">
                           <div className="flex flex-col items-end">
                              <span className="text-lg font-black text-gray-800 dark:text-zinc-100 tabular-nums">
                                 {activeTab === 'engajamento' ? user.socialScore : user.pts.toLocaleString()}
                              </span>
                              <span className="text-[9px] font-black text-gray-300 dark:text-zinc-600 uppercase tracking-widest">
                                 {activeTab === 'engajamento' ? 'SOCIAL XP' : 'PONTOS'}
                              </span>
                           </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
             </table>
         </div>
      </div>
    </div>
  );
};

export default RankingPage;
