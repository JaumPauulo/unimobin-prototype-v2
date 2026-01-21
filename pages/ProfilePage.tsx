
import React, { useState, useEffect } from 'react';

interface ProfilePageProps {
  savedIds: string[];
  onToggleSave: (id: string) => void;
  initialTab?: 'perfil' | 'salvos' | 'cursos';
}

const ProfilePage: React.FC<ProfilePageProps> = ({ savedIds, onToggleSave, initialTab = 'perfil' }) => {
  const [activeProfileTab, setActiveProfileTab] = useState<'perfil' | 'salvos' | 'cursos'>(initialTab);

  useEffect(() => {
    if (initialTab) {
      setActiveProfileTab(initialTab);
    }
  }, [initialTab]);

  const userProfile = {
    name: 'João Paulo',
    role: 'Desenvolvedor Senior',
    sector: 'Unimobin (Tech Hub)',
    unit: 'TNPB - Paraíba (Headquarters)',
    idFuncional: '#JP-00264',
    avatar: 'https://avatars.githubusercontent.com/u/105255303?v=4',
    memberSince: 'Março, 2024'
  };

  const allAvailableContent = [
    { id: 'c1', title: 'Primeiros Socorros no Trânsito', type: 'Curso', progress: 80, status: 'andamento', img: 'https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&q=80&w=400' },
    { id: 'c2', title: 'Ética e Atendimento ao Cliente', type: 'Curso', progress: 30, status: 'andamento', img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=400' },
    { id: 'c3', title: 'Manutenção de Pneus e Suspensão', type: 'Curso', progress: 100, status: 'concluido', img: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=400' },
    { id: 'c4', title: 'Economia de Combustível', type: 'Curso', progress: 0, status: 'pendente', img: 'https://images.unsplash.com/photo-1591768793355-74d7c8696518?auto=format&fit=crop&q=80&w=400' },
  ];

  const cursoDoMes = {
    id: 'cm-defensive',
    title: 'Direção Defensiva Avançada',
    progress: 82,
    img: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1200',
    deadline: '31 de Jan',
  };

  const savedItems = allAvailableContent.filter(item => savedIds.includes(item.id));
  
  const myCourses = {
    andamento: allAvailableContent.filter(c => c.status === 'andamento'),
    concluidos: allAvailableContent.filter(c => c.status === 'concluido'),
    pendentes: allAvailableContent.filter(c => c.status === 'pendente'),
  };

  const mainStats = [
    { label: 'Pontuação', val: '2.840', sub: '+120 esta semana', icon: 'fa-star', color: 'amber' },
    { label: 'Ranking Unidade', val: '#02', sub: 'Top 1% da Unidade', icon: 'fa-trophy', color: 'emerald' },
    { label: 'Média Global', val: '9.9', sub: 'Performance de Elite', icon: 'fa-graduation-cap', color: 'blue' },
    { label: 'Ofensiva', val: '15 Dias', sub: 'Recorde: 32 dias', icon: 'fa-fire', color: 'orange' },
  ];

  const badges = [
    { icon: 'fa-code', label: 'Arquiteto de Soluções', rarity: 'Lendário', color: '#06C0BA', date: 'Jan/26' },
    { icon: 'fa-bolt', label: 'Super Carregado', rarity: 'Épico', color: '#EF4444', date: 'Jan/26' },
    { icon: 'fa-fire', label: 'Em Chamas', rarity: 'Raro', color: '#F59E0B', date: 'Dez/25' },
    { icon: 'fa-crown', label: 'Rei do Tech', rarity: 'Lendário', color: '#6366F1', date: 'Dez/25' },
    { icon: 'fa-star', label: '5 Estrelas', rarity: 'Comum', color: '#10B981', date: 'Nov/25' },
    { icon: 'fa-shield-heart', label: 'Segurança Total', rarity: 'Raro', color: '#3B82F6', date: 'Out/25' },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20 px-4 md:px-0">
      
      <div className="flex flex-wrap bg-white dark:bg-zinc-900 p-1.5 rounded-[24px] border border-[#EAECEF] dark:border-zinc-800 w-fit mb-12 shadow-sm gap-1 mx-auto lg:mx-0">
        {[
          { id: 'perfil', label: 'Minha Evolução', icon: 'fa-chart-pie' },
          { id: 'cursos', label: 'Minha Grade', icon: 'fa-graduation-cap' },
          { id: 'salvos', label: 'Biblioteca', icon: 'fa-bookmark' }
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveProfileTab(tab.id as any)}
            className={`flex items-center gap-2 px-8 py-3 rounded-[20px] text-[10px] font-black uppercase tracking-widest transition-all ${activeProfileTab === tab.id ? 'bg-[#06C0BA] text-white shadow-lg shadow-emerald-500/20' : 'text-gray-400 hover:text-gray-600 dark:hover:text-zinc-300'}`}
          >
            <i className={`fa-solid ${tab.icon} text-xs`}></i>
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        <div className="lg:col-span-4 flex flex-col gap-8">
          <div className="bg-white dark:bg-zinc-900 rounded-[48px] border border-[#EAECEF] dark:border-zinc-800 p-10 flex flex-col items-center text-center shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-[#06C0BA]/10 to-transparent"></div>
            
            <div className="relative mb-8 z-10">
              <div className="w-40 h-40 rounded-[56px] overflow-hidden bg-white dark:bg-zinc-800 border-[10px] border-gray-50 dark:border-zinc-800 flex items-center justify-center shadow-2xl transition-transform duration-700 group-hover:scale-105">
                <img src={userProfile.avatar} className="w-full h-full object-cover" alt={userProfile.name} />
              </div>
              <div className="absolute -bottom-2 -right-2 w-14 h-14 bg-amber-400 rounded-[24px] flex items-center justify-center text-white border-[6px] border-white dark:border-zinc-900 shadow-xl animate-bounce-slow">
                 <i className="fa-solid fa-medal text-2xl"></i>
              </div>
            </div>

            <div className="z-10 w-full">
              <h1 className="text-3xl font-black text-gray-800 dark:text-white mb-1 tracking-tighter">{userProfile.name}</h1>
              <p className="text-[10px] font-black text-[#06C0BA] uppercase tracking-[0.4em] mb-10 flex items-center justify-center gap-2">
                <span className="w-2 h-2 bg-[#54E25F] rounded-full animate-pulse"></span>
                {userProfile.role}
              </p>
              
              <div className="w-full space-y-4 text-left bg-gray-50/50 dark:bg-zinc-800/50 p-8 rounded-[32px] border border-gray-100/50 dark:border-zinc-800">
                <div className="space-y-1">
                  <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Unidade</p>
                  <p className="text-xs font-bold text-gray-800 dark:text-zinc-200">{userProfile.unit}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Setor</p>
                  <p className="text-xs font-bold text-gray-800 dark:text-zinc-200">{userProfile.sector}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-gray-100 dark:border-zinc-700 flex items-center justify-between">
                  <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Membro desde</span>
                  <span className="text-[10px] font-bold text-gray-600 dark:text-zinc-400">{userProfile.memberSince}</span>
                </div>
              </div>
            </div>
            
            <button className="w-full mt-10 py-5 bg-white dark:bg-zinc-900 text-gray-400 hover:text-[#06C0BA] font-black text-[10px] uppercase tracking-widest rounded-[24px] transition-all border border-gray-100 dark:border-zinc-800 hover:border-emerald-100 shadow-sm">
              <i className="fa-solid fa-pen-to-square mr-2"></i> Editar Perfil Público
            </button>
          </div>

          <div className="bg-[#002e2c] dark:bg-zinc-900 rounded-[48px] p-10 text-white shadow-2xl relative overflow-hidden">
             <div className="relative z-10">
                <h3 className="text-[10px] font-black text-[#06C0BA] uppercase tracking-[0.4em] mb-8">Atividade Semanal</h3>
                <div className="flex items-end justify-between h-24 gap-2 mb-8">
                   {[40, 70, 45, 90, 65, 30, 80].map((h, i) => (
                     <div key={i} className="flex-grow flex flex-col items-center gap-2">
                        <div className="w-full bg-white/10 rounded-full relative overflow-hidden h-20">
                           <div className="absolute bottom-0 left-0 right-0 bg-[#91FF00] rounded-full transition-all duration-1000" style={{ height: `${h}%` }}></div>
                        </div>
                        <span className="text-[8px] font-black text-white/30">D{i+1}</span>
                     </div>
                   ))}
                </div>
                <p className="text-[10px] text-emerald-100/40 leading-relaxed italic text-center">"Sua produtividade em tecnologia cresceu 12% nesta semana!"</p>
             </div>
             <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#06C0BA]/10 blur-[100px] rounded-full"></div>
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-10">
          
          {activeProfileTab === 'perfil' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-right-2 duration-500">
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                 {mainStats.map((s, i) => (
                   <div key={i} className="bg-white dark:bg-zinc-900 p-8 rounded-[40px] border border-gray-100 dark:border-zinc-800 shadow-sm flex flex-col items-center text-center group hover:-translate-y-1 transition-all">
                      <div className={`w-14 h-14 rounded-[22px] bg-${s.color}-50 dark:bg-${s.color}-950/20 flex items-center justify-center text-${s.color}-500 text-xl mb-4 shadow-inner border border-${s.color}-100 dark:border-transparent group-hover:scale-110 transition-transform`}>
                        <i className={`fa-solid ${s.icon}`}></i>
                      </div>
                      <p className="text-[9px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-widest mb-1">{s.label}</p>
                      <h4 className="text-2xl font-black text-gray-800 dark:text-white tracking-tighter mb-1">{s.val}</h4>
                      <p className="text-[8px] font-bold text-gray-400 italic">{s.sub}</p>
                   </div>
                 ))}
              </div>

              <div className="bg-white dark:bg-zinc-900 rounded-[48px] border border-[#EAECEF] dark:border-zinc-800 p-12 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                   <div>
                      <h2 className="text-3xl font-black text-gray-800 dark:text-white tracking-tighter">Cofre de Conquistas</h2>
                      <p className="text-sm text-gray-400 font-medium italic mt-1">Sua trajetória de especialização técnica.</p>
                   </div>
                   <button className="px-6 py-3 bg-emerald-50 dark:bg-emerald-950/20 text-[#06C0BA] rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-[#06C0BA] hover:text-white transition-all">Ver Galeria</button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                  {badges.map((item, i) => (
                    <div key={i} className="relative p-10 rounded-[44px] bg-gray-50/30 dark:bg-zinc-800/30 border border-gray-100 dark:border-zinc-800 group hover:shadow-2xl hover:bg-white dark:hover:bg-zinc-800 transition-all flex flex-col items-center cursor-pointer">
                      
                      <span className={`absolute top-6 right-6 text-[7px] font-black uppercase px-2 py-1 rounded-md tracking-tighter ${
                        item.rarity === 'Lendário' ? 'bg-amber-100 text-amber-600' :
                        item.rarity === 'Épico' ? 'bg-purple-100 text-purple-600' :
                        item.rarity === 'Raro' ? 'bg-blue-100 text-blue-600' : 'bg-gray-200 text-gray-500'
                      }`}>
                        {item.rarity}
                      </span>

                      <div className="w-20 h-20 rounded-[30px] mb-6 flex items-center justify-center text-3xl bg-white dark:bg-zinc-700 shadow-xl border border-gray-50 dark:border-zinc-600 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500" style={{ color: item.color }}>
                        <i className={`fa-solid ${item.icon} drop-shadow-md`}></i>
                        <div className="absolute inset-0 rounded-[30px] shadow-[inset_0_0_20px_rgba(0,0,0,0.05)]"></div>
                      </div>
                      
                      <h4 className="text-[10px] font-black text-gray-700 dark:text-zinc-200 uppercase tracking-[0.2em] text-center leading-relaxed">{item.label}</h4>
                      <p className="text-[8px] font-bold text-gray-400 mt-2 uppercase tracking-widest">{item.date}</p>

                      <div className="absolute bottom-0 left-10 right-10 h-1 bg-transparent group-hover:bg-[#06C0BA] rounded-t-full transition-all duration-500 shadow-[0_0_15px_#06C0BA]"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeProfileTab === 'cursos' && (
            <div className="space-y-12 animate-in fade-in slide-in-from-bottom-2 duration-500">
              
              <div className="bg-[#002e2c] dark:bg-zinc-900 rounded-[48px] border border-[#06C0BA]/20 dark:border-zinc-800 overflow-hidden shadow-2xl relative group p-12">
                <div className="absolute top-0 right-0 w-80 h-80 bg-[#06C0BA]/10 blur-[120px] pointer-events-none"></div>
                <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
                  <div className="w-56 h-56 rounded-[40px] overflow-hidden shrink-0 shadow-2xl border-4 border-white/5 relative">
                    <img src={cursoDoMes.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="Curso do Mês" />
                  </div>
                  <div className="flex-grow text-center md:text-left">
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-6">
                      <span className="px-4 py-1.5 bg-amber-400 text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg">CURSO DO MÊS</span>
                      <span className="px-4 py-1.5 bg-red-500 text-white rounded-xl text-[9px] font-black uppercase tracking-widest flex items-center gap-2 animate-pulse shadow-lg shadow-red-500/20">
                        <i className="fa-solid fa-clock"></i> PENDENTE DE CONCLUSÃO
                      </span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-black text-white tracking-tighter mb-8 leading-tight">{cursoDoMes.title}</h2>
                    <div className="mb-8">
                       <div className="flex justify-between text-[10px] font-black uppercase text-emerald-100/40 mb-3 tracking-widest">
                          <span>Seu Progresso Acadêmico</span>
                          <span className="text-[#91FF00] font-black">{cursoDoMes.progress}%</span>
                       </div>
                       <div className="h-3 bg-white/10 rounded-full overflow-hidden shadow-inner">
                          <div className="h-full bg-gradient-to-r from-[#06C0BA] to-[#91FF00] shadow-[0_0_20px_#91FF00]" style={{ width: `${cursoDoMes.progress}%` }}></div>
                       </div>
                    </div>
                    <button className="w-full md:w-auto px-12 py-5 bg-[#06C0BA] hover:bg-[#91FF00] hover:text-black text-white rounded-[24px] font-black text-xs uppercase tracking-[0.2em] shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-4 group/btn">
                      FINALIZAR AGORA <i className="fa-solid fa-arrow-right text-[10px] group-hover/btn:translate-x-2 transition-transform"></i>
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-12">
                <section>
                  <h3 className="text-[12px] font-black text-gray-800 dark:text-white uppercase tracking-[0.4em] mb-8 flex items-center gap-4">
                    <span className="w-2.5 h-2.5 bg-[#06C0BA] rounded-full shadow-[0_0_10px_#06C0BA]"></span>
                    Treinamentos Ativos ({myCourses.andamento.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {myCourses.andamento.map(c => (
                      <ProfileCourseCard key={c.id} course={c} accent="#06C0BA" />
                    ))}
                  </div>
                </section>

                <section>
                  <h3 className="text-[12px] font-black text-[#10B981] uppercase tracking-[0.4em] mb-8 flex items-center gap-4">
                    <span className="w-2.5 h-2.5 bg-[#10B981] rounded-full shadow-[0_0_10px_#10B981]"></span>
                    Cursos Masterizados ({myCourses.concluidos.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {myCourses.concluidos.map(c => (
                      <ProfileCourseCard key={c.id} course={c} accent="#10B981" isCompleted />
                    ))}
                  </div>
                </section>
              </div>
            </div>
          )}

          {activeProfileTab === 'salvos' && (
            <div className="bg-white dark:bg-zinc-900 rounded-[48px] border border-[#EAECEF] dark:border-zinc-800 p-12 shadow-sm animate-in fade-in slide-in-from-left-2 duration-500">
              <h2 className="text-3xl font-black text-gray-800 dark:text-white tracking-tighter mb-4">Sua Biblioteca</h2>
              <p className="text-sm text-gray-400 font-medium mb-12 italic">Conteúdos marcados como favoritos para referência rápida.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {savedItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-6 p-6 rounded-[36px] border border-gray-50 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-all group relative">
                     <div className="w-24 h-24 rounded-3xl overflow-hidden shrink-0 shadow-lg border-2 border-white dark:border-zinc-700">
                        <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.title} />
                     </div>
                     <div className="flex-grow">
                        <span className={`text-[8px] font-black uppercase px-2.5 py-1 rounded-lg mb-2 inline-block ${item.type === 'Trilha' ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-500' : 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500'}`}>{item.type}</span>
                        <h4 className="text-sm font-black text-gray-800 dark:text-zinc-200 line-clamp-2 mb-3 leading-snug">{item.title}</h4>
                        <div className="w-full h-1.5 bg-gray-100 dark:bg-zinc-700 rounded-full overflow-hidden mb-1.5">
                           <div className="h-full bg-[#06C0BA] shadow-[0_0_10px_#06C0BA]" style={{ width: `${item.progress}%` }}></div>
                        </div>
                        <span className="text-[9px] font-black text-[#06C0BA] uppercase tracking-widest">{item.progress}% Concluído</span>
                     </div>
                     <button 
                      onClick={() => onToggleSave(item.id)}
                      className="absolute top-4 right-4 p-3 text-[#06C0BA] hover:text-red-500 transition-colors bg-white/80 dark:bg-zinc-800/80 backdrop-blur-md rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700"
                      title="Remover"
                     >
                        <i className="fa-solid fa-bookmark text-xs"></i>
                     </button>
                  </div>
                ))}
                {savedItems.length === 0 && (
                  <div className="col-span-full py-20 text-center">
                    <div className="w-24 h-24 bg-gray-50 dark:bg-zinc-800 rounded-[32px] flex items-center justify-center mx-auto mb-6">
                       <i className="fa-regular fa-bookmark text-4xl text-gray-200"></i>
                    </div>
                    <p className="text-gray-400 dark:text-zinc-600 text-xs font-black italic uppercase tracking-widest">Sua biblioteca está vazia no momento.</p>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

const ProfileCourseCard = ({ course, accent, isCompleted }: { course: any, accent: string, isCompleted?: boolean }) => (
  <div className="bg-white dark:bg-zinc-900 p-8 rounded-[40px] border border-gray-100 dark:border-zinc-800 flex items-center gap-8 group hover:shadow-2xl transition-all relative overflow-hidden">
    {isCompleted && (
       <div className="absolute top-4 right-4 text-[#10B981] opacity-20 group-hover:opacity-100 transition-opacity">
          <i className="fa-solid fa-certificate text-3xl"></i>
       </div>
    )}
    <div className="w-24 h-24 rounded-[28px] overflow-hidden shrink-0 shadow-lg border border-gray-100 dark:border-zinc-800">
      <img src={course.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={course.title} />
    </div>
    <div className="flex-grow min-w-0">
      <div className="flex justify-between items-start mb-2">
        <span className={`text-[8px] font-black uppercase px-3 py-1 rounded-lg ${isCompleted ? 'bg-emerald-50 dark:bg-emerald-950/20 text-[#10B981]' : 'bg-gray-50 dark:bg-zinc-800 text-gray-500'}`}>
          {course.type}
        </span>
      </div>
      <h4 className="text-base font-black text-gray-800 dark:text-zinc-200 line-clamp-1 mb-4 leading-tight">{course.title}</h4>
      <div className="space-y-2.5">
        <div className="flex justify-between text-[10px] font-black text-gray-400 dark:text-zinc-600 uppercase tracking-widest">
          <span>{course.progress}% concluído</span>
          {isCompleted && <span className="text-[#10B981]">MASTERIZADO</span>}
        </div>
        <div className="h-2 bg-gray-50 dark:bg-zinc-800 rounded-full overflow-hidden shadow-inner">
          <div 
            className="h-full transition-all duration-1000 ease-out shadow-[0_0_8px_currentColor]" 
            style={{ width: `${course.progress}%`, backgroundColor: accent, color: accent }}
          ></div>
        </div>
      </div>
    </div>
  </div>
);

export default ProfilePage;
