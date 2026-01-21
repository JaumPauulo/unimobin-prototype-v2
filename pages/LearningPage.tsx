
import React, { useState, useMemo, useEffect } from 'react';
import { Page, Course, Lesson, Module } from '../types';

interface LearningPageProps {
  onNavigate: (page: Page) => void;
  course: Course;
}

const LearningPage: React.FC<LearningPageProps> = ({ onNavigate, course }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isCinemaMode, setIsCinemaMode] = useState(false);
  const [quality, setQuality] = useState('1080p');
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [activeTab, setActiveTab] = useState<'info' | 'comentarios' | 'arquivos'>('info');
  const [showCertificate, setShowCertificate] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);

  // Auto-hide controls
  useEffect(() => {
    // Fix: Using any for timeout type to avoid "Cannot find namespace 'NodeJS'" error in browser-only builds
    let timeout: any;
    if (isPlaying) {
      timeout = setTimeout(() => setControlsVisible(false), 3000);
    }
    return () => clearTimeout(timeout);
  }, [isPlaying, controlsVisible]);

  const displayModules: Module[] = useMemo(() => {
    if (course.modules && course.modules.length > 0) return course.modules;
    return [
      {
        id: 'm1',
        title: 'Módulo 1: Fundamentos Críticos',
        lessons: [
          { id: 'l1', title: '01. Introdução à Jornada UniMobin', duration: '05:00', completed: true, type: 'video' },
          { id: 'l2', title: '02. Protocolos de Segurança 2026', duration: '12:45', completed: true, type: 'video' },
          { id: 'l3', title: '03. Check-list de Pré-Saída', duration: '08:20', completed: false, type: 'video' },
        ]
      },
      {
        id: 'm2',
        title: 'Módulo 2: Performance e Eficiência',
        lessons: [
          { id: 'l4', title: '04. Direção Econômica na Prática', duration: '15:10', completed: false, type: 'video' },
          { id: 'l5', title: '05. Gestão de Pneus e Manutenção', duration: '22:00', completed: false, type: 'video' },
          { id: 'l6', title: '06. Teste de Conhecimento Final', duration: '10:00', completed: false, type: 'quiz' },
        ]
      }
    ];
  }, [course.modules]);

  const allLessons = useMemo(() => displayModules.flatMap(m => m.lessons), [displayModules]);
  const completedCount = useMemo(() => allLessons.filter(l => l.completed).length, [allLessons]);
  const totalCount = useMemo(() => allLessons.length, [allLessons]);
  const progressValue = useMemo(() => Math.round((completedCount / totalCount) * 100), [completedCount, totalCount]);
  const remainingLessons = totalCount - completedCount;

  const [currentLessonId, setCurrentLessonId] = useState(allLessons[0]?.id);
  const currentLesson = useMemo(() => allLessons.find(l => l.id === currentLessonId) || allLessons[0], [currentLessonId, allLessons]);

  const [comments, setComments] = useState([
    { id: 1, user: 'Maria Silva', text: 'Muito bom o detalhamento sobre a pressão dos pneus!', time: '12:40', date: 'Há 2h', likes: 4, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100' },
    { id: 2, user: 'Carlos Souza', text: 'Essa técnica de frenagem motor poupa muito componente.', time: '05:22', date: 'Há 5h', likes: 2, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100' },
  ]);

  return (
    <div className={`animate-in fade-in duration-700 min-h-screen ${isCinemaMode ? 'bg-zinc-950 text-white' : 'bg-gray-50 dark:bg-black'}`}>
      
      {/* HEADER DINÂMICO (OCULTO NO MODO CINEMA) */}
      {!isCinemaMode && (
        <div className="max-w-[1600px] mx-auto px-6 md:px-14 pt-8 pb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => onNavigate('trilhas')}
              className="w-14 h-14 flex items-center justify-center bg-white dark:bg-zinc-900 rounded-2xl text-gray-400 hover:text-[#06C0BA] hover:shadow-lg transition-all border border-gray-100 dark:border-zinc-800"
            >
              <i className="fa-solid fa-arrow-left text-lg"></i>
            </button>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <span className="bg-[#06C0BA]/10 text-[#06C0BA] px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest">{course.category}</span>
                <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{course.title}</span>
              </div>
              <h1 className="text-2xl font-black text-gray-800 dark:text-white tracking-tight">{currentLesson.title}</h1>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <div className="hidden md:flex flex-col items-end mr-4">
                <span className="text-[10px] font-black text-[#54E25F] uppercase tracking-widest">Multiplicador</span>
                <span className="text-xl font-black text-gray-800 dark:text-white">x1.5 XP</span>
             </div>
             <button 
               onClick={() => setShowCertificate(true)}
               disabled={progressValue < 100}
               className={`px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center gap-3 ${progressValue === 100 ? 'bg-[#91FF00] text-black shadow-xl shadow-[#91FF00]/20 hover:bg-white' : 'bg-gray-200 dark:bg-zinc-800 text-gray-400 cursor-not-allowed opacity-50'}`}
             >
               <i className="fa-solid fa-award text-sm"></i> Certificado
             </button>
          </div>
        </div>
      )}

      <div className={`max-w-[1600px] mx-auto px-0 md:px-14 grid grid-cols-1 ${isCinemaMode ? '' : 'lg:grid-cols-12'} gap-10`}>
        
        {/* PLAYER & CONTEÚDO */}
        <div className={`${isCinemaMode ? 'col-span-full' : 'lg:col-span-8'} flex flex-col gap-8`}>
          
          {/* CINEMATIC VIDEO PLAYER */}
          <div 
            className={`relative group bg-black transition-all duration-700 ${isCinemaMode ? 'h-[75vh] w-full' : 'aspect-video rounded-[48px] overflow-hidden shadow-2xl border border-white/5'}`}
            onMouseMove={() => setControlsVisible(true)}
          >
            <img 
              src={course.img} 
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ${isPlaying ? 'opacity-20 blur-lg scale-110' : 'opacity-60'}`} 
              alt="Video Poster" 
            />
            
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center z-30">
                 {/* ENHANCED PLAY BUTTON */}
                 <button 
                   onClick={() => setIsPlaying(true)}
                   className="w-28 h-28 bg-[#06C0BA]/20 backdrop-blur-md text-white rounded-full flex items-center justify-center text-4xl shadow-[0_0_50px_rgba(6,192,186,0.6)] hover:scale-110 hover:bg-[#06C0BA] active:scale-95 transition-all group/play border border-[#06C0BA]"
                 >
                   <i className="fa-solid fa-play ml-2 drop-shadow-md"></i>
                   <div className="absolute inset-[-15px] border-2 border-[#54E25F]/50 rounded-full animate-ping"></div>
                   <div className="absolute inset-[-4px] border border-white/20 rounded-full"></div>
                 </button>
              </div>
            )}

            {/* OVERLAY CONTROLS */}
            <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40 transition-opacity duration-500 z-20 flex flex-col justify-between p-8 ${controlsVisible ? 'opacity-100' : 'opacity-0'}`}>
              
              {/* Top Controls */}
              <div className="flex justify-between items-start">
                 <div>
                    <h3 className="text-white font-black text-lg drop-shadow-md">{currentLesson.title}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="flex items-center gap-1.5 text-[9px] font-black text-[#54E25F] uppercase tracking-widest">
                        <i className="fa-solid fa-signal"></i> 4K Ultra HD
                      </span>
                      <span className="text-white/40 text-[9px]">•</span>
                      <span className="text-white/60 text-[9px] font-black uppercase tracking-widest">Auto Play: ON</span>
                    </div>
                 </div>
                 <div className="flex items-center gap-3">
                    <button 
                      onClick={() => setIsCinemaMode(!isCinemaMode)} 
                      className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl text-white hover:bg-[#06C0BA] transition-all border border-white/10"
                      title="Modo Cinema"
                    >
                      <i className={`fa-solid ${isCinemaMode ? 'fa-compress' : 'fa-expand'}`}></i>
                    </button>
                    <button className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl text-white hover:bg-[#06C0BA] transition-all border border-white/10">
                      <i className="fa-solid fa-gear"></i>
                    </button>
                 </div>
              </div>

              {/* Bottom Controls */}
              <div className="space-y-6">
                 {/* Progress Bar with Chapters */}
                 <div className="relative group/timeline h-2 cursor-pointer">
                    <div className="absolute inset-0 bg-white/20 rounded-full"></div>
                    {/* Chapter Marks */}
                    <div className="absolute top-0 left-1/4 bottom-0 w-[2px] bg-black/40 z-10"></div>
                    <div className="absolute top-0 left-1/2 bottom-0 w-[2px] bg-black/40 z-10"></div>
                    <div className="absolute top-0 left-3/4 bottom-0 w-[2px] bg-black/40 z-10"></div>
                    
                    <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#06C0BA] to-[#54E25F] rounded-full shadow-[0_0_15px_rgba(84,226,95,0.8)]" style={{ width: '64%' }}>
                       <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-xl scale-0 group-hover/timeline:scale-100 transition-transform border-4 border-[#54E25F]"></div>
                    </div>
                 </div>

                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-8">
                       <button onClick={() => setIsPlaying(!isPlaying)} className="text-white hover:text-[#54E25F] transition-transform active:scale-90">
                         <i className={`fa-solid ${isPlaying ? 'fa-pause' : 'fa-play'} text-2xl`}></i>
                       </button>
                       <button className="text-white/60 hover:text-white transition-colors">
                         <i className="fa-solid fa-backward-step text-xl"></i>
                       </button>
                       <button className="text-white hover:text-[#54E25F] transition-colors">
                         <i className="fa-solid fa-forward-step text-xl"></i>
                       </button>
                       <div className="flex items-center gap-3">
                         <i className="fa-solid fa-volume-high text-white/60 text-sm"></i>
                         <div className="w-20 h-1 bg-white/20 rounded-full">
                           <div className="w-3/4 h-full bg-white rounded-full"></div>
                         </div>
                       </div>
                       <span className="text-[11px] font-black text-white/70 tabular-nums">08:42 / {currentLesson.duration}</span>
                    </div>
                    
                    <div className="flex items-center gap-6">
                       <button 
                         onClick={() => setPlaybackSpeed(s => s === 2 ? 0.5 : s + 0.5)}
                         className="text-[10px] font-black text-white/60 hover:text-[#54E25F] uppercase tracking-widest"
                       >
                         Speed: {playbackSpeed}x
                       </button>
                       <button className="text-white hover:text-[#54E25F]">
                         <i className="fa-solid fa-closed-captioning text-xl"></i>
                       </button>
                    </div>
                 </div>
              </div>
            </div>
          </div>

          {/* ABA DE CONTEÚDO (INFO, COMENTS, FILES) */}
          {!isCinemaMode && (
            <div className="bg-white dark:bg-zinc-900 rounded-[40px] border border-gray-100 dark:border-zinc-800 overflow-hidden shadow-sm">
              <div className="flex border-b border-gray-50 dark:border-zinc-800 px-10">
                 {['info', 'comentarios', 'arquivos'].map((tab) => (
                   <button 
                     key={tab}
                     onClick={() => setActiveTab(tab as any)}
                     className={`py-6 text-[11px] font-black uppercase tracking-[0.2em] transition-all relative mr-12 ${activeTab === tab ? 'text-[#06C0BA]' : 'text-gray-400 dark:text-zinc-500 hover:text-gray-600'}`}
                   >
                     {tab === 'info' ? 'Resumo da Aula' : tab === 'comentarios' ? `Interação (${comments.length})` : 'Materiais de Apoio'}
                     {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#06C0BA] rounded-full"></div>}
                   </button>
                 ))}
              </div>

              <div className="p-10">
                 {activeTab === 'info' && (
                   <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                      <h3 className="text-xl font-black text-gray-800 dark:text-white mb-4">Sobre este conteúdo</h3>
                      <p className="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed font-medium mb-8">
                        Aprenda as melhores práticas de economia de combustível utilizando tecnologias de telemetria moderna. 
                        Este módulo foca na redução de custos operacionais e aumento da vida útil do motor através da direção defensiva.
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                         {[
                           { label: 'Instrutor', val: 'Roberto Souza', icon: 'fa-user' },
                           { label: 'Experiência', val: '+120 XP', icon: 'fa-bolt' },
                           { label: 'Avaliação', val: '4.9/5.0', icon: 'fa-star' },
                           { label: 'Categoria', val: 'Técnico', icon: 'fa-tag' },
                         ].map((item, i) => (
                           <div key={i} className="bg-gray-50 dark:bg-zinc-800/50 p-4 rounded-2xl border border-gray-100 dark:border-zinc-800 flex flex-col gap-2">
                              <i className={`fa-solid ${item.icon} text-[#06C0BA] text-xs`}></i>
                              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none">{item.label}</p>
                              <p className="text-xs font-black text-gray-800 dark:text-white">{item.val}</p>
                           </div>
                         ))}
                      </div>
                   </div>
                 )}

                 {activeTab === 'comentarios' && (
                   <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                      <div className="flex gap-4 mb-10">
                        <div className="w-12 h-12 rounded-2xl overflow-hidden shrink-0 shadow-lg border border-emerald-100 dark:border-zinc-800">
                           <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover" alt="Me" />
                        </div>
                        <div className="flex-grow">
                           <textarea 
                             placeholder="Dúvida ou comentário? Use timestamps como 05:20..."
                             className="w-full bg-gray-50 dark:bg-zinc-800 border-none rounded-[24px] p-6 text-sm font-medium outline-none focus:ring-2 focus:ring-[#06C0BA]/20 transition-all resize-none h-24 dark:text-white"
                           ></textarea>
                           <div className="flex justify-end mt-4">
                              <button className="bg-[#06C0BA] text-white px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg hover:bg-[#008F8A] transition-all active:scale-95">Publicar</button>
                           </div>
                        </div>
                      </div>
                      
                      {comments.map(c => (
                        <div key={c.id} className="flex gap-5 group">
                           <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 shadow-sm">
                             <img src={c.avatar} className="w-full h-full object-cover" alt={c.user} />
                           </div>
                           <div className="flex-grow">
                              <div className="flex items-center gap-3 mb-2">
                                 <span className="text-xs font-black text-gray-800 dark:text-white">{c.user}</span>
                                 <span className="text-[10px] text-[#06C0BA] font-black px-2 py-0.5 bg-emerald-50 dark:bg-emerald-900/30 rounded-md">@{c.time}</span>
                                 <span className="text-[10px] text-gray-300 dark:text-zinc-600 font-bold uppercase">{c.date}</span>
                              </div>
                              <p className="text-sm text-gray-500 dark:text-zinc-400 font-medium leading-relaxed">{c.text}</p>
                              <div className="flex items-center gap-6 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                 <button className="text-[10px] font-black text-gray-400 hover:text-[#06C0BA] uppercase tracking-widest"><i className="fa-solid fa-heart mr-2"></i>{c.likes} Likes</button>
                                 <button className="text-[10px] font-black text-gray-400 hover:text-[#06C0BA] uppercase tracking-widest">Responder</button>
                              </div>
                           </div>
                        </div>
                      ))}
                   </div>
                 )}
                 
                 {activeTab === 'arquivos' && (
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                      {[
                        { name: 'Guia_Economia_Diesel.pdf', size: '2.4 MB', type: 'PDF' },
                        { name: 'Checklist_Manutencao.xlsx', size: '1.1 MB', type: 'XLS' },
                      ].map((f, i) => (
                        <div key={i} className="flex items-center justify-between p-6 bg-gray-50 dark:bg-zinc-800 rounded-[28px] border border-gray-100 dark:border-zinc-800 group hover:bg-white dark:hover:bg-zinc-700 transition-all cursor-pointer">
                           <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-white dark:bg-zinc-900 rounded-2xl flex items-center justify-center text-[#06C0BA] shadow-sm">
                                 <i className="fa-solid fa-file-arrow-down text-lg"></i>
                              </div>
                              <div>
                                 <p className="text-xs font-black text-gray-800 dark:text-white line-clamp-1">{f.name}</p>
                                 <p className="text-[9px] text-gray-400 dark:text-zinc-500 font-bold uppercase tracking-widest">{f.size} • {f.type}</p>
                              </div>
                           </div>
                           <button className="text-gray-300 group-hover:text-[#06C0BA] transition-colors">
                              <i className="fa-solid fa-cloud-arrow-down"></i>
                           </button>
                        </div>
                      ))}
                   </div>
                 )}
              </div>
            </div>
          )}
        </div>

        {/* SIDEBAR (LISTA DE AULAS & PROGRESSO) */}
        {!isCinemaMode && (
          <div className="lg:col-span-4 flex flex-col gap-8">
            
            {/* PLAYLIST / LISTA DE AULAS */}
            <div className="bg-white dark:bg-zinc-900 rounded-[48px] border border-gray-100 dark:border-zinc-800 flex flex-col h-full max-h-[700px] shadow-sm overflow-hidden">
               <div className="p-8 border-b border-gray-50 dark:border-zinc-800 bg-gray-50/50 dark:bg-zinc-800/30 flex items-center justify-between">
                  <h3 className="text-[11px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-[0.3em]">Grade de Aulas</h3>
                  <i className="fa-solid fa-list-ul text-gray-300"></i>
               </div>
               
               <div className="flex-grow overflow-y-auto custom-scrollbar p-6 space-y-10">
                  {displayModules.map((module) => (
                    <div key={module.id} className="space-y-4">
                       <h4 className="px-4 text-[10px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-widest flex items-center gap-3">
                          <span className="w-1.5 h-1.5 bg-[#06C0BA] rounded-full"></span>
                          {module.title}
                       </h4>
                       <div className="space-y-2">
                          {module.lessons.map((lesson) => {
                            const isCurrent = currentLessonId === lesson.id;
                            return (
                              <button 
                                key={lesson.id}
                                onClick={() => {
                                  setCurrentLessonId(lesson.id);
                                  window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                                className={`w-full flex items-center gap-4 p-5 rounded-3xl text-left transition-all group ${isCurrent ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100/50 border' : 'bg-transparent border border-transparent hover:bg-gray-50 dark:hover:bg-zinc-800'}`}
                              >
                                 <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-xs shrink-0 transition-all ${lesson.completed ? 'bg-[#54E25F] text-black' : isCurrent ? 'bg-[#06C0BA] text-white shadow-lg' : 'bg-gray-100 dark:bg-zinc-800 text-gray-400'}`}>
                                    {lesson.completed ? <i className="fa-solid fa-check"></i> : <i className={`fa-solid ${lesson.type === 'video' ? 'fa-play text-[10px]' : 'fa-file-lines'}`}></i>}
                                 </div>
                                 <div className="flex-grow">
                                    <p className={`text-xs font-black mb-1 leading-tight ${isCurrent ? 'text-[#008F8A] dark:text-white' : 'text-gray-800 dark:text-zinc-100'}`}>{lesson.title}</p>
                                    <div className="flex items-center gap-3">
                                       <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">{lesson.duration}</span>
                                       {lesson.completed && <span className="text-[8px] text-[#54E25F] font-black uppercase tracking-tighter">• Completa</span>}
                                    </div>
                                 </div>
                              </button>
                            );
                          })}
                       </div>
                    </div>
                  ))}
               </div>
            </div>

          </div>
        )}
      </div>

      {/* MODAL DE CERTIFICADO APRIMORADO */}
      {showCertificate && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-in fade-in duration-500">
           <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" onClick={() => setShowCertificate(false)}></div>
           <div className="bg-[#FCFCFC] dark:bg-zinc-900 rounded-[56px] p-12 max-w-4xl w-full shadow-[0_50px_100px_rgba(0,0,0,0.5)] relative z-10 border border-white/10 animate-in zoom-in-95 duration-500 overflow-hidden">
              
              {/* Decorative Gold Elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/10 rounded-full blur-[100px] pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>

              <div className="flex justify-between items-start mb-12 relative z-10">
                 <div>
                    <h2 className="text-3xl font-black text-gray-800 dark:text-white tracking-tighter flex items-center gap-3">
                      <i className="fa-solid fa-award text-yellow-500"></i> Sua Conquista UniMobin
                    </h2>
                    <p className="text-gray-400 dark:text-zinc-500 font-medium mt-2">Você concluiu esta trilha com maestria e dedicação.</p>
                 </div>
                 <button onClick={() => setShowCertificate(false)} className="w-14 h-14 rounded-2xl bg-gray-50 dark:bg-zinc-800 text-gray-400 flex items-center justify-center hover:bg-red-50 hover:text-red-500 transition-all border border-gray-100 dark:border-zinc-700">
                    <i className="fa-solid fa-xmark text-xl"></i>
                 </button>
              </div>

              {/* Layout do Certificado */}
              <div className="aspect-[1.6/1] bg-white border-[24px] border-[#002e2c] p-16 shadow-2xl flex flex-col items-center justify-center text-center text-gray-900 relative rounded-sm transform hover:scale-[1.01] transition-transform duration-500">
                 {/* Texture Overlay */}
                 <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                 
                 <div className="absolute top-8 right-8 w-20 opacity-80"><img src="https://unimobin.com.br/brand/logo.png" alt="Logo" /></div>
                 
                 {/* Gold Seal */}
                 <div className="absolute bottom-8 right-8 w-24 h-24 bg-gradient-to-br from-yellow-300 to-yellow-600 rounded-full flex items-center justify-center shadow-lg border-4 border-white/50">
                    <div className="w-20 h-20 border border-white/50 rounded-full flex items-center justify-center">
                       <i className="fa-solid fa-ribbon text-white text-3xl drop-shadow-md"></i>
                    </div>
                 </div>

                 <h3 className="text-4xl font-serif text-[#002e2c] uppercase tracking-[0.2em] font-light mb-8">Certificado de Excelência</h3>
                 <div className="w-24 h-1 bg-yellow-500 mb-8"></div>
                 
                 <p className="text-sm text-gray-500 italic mb-4 font-serif">Certificamos com honra que</p>
                 <h4 className="text-5xl font-black text-gray-900 tracking-tighter mb-6 font-serif">João Paulo Silva</h4>
                 
                 <p className="text-sm text-gray-500 max-w-lg leading-relaxed font-serif">
                   Concluiu com êxito e aproveitamento máximo o curso de capacitação profissional <br />
                   <span className="font-bold text-[#008F8A] uppercase text-lg mt-2 block">{course.title}</span>
                 </p>
                 
                 <div className="mt-12 w-full max-w-md flex justify-between items-end px-10">
                    <div className="flex flex-col items-center gap-2">
                       <div className="h-px w-32 bg-gray-300"></div>
                       <p className="text-[9px] font-black uppercase text-gray-400 tracking-widest">Diretor Acadêmico</p>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                       <p className="text-sm font-serif text-gray-800">20/01/2026</p>
                       <p className="text-[9px] font-black uppercase text-gray-400 tracking-widest">Data de Emissão</p>
                    </div>
                 </div>
              </div>

              <div className="mt-12 flex justify-center gap-4 relative z-10">
                 <button className="bg-[#06C0BA] text-white px-12 py-5 rounded-3xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-emerald-500/30 hover:bg-[#008F8A] transition-all flex items-center gap-3 active:scale-95">
                   <i className="fa-solid fa-file-pdf"></i> Baixar PDF
                 </button>
                 <button className="bg-white dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700 text-gray-700 dark:text-zinc-300 px-12 py-5 rounded-3xl font-black text-xs uppercase tracking-[0.2em] hover:bg-gray-50 transition-all flex items-center gap-3 active:scale-95 shadow-sm">
                   <i className="fa-brands fa-linkedin"></i> Publicar no LinkedIn
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default LearningPage;
