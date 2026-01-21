
import React from 'react';
import { Page, Course } from '../types';

interface DashboardProps {
  onNavigate: (page: Page, params?: any) => void;
  savedIds: string[];
  likedIds: string[];
  onToggleSave: (id: string) => void;
  onToggleLike: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate, savedIds, likedIds, onToggleSave, onToggleLike }) => {
  // Mock do curso do mês para o atalho funcional
  const cursoDoMes: Course = {
    id: 'cm-defensive',
    title: 'Direção Defensiva Avançada',
    duration: '4h',
    progress: 82,
    icon: 'fa-shield-halved',
    category: 'Segurança',
    img: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1200',
    description: 'Domine técnicas viárias do futuro e receba Bônus de 2x XP exclusivo ao concluir.'
  };

  const trilhas = [
    { 
      id: 't1',
      title: 'Direção Defensiva & Segurança', 
      courses: 8, 
      comp: 45, 
      level: 'Iniciante',
      img: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1200',
      tag: 'Segurança',
      students: '1.2k'
    },
    { 
      id: 't2',
      title: 'Logística de Pátio Avançada', 
      courses: 12, 
      comp: 0, 
      level: 'Intermediário',
      img: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=1200',
      tag: 'Operacional',
      students: '850'
    },
    { 
      id: 't3',
      title: 'Liderança e Gestão de Pessoas', 
      courses: 6, 
      comp: 15, 
      level: 'Avançado', 
      img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200', 
      tag: 'Liderança',
      students: '2.4k'
    },
    { 
      id: 't4',
      title: 'Manutenção Preventiva de Frota', 
      courses: 10, 
      comp: 0, 
      level: 'Intermediário', 
      img: 'https://images.unsplash.com/photo-1486006396193-47103689e604?auto=format&fit=crop&q=80&w=1200', 
      tag: 'Manutenção',
      students: '640'
    },
    { 
      id: 't5',
      title: 'Gestão de Resíduos e Sustentabilidade', 
      courses: 5, 
      comp: 10, 
      level: 'Iniciante', 
      img: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=1200', 
      tag: 'Ambiental',
      students: '310'
    },
    { 
      id: 't6',
      title: 'Tecnologia Aplicada a Terminais', 
      courses: 14, 
      comp: 5, 
      level: 'Avançado', 
      img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200', 
      tag: 'Tecnologia',
      students: '980'
    }
  ];

  const cursosIndividuais: Course[] = [
    { 
      id: 'c1', 
      title: 'Primeiros Socorros no Trânsito', 
      duration: '2h', 
      progress: 80, 
      icon: 'fa-kit-medical', 
      img: 'https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&q=80&w=1000',
      category: 'Segurança',
      description: 'Procedimentos básicos para situações de emergência.',
      students: '3.5k'
    },
    { 
      id: 'c2', 
      title: 'Ética e Atendimento ao Cliente', 
      duration: '1h 30min', 
      progress: 30, 
      icon: 'fa-hands-helping', 
      img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=1000', 
      category: 'Relacionamento', 
      description: 'Desenvolvendo empatia e profissionalismo.',
      students: '1.8k'
    },
    { 
      id: 'c3', 
      title: 'Manutenção de Pneus e Suspensão', 
      duration: '3h', 
      progress: 15, 
      icon: 'fa-gears', 
      img: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1000', 
      category: 'Técnico', 
      description: 'Como identificar desgastes e prevenir falhas precoces.',
      students: '940'
    },
    { 
      id: 'c4', 
      title: 'Economia de Combustível e Direção Verde', 
      duration: '1h 45min', 
      progress: 0, 
      icon: 'fa-leaf', 
      img: 'https://images.unsplash.com/photo-1591768793355-74d7c8696518?auto=format&fit=crop&q=80&w=1000', 
      category: 'Operacional', 
      description: 'Técnicas de condução para máxima eficiência energética.',
      students: '4.2k'
    }
  ];

  const proximosEventos = [
    { id: 'ev1', dia: '20', mes: 'JAN', titulo: 'Workshop de Segurança', local: 'Online', bgColor: 'bg-blue-50 dark:bg-blue-900/20', textColor: 'text-blue-500', borderColor: 'border-blue-100 dark:border-blue-800/50' },
    { id: 'ev2', dia: '22', mes: 'JAN', titulo: 'Feedback Mensal', local: 'Auditório', bgColor: 'bg-purple-50 dark:bg-purple-900/20', textColor: 'text-purple-500', borderColor: 'border-purple-100 dark:border-purple-800/50' },
  ];

  const ultimosComentarios = [
    { id: 'com1', author: 'Maria Silva', text: 'Aula excelente sobre Direção Defensiva!', time: 'há 2h', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100' },
    { id: 'com2', author: 'Carlos Alberto', text: 'A nova trilha de logística está sensacional.', time: 'há 5h', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100' },
  ];

  return (
    <div className="flex flex-col animate-in fade-in duration-500">
      
      {/* Banner Hero Section - Starts after header */}
      <div className="relative w-full min-h-[400px] lg:min-h-[440px] flex items-center overflow-hidden transition-all duration-300">
        <div className="absolute inset-0">
          <video autoPlay loop muted playsInline className="w-full h-full object-cover">
            <source src="https://onibus.marcopolo.com.br//storage/banners/video-homemp4-2131352022081462f993e7e1527.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[#002e2c]/40 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-black/10 lg:bg-gradient-to-r lg:from-black/95 lg:via-black/50 lg:to-transparent"></div>
        </div>

        {/* Reduced top padding since it's not behind header anymore */}
        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-14 pt-8 lg:pt-12 pb-8 lg:pb-10">
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left animate-in slide-in-from-left duration-700">
              <div className="mb-4 lg:mb-6">
                <p className="text-[#06C0BA] text-[10px] md:text-xs font-black mb-2 uppercase tracking-[0.4em] flex items-center justify-center lg:justify-start gap-3">
                   <span className="hidden lg:block w-8 h-1 bg-[#06C0BA] rounded-full"></span>
                   Portal do Colaborador
                </p>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight drop-shadow-lg">
                  Bem-vindo de volta, <br className="hidden md:block" /> João! <span className="inline-block animate-bounce-slow origin-bottom">👋</span>
                </h1>
              </div>
              <p className="text-white/80 text-sm lg:text-base font-medium mb-6 lg:mb-8 max-w-md leading-relaxed drop-shadow-md">
                Você tem <span className="text-[#91FF00] font-bold border-b border-[#06C0BA]/30">3 cursos pendentes</span>. Vamos evoluir hoje?
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                <button onClick={() => onNavigate('trilhas')} className="w-full sm:w-auto bg-[#06C0BA] text-white px-8 py-3.5 rounded-[20px] font-black text-[10px] uppercase tracking-[0.2em] hover:bg-[#008F8A] transition-all shadow-xl shadow-[#06C0BA]/30">
                  <i className="fa-solid fa-rocket"></i> Começar Agora
                </button>
                <button onClick={() => onNavigate('trilhas')} className="w-full sm:w-auto px-7 py-3.5 rounded-[20px] border border-white/20 bg-white/5 backdrop-blur-xl text-white font-black text-[10px] uppercase tracking-[0.2em] hover:bg-white/10 transition-all">
                  Ver Catálogo
                </button>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end animate-in slide-in-from-right duration-700 delay-200">
              <div className="w-full max-sm bg-[#002e2c]/40 dark:bg-black/60 backdrop-blur-[32px] rounded-[32px] p-6 lg:p-8 border border-[#06C0BA]/25 shadow-2xl group/card transition-all">
                <div className="flex items-center justify-between mb-4">
                   <div className="flex items-center gap-2">
                     <span className="px-3 py-1 bg-gradient-to-r from-amber-400 to-amber-600 text-white rounded-lg text-[8px] font-black uppercase tracking-widest shadow-lg">
                       <i className="fa-solid fa-crown text-[8px] mr-1"></i> Curso do Mês
                     </span>
                     <span className="text-[#91FF00] font-black text-[8px] uppercase tracking-widest animate-pulse">
                       <i className="fa-solid fa-fire mr-1"></i> Em Alta
                     </span>
                   </div>
                   <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#06C0BA] transition-all cursor-pointer">
                     <i className="fa-solid fa-bookmark text-xs"></i>
                   </div>
                </div>
                <h2 className="text-xl lg:text-2xl font-black text-white mb-2 tracking-tight">Direção Defensiva Avançada</h2>
                <p className="text-white/70 text-xs font-medium leading-relaxed mb-4">
                  Domine técnicas viárias e receba <span className="text-amber-400 font-black">Bônus de 2x XP</span>.
                </p>
                <div className="mb-6 space-y-2">
                   <div className="flex justify-between items-center text-[8px] font-black uppercase text-white/40 tracking-widest">
                      <span>Progresso</span>
                      <span className="text-[#06C0BA]">82%</span>
                   </div>
                   <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-[#54E25F] w-[82%] shadow-[0_0_10px_rgba(84,226,95,0.5)]"></div>
                   </div>
                </div>
                <button 
                  onClick={() => onNavigate('learning', { course: cursoDoMes })}
                  className="w-full py-3 bg-[#06C0BA] hover:bg-[#008F8A] text-white rounded-xl font-black text-[10px] uppercase tracking-widest transition-all active:scale-95 shadow-lg flex items-center justify-center gap-2 group/btn"
                >
                  ACESSAR AGORA <i className="fa-solid fa-chevron-right text-[8px] group-hover/btn:translate-x-1 transition-transform"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Widgets Grid - Rest of the dashboard remains the same */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-10 w-full flex flex-col gap-8 mt-6 lg:mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          
          {/* Widget: Próximos Eventos */}
          <div className="bg-white dark:bg-zinc-900 rounded-[28px] border border-[#EAECEF] dark:border-zinc-800 p-6 shadow-sm hover:shadow-md transition-all flex flex-col min-h-[180px]">
             <h4 className="text-[9px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-[0.2em] mb-4 italic">Próximos Eventos</h4>
             <div className="space-y-4 flex-grow">
                {proximosEventos.map((ev) => (
                  <div key={ev.id} className="flex gap-3 group cursor-pointer items-center">
                    <div className={`w-10 h-10 rounded-xl ${ev.bgColor} ${ev.textColor} flex flex-col items-center justify-center font-black text-[8px] shrink-0 border ${ev.borderColor}`}>
                      <span className="leading-none text-[10px]">{ev.dia}</span>
                      <span className="leading-none mt-0.5 uppercase">{ev.mes}</span>
                    </div>
                    <div className="flex-grow">
                      <h5 className="text-xs font-black text-gray-800 dark:text-white group-hover:text-[#06C0BA] transition-colors line-clamp-1">{ev.titulo}</h5>
                      <p className="text-[9px] text-gray-400 dark:text-zinc-500 font-bold">{ev.local}</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>

          {/* Widget: Comunidade */}
          <div className="bg-white dark:bg-zinc-900 rounded-[28px] border border-[#EAECEF] dark:border-zinc-800 p-6 shadow-sm hover:shadow-md transition-all flex flex-col min-h-[180px]">
             <div className="flex items-center justify-between mb-4">
                <h4 className="text-[9px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-[0.2em] italic">Comunidade</h4>
                <button onClick={() => onNavigate('comunidade')} className="text-[9px] font-black text-[#06C0BA] hover:underline uppercase tracking-tighter">Ver tudo</button>
             </div>
             <div className="space-y-3 flex-grow">
                {ultimosComentarios.map((c) => (
                  <div key={c.id} className="flex gap-2 pb-2 border-b border-gray-50 dark:border-zinc-800 last:border-0 last:pb-0">
                    <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0 border border-gray-100 dark:border-zinc-800">
                      <img src={c.avatar} className="w-full h-full object-cover" alt={c.author} />
                    </div>
                    <div className="flex-grow">
                      <p className="text-[10px] font-black text-gray-800 dark:text-white truncate">{c.author}</p>
                      <p className="text-[9px] text-gray-500 dark:text-zinc-400 line-clamp-1 italic leading-tight">"{c.text}"</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>

          {/* Widget: Game On / Ranking - STANDARDIZED WHITE CARD */}
          <div className="bg-white dark:bg-zinc-900 rounded-[28px] border border-[#EAECEF] dark:border-zinc-800 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between min-h-[180px] group relative overflow-hidden">
             <div className="relative z-10">
               <h4 className="text-[11px] font-black text-[#06C0BA] uppercase tracking-widest mb-1 italic">Arena UniMobin</h4>
               <h3 className="text-base font-black text-gray-800 dark:text-white mb-1">Game On! 🏆</h3>
               <p className="text-[9px] text-gray-400 dark:text-zinc-500 font-bold leading-relaxed mb-4 uppercase tracking-wider">Confira sua posição no ranking atual.</p>
             </div>
             <button 
              onClick={() => onNavigate('ranking')}
              className="relative z-10 bg-emerald-50 dark:bg-zinc-800 text-[#06C0BA] dark:text-[#06C0BA] w-full py-3 rounded-xl font-black text-[9px] uppercase tracking-[0.2em] hover:bg-[#06C0BA] hover:text-white transition-all shadow-sm active:scale-95"
             >
               VER RANKING
             </button>
             <i className="fa-solid fa-trophy absolute -bottom-4 -right-4 text-emerald-50 dark:text-zinc-800/20 text-7xl pointer-events-none transition-transform group-hover:scale-110"></i>
          </div>

          {/* Widget: Suporte - PROMINENT HIGH-STYLE CARD */}
          <div className="bg-[#002e2c] dark:bg-[#121214] rounded-[28px] p-6 text-white relative overflow-hidden group shadow-lg transition-all border border-transparent dark:border-zinc-800 flex flex-col justify-between min-h-[180px]">
             <div className="relative z-10">
               <span className="text-[#06C0BA] text-[8px] font-black uppercase tracking-[0.3em] mb-1 block">Atendimento</span>
               <h4 className="text-base font-black mb-1 tracking-tight">Precisa de Ajuda? 🎧</h4>
               <p className="text-[10px] text-emerald-100/60 font-bold leading-relaxed mb-4 uppercase tracking-wider italic">Fale com um instrutor ou suporte técnico.</p>
             </div>
             <button className="relative z-10 bg-[#06C0BA] text-white w-full py-3 rounded-xl font-black text-[9px] uppercase tracking-[0.2em] hover:bg-[#008F8A] transition-all shadow-lg active:scale-95">
               FALAR COM SUPORTE
             </button>
             <i className="fa-solid fa-headset absolute -bottom-4 -right-4 text-white/5 text-7xl pointer-events-none transition-transform group-hover:scale-110 group-hover:-rotate-6"></i>
          </div>
        </div>

        {/* Cursos Recentes Section */}
        <section className="w-full">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[11px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-3">
              <span className="w-6 h-1 bg-[#06C0BA] rounded-full"></span>
              Atividades Recentes
            </h2>
            <button onClick={() => onNavigate('trilhas')} className="text-[10px] font-black text-[#06C0BA] hover:underline uppercase tracking-widest">Ver Catálogo Completo</button>
          </div>
          <div className="w-full grid grid-cols-1 xl:grid-cols-2 gap-6">
            {cursosIndividuais.map((c) => (
              <div key={c.id} className="bg-white dark:bg-zinc-900 border border-[#EAECEF] dark:border-zinc-800 hover:border-[#06C0BA]/50 hover:shadow-xl transition-all group flex flex-col sm:flex-row overflow-hidden min-h-[220px] rounded-[28px]">
                <div className="w-full sm:w-2/5 relative shrink-0 overflow-hidden bg-gray-100 dark:bg-zinc-800 h-32 sm:h-auto">
                   <img src={c.img} alt={c.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                   <div className="absolute inset-0 bg-black/5"></div>
                </div>
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                         <div className="flex items-center gap-2">
                           <span className="px-2 py-1 bg-emerald-50 dark:bg-emerald-900/20 rounded-md text-[8px] font-black text-[#06C0BA] uppercase tracking-widest">{c.category}</span>
                           <span className="text-[8px] font-bold text-gray-400 flex items-center gap-1">
                             <i className="fa-solid fa-users text-[7px]"></i> {c.students}
                           </span>
                         </div>
                         <button onClick={(e) => { e.stopPropagation(); onToggleSave(c.id); }} className={`text-sm ${savedIds.includes(c.id) ? 'text-[#06C0BA]' : 'text-gray-300 dark:text-zinc-600 hover:text-[#06C0BA]'}`}>
                           <i className={`fa-${savedIds.includes(c.id) ? 'solid' : 'regular'} fa-bookmark`}></i>
                         </button>
                    </div>
                    <h4 className="text-base font-bold text-gray-800 dark:text-white leading-tight mb-2 line-clamp-1">{c.title}</h4>
                    <p className="text-[10px] text-gray-500 dark:text-zinc-400 line-clamp-2 mb-4 leading-relaxed">{c.description}</p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-[8px] font-bold text-gray-400 uppercase tracking-widest">
                      <span>Progresso</span>
                      <span className="text-[#06C0BA] font-black">{c.progress}%</span>
                    </div>
                    <div className="h-1.5 bg-gray-50 dark:bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full bg-[#54E25F] transition-all duration-500" style={{ width: `${c.progress}%` }}></div>
                    </div>
                    <button 
                      onClick={() => onNavigate('learning', { course: c })}
                      className="w-full mt-1 py-2.5 bg-emerald-50 dark:bg-zinc-800 text-[#06C0BA] font-black text-[9px] uppercase tracking-widest rounded-xl hover:bg-[#06C0BA] hover:text-white transition-all active:scale-95 shadow-sm"
                    >
                      Continuar Aula
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Trilhas Section */}
        <section className="w-full mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[11px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-3">
              <span className="w-6 h-1 bg-[#06C0BA] rounded-full"></span>
              Minha Carreira
            </h2>
          </div>
          <div className="w-full grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {trilhas.map((t) => (
              <div key={t.id} className="relative bg-white dark:bg-zinc-900 rounded-[32px] border border-[#EAECEF] dark:border-zinc-800 hover:shadow-xl transition-all group overflow-hidden h-[300px] cursor-pointer" onClick={() => onNavigate('trilhas')}>
                <div className="absolute inset-0 bg-gray-200 dark:bg-zinc-800">
                  <img src={t.img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={t.title} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900/40 to-transparent"></div>
                <div className="absolute top-4 left-4 flex gap-1.5">
                   <span className="px-2.5 py-1 bg-white/90 dark:bg-zinc-800/90 backdrop-blur-md text-[8px] font-black rounded-lg uppercase text-gray-800 dark:text-white shadow-sm">{t.level}</span>
                   <span className="px-2.5 py-1 bg-[#06C0BA]/90 dark:bg-[#008F8A]/90 backdrop-blur-md text-[8px] font-black rounded-lg uppercase text-white shadow-sm">{t.tag}</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col gap-4">
                  <div>
                    <h3 className="font-black text-white text-base leading-tight mb-1">{t.title}</h3>
                    <div className="flex items-center justify-between">
                       <p className="text-[8px] font-bold text-[#54E25F] uppercase tracking-widest">{t.courses} Módulos</p>
                       <span className="text-[8px] font-bold text-white/50 flex items-center gap-1.5">
                         <i className="fa-solid fa-users text-[7px]"></i> {t.students}
                       </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex-grow">
                      <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-[#54E25F] shadow-[0_0_8px_rgba(84,226,95,0.5)] transition-all duration-700" style={{ width: `${t.comp}%` }}></div>
                      </div>
                    </div>
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-gray-900 shadow-xl group-hover:bg-[#06C0BA] group-hover:text-white transition-all">
                      <i className="fa-solid fa-arrow-right text-[10px]"></i>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
