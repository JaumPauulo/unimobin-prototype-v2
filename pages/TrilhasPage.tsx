
import React, { useState, useEffect, useMemo } from 'react';
import { Trilha, Course, Page } from '../types';

interface TrilhasPageProps {
  onNavigate: (page: Page, params?: any) => void;
  savedIds: string[];
  likedIds: string[];
  onToggleSave: (id: string) => void;
  onToggleLike: (id: string) => void;
  initialTab?: 'trilhas' | 'cursos';
}

const TrilhasPage: React.FC<TrilhasPageProps> = ({ 
  onNavigate, 
  savedIds, 
  likedIds, 
  onToggleSave, 
  onToggleLike,
  initialTab = 'trilhas' 
}) => {
  const [activeTab, setActiveTab] = useState<'trilhas' | 'cursos'>(initialTab);
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('Todos');
  const [selectedTrilha, setSelectedTrilha] = useState<Trilha | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);

  // Itens em destaque para o Carrossel do Banner
  const carouselItems = useMemo(() => [
    {
      id: 't1',
      title: 'Direção Defensiva & Segurança',
      category: 'Trilha Estratégica',
      img: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1200',
      description: 'O guia definitivo para operações seguras e redução de custos com manutenção.',
      comments: [
        { user: 'Marcos R.', text: 'Essencial para quem quer subir de nível na frota!', avatar: 'https://i.pravatar.cc/100?img=11' },
        { user: 'Sílvia T.', text: 'Minha média de economia subiu 15% após esse módulo.', avatar: 'https://i.pravatar.cc/100?img=5' }
      ]
    },
    {
      id: 'c1',
      title: 'Primeiros Socorros no Trânsito',
      category: 'Curso Especializado',
      img: 'https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&q=80&w=1200',
      description: 'Prepare-se para agir corretamente em situações críticas e salvar vidas.',
      comments: [
        { user: 'Ricardo J.', text: 'Conteúdo didático e muito necessário.', avatar: 'https://i.pravatar.cc/100?img=12' },
        { user: 'Ana Paula', text: 'Os simulados ajudam muito a fixar o conteúdo.', avatar: 'https://i.pravatar.cc/100?img=16' }
      ]
    },
    {
      id: 't2',
      title: 'Logística de Pátio Avançada',
      category: 'Trilha Operacional',
      img: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=1200',
      description: 'Domine o fluxo de veículos e cargas em terminais de alta rotatividade.',
      comments: [
        { user: 'Julio M.', text: 'Otimizou demais nosso fluxo aqui na unidade.', avatar: 'https://i.pravatar.cc/100?img=33' }
      ]
    }
  ], []);

  // Auto-play do carrossel
  useEffect(() => {
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % carouselItems.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [carouselItems.length]);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  const cursosMock: Course[] = [
    { 
      id: 'c1', title: 'Primeiros Socorros no Trânsito', duration: '2h', progress: 80, icon: 'fa-kit-medical', category: 'Segurança', 
      img: 'https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&q=80&w=400', description: 'Procedimentos básicos para situações de emergência.',
      students: '12.4k',
      modules: [{ id: 'm1', title: 'Introdução', lessons: [{ id: 'l1', title: 'Primeiros Passos', duration: '10:00', completed: true, type: 'video' }]}]
    },
    { id: 'c2', title: 'Ética e Atendimento ao Cliente', duration: '1h 30min', progress: 30, icon: 'fa-hands-helping', category: 'Relacionamento', img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=400', description: 'Desenvolvendo empatia e profissionalismo.', students: '8.2k' },
    { id: 'c3', title: 'Manutenção de Pneus e Suspensão', duration: '3h', progress: 0, icon: 'fa-gears', category: 'Técnico', img: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=400', description: 'Como identificar desgastes e prevenir falhas.', students: '3.1k' },
    { id: 'c4', title: 'Economia de Combustível', duration: '1h', progress: 0, icon: 'fa-gas-pump', category: 'Operacional', img: 'https://images.unsplash.com/photo-1591768793355-74d7c8696518?auto=format&fit=crop&q=80&w=400', description: 'Técnicas de condução eficiente.', students: '15.9k' },
  ];

  const trilhas: Trilha[] = [
    { id: 't1', title: 'Direção Defensiva & Segurança', courseCount: 8, completion: 45, level: 'Iniciante', img: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800', category: 'Operacional', students: '25k', description: 'Um programa completo focado na redução de sinistros e preservação da vida no trânsito.', courses: [cursosMock[0], cursosMock[3]] },
    { id: 't2', title: 'Logística de Pátio Avançada', courseCount: 12, completion: 0, level: 'Intermediário', img: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=800', category: 'Logística', students: '14k', description: 'Domine o fluxo de veículos e cargas em terminais de alta rotatividade.', courses: [cursosMock[2]] },
    { id: 't3', title: 'Liderança e Gestão de Pessoas', courseCount: 6, completion: 15, level: 'Avançado', img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800', category: 'Liderança', students: '9.5k', description: 'Prepare-se para liderar equipes de alta performance no setor de mobilidade.' },
  ];

  const categories = ['Todos', 'Operacional', 'Logística', 'Liderança', 'Manutenção', 'Segurança', 'Técnico', 'Ambiental', 'Tecnologia'];

  const filteredTrilhas = trilhas.filter(t => 
    (activeFilter === 'Todos' || t.category === activeFilter) &&
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  const filteredCursos = cursosMock.filter(c => 
    (activeFilter === 'Todos' || c.category === activeFilter) &&
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  const currentItem = carouselItems[carouselIndex];

  if (selectedTrilha) {
    return (
      <div className="animate-in fade-in slide-in-from-right-4 duration-500 pb-20">
        <div className="max-w-[1600px] mx-auto px-6 md:px-14 py-8">
          <div className="flex items-center gap-4 mb-8">
            <button 
              onClick={() => setSelectedTrilha(null)}
              className="w-12 h-12 flex items-center justify-center bg-white dark:bg-zinc-900 rounded-2xl text-gray-400 hover:text-[#06C0BA] hover:shadow-lg transition-all border border-gray-100 dark:border-zinc-800"
            >
              <i className="fa-solid fa-arrow-left"></i>
            </button>
            <div>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Voltar para o Catálogo</span>
              <h1 className="text-2xl font-black text-gray-800 dark:text-white tracking-tight">{selectedTrilha.title}</h1>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-10">
              <div className="relative w-full min-h-[360px] flex items-center overflow-hidden rounded-[48px] shadow-2xl border border-white dark:border-zinc-800">
                 <div className="absolute inset-0">
                    <img src={selectedTrilha.img} className="w-full h-full object-cover" alt="Trilha header" />
                    <div className="absolute inset-0 bg-[#002e2c]/40 mix-blend-multiply"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent"></div>
                 </div>
                 <div className="relative z-10 w-full px-10 md:px-16 py-12">
                    <span className="bg-[#06C0BA] text-white px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-[0.2em] mb-4 shadow-lg inline-block">{selectedTrilha.category}</span>
                    <h2 className="text-3xl md:text-5xl font-black text-white leading-tight drop-shadow-xl mb-4 tracking-tighter">{selectedTrilha.title}</h2>
                    <p className="text-emerald-50/80 text-sm md:text-base font-medium max-w-lg leading-relaxed">{selectedTrilha.description}</p>
                 </div>
              </div>
              <div className="grid gap-6">
                {selectedTrilha.courses?.map((course) => (
                  <div key={course.id} className="bg-white dark:bg-zinc-900 p-6 rounded-[32px] border border-gray-100 dark:border-zinc-800 flex flex-col sm:flex-row items-center gap-6 group hover:shadow-xl transition-all">
                    <div className="w-full sm:w-40 h-32 rounded-2xl overflow-hidden shrink-0"><img src={course.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={course.title} /></div>
                    <div className="flex-grow text-center sm:text-left">
                       <span className="text-[9px] font-black text-[#54E25F] uppercase tracking-widest mb-1 block">{course.category}</span>
                       <h4 className="text-base font-black text-gray-800 dark:text-white mb-2">{course.title}</h4>
                       <p className="text-xs text-gray-400 dark:text-zinc-500 font-medium line-clamp-2">{course.description}</p>
                    </div>
                    <button onClick={() => onNavigate('learning', { course: course })} className="bg-emerald-50 dark:bg-emerald-950/20 text-[#06C0BA] w-12 h-12 rounded-2xl flex items-center justify-center hover:bg-[#06C0BA] hover:text-white transition-all shadow-sm"><i className="fa-solid fa-play ml-1"></i></button>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-4">
               <div className="bg-[#002e2c] dark:bg-[#121214] rounded-[40px] p-10 text-white shadow-2xl relative overflow-hidden group">
                  <h4 className="text-[10px] font-black text-[#06C0BA] uppercase tracking-[0.4em] mb-6 relative z-10">Seu Progresso</h4>
                  <div className="text-5xl font-black mb-10 relative z-10">{selectedTrilha.completion}%</div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-10 relative z-10">
                     <div className="h-full bg-gradient-to-r from-[#06C0BA] to-[#54E25F]" style={{ width: `${selectedTrilha.completion}%` }}></div>
                  </div>
                  <button className="w-full py-5 bg-[#06C0BA] hover:bg-[#008F8A] text-white rounded-3xl font-black text-[10px] uppercase tracking-[0.2em] transition-all relative z-10">Continuar Trilha</button>
                  <i className="fa-solid fa-route absolute -bottom-10 -right-10 text-white/5 text-9xl"></i>
               </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500 pb-20">
      
      {/* BANNER HOME-STYLE: FULL WIDTH (SANGUADO) */}
      <div className="relative w-full min-h-[440px] lg:min-h-[480px] flex items-center overflow-hidden transition-all duration-700 bg-black">
        
        {/* Background do Carrossel com Transição */}
        <div className="absolute inset-0">
          <img 
            key={currentItem.img} 
            src={currentItem.img} 
            className="w-full h-full object-cover animate-in fade-in zoom-in-105 duration-1000" 
            alt="Banner background" 
          />
          <div className="absolute inset-0 bg-[#002e2c]/50 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10 lg:bg-gradient-to-r lg:from-black lg:via-black/60 lg:to-transparent"></div>
        </div>

        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-14 flex flex-col lg:flex-row items-center lg:items-end justify-between gap-12 pt-12 pb-10">
          
          {/* Info do Curso */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-xl animate-in slide-in-from-left duration-700">
            <nav className="flex items-center gap-2 text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-6">
              <span>Home</span>
              <i className="fa-solid fa-chevron-right text-[7px]"></i>
              <span className="text-[#06C0BA]">Catálogo</span>
            </nav>

            <p className="text-[#06C0BA] text-[10px] md:text-xs font-black mb-3 uppercase tracking-[0.4em] flex items-center justify-center lg:justify-start gap-3">
              <span className="w-8 h-1 bg-[#06C0BA] rounded-full"></span>
              {currentItem.category}
            </p>
            <h1 key={currentItem.title} className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight drop-shadow-2xl mb-4 tracking-tighter animate-in slide-in-from-bottom-2 duration-500">
              {currentItem.title}
            </h1>
            <p key={currentItem.description} className="text-white/80 text-sm md:text-base font-medium leading-relaxed drop-shadow-md mb-8">
              {currentItem.description}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
               <button className="bg-[#06C0BA] text-white px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-[#008F8A] transition-all shadow-xl shadow-[#06C0BA]/20">
                 Acessar Agora
               </button>
               <div className="flex items-center gap-2 self-center sm:ml-4">
                  {carouselItems.map((_, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => setCarouselIndex(idx)}
                      className={`h-2 transition-all rounded-full ${idx === carouselIndex ? 'w-8 bg-[#06C0BA]' : 'w-2 bg-white/30 hover:bg-white/50'}`}
                    />
                  ))}
               </div>
            </div>
          </div>

          {/* Comentários Animados */}
          <div className="hidden lg:flex flex-col gap-4 items-end w-full lg:max-w-md">
             <div className="text-white/40 text-[9px] font-black uppercase tracking-[0.3em] mb-2 px-6">Feedback da Comunidade</div>
             {currentItem.comments.map((comment, i) => (
               <div 
                 key={`${currentItem.id}-comment-${i}`} 
                 className={`flex items-start gap-4 p-5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] shadow-xl animate-in slide-in-from-right-8 duration-700 w-full max-w-[320px]`}
                 style={{ animationDelay: `${i * 300}ms` }}
               >
                  <div className="w-10 h-10 rounded-2xl overflow-hidden shrink-0 border border-white/10"><img src={comment.avatar} className="w-full h-full object-cover" alt={comment.user} /></div>
                  <div className="flex flex-col">
                     <span className="text-[10px] font-black text-[#54E25F] uppercase tracking-widest mb-1">{comment.user}</span>
                     <p className="text-xs text-white/90 font-medium italic leading-relaxed">"{comment.text}"</p>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* CONTEÚDO CENTRALIZADO ABAIXO DO BANNER */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-14 flex flex-col lg:flex-row gap-12 mt-12">
        <div className="lg:w-72 shrink-0 space-y-8">
          <div className="bg-white dark:bg-zinc-900 p-8 rounded-[40px] border border-[#EAECEF] dark:border-zinc-800 shadow-sm">
            <h3 className="text-[10px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-widest mb-8">Categorias</h3>
            <div className="space-y-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`w-full text-left px-5 py-4 rounded-2xl text-xs font-bold transition-all ${activeFilter === cat ? 'bg-emerald-50 dark:bg-emerald-900/20 text-[#06C0BA] shadow-sm' : 'text-gray-500 dark:text-zinc-400 hover:bg-gray-50 dark:hover:bg-zinc-800'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-grow flex flex-col gap-10">
          <div className="bg-white dark:bg-zinc-900 p-5 rounded-[40px] border border-[#EAECEF] dark:border-zinc-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex bg-gray-50 dark:bg-zinc-800 p-1.5 rounded-2xl w-full md:w-auto">
              <button onClick={() => setActiveTab('trilhas')} className={`flex-grow md:flex-none px-12 py-3.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'trilhas' ? 'bg-white dark:bg-zinc-700 text-[#06C0BA] dark:text-white shadow-md' : 'text-gray-400'}`}>Trilhas</button>
              <button onClick={() => setActiveTab('cursos')} className={`flex-grow md:flex-none px-12 py-3.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'cursos' ? 'bg-white dark:bg-zinc-700 text-[#06C0BA] dark:text-white shadow-md' : 'text-gray-400'}`}>Cursos</button>
            </div>
            <div className="relative w-full md:max-w-md">
              <i className="fa-solid fa-magnifying-glass absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
              <input type="text" placeholder="Buscar no catálogo..." className="w-full pl-14 pr-8 py-4 bg-gray-50 dark:bg-zinc-800 border-none rounded-2xl text-sm outline-none focus:ring-2 focus:ring-[#06C0BA] dark:focus:ring-[#008F8A] transition-all dark:text-white" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
          </div>

          <div className="w-full grid gap-10" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))' }}>
            {activeTab === 'trilhas' ? (
              filteredTrilhas.map(t => (
                <div key={t.id} className="bg-white dark:bg-zinc-900 border border-[#EAECEF] dark:border-zinc-800 overflow-hidden group hover:shadow-2xl transition-all flex flex-col h-full hover:-translate-y-2 rounded-[48px]">
                  <div className="h-56 relative overflow-hidden">
                    <img src={t.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={t.title} />
                    <div className="absolute top-6 right-6">
                       <button onClick={(e) => { e.stopPropagation(); onToggleSave(t.id); }} className={`w-12 h-12 rounded-2xl backdrop-blur-md flex items-center justify-center transition-all ${savedIds.includes(t.id) ? 'bg-[#06C0BA] text-white shadow-lg' : 'bg-white/40 text-white hover:bg-white/60'}`}><i className={`fa-${savedIds.includes(t.id) ? 'solid' : 'regular'} fa-bookmark text-sm`}></i></button>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-white/20"><div className="h-full bg-[#54E25F]" style={{ width: `${t.completion}%` }}></div></div>
                  </div>
                  <div className="p-10 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-4"><span className="text-[10px] font-black text-[#06C0BA] uppercase tracking-widest">{t.category}</span><span className="text-[10px] font-bold text-gray-400 flex items-center gap-2"><i className="fa-solid fa-users text-[9px]"></i> {t.students}</span></div>
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-8 leading-tight line-clamp-2">{t.title}</h3>
                    <div className="mt-auto flex items-center justify-between pt-6 border-t border-gray-50 dark:border-zinc-800">
                      <div className="flex flex-col"><span className="text-[10px] text-gray-400 dark:text-zinc-500 font-bold uppercase tracking-widest">{t.courseCount} módulos</span><span className="text-xs font-black text-gray-700 dark:text-zinc-300">{t.level}</span></div>
                      <button onClick={() => setSelectedTrilha(t)} className="bg-gray-50 dark:bg-zinc-800 text-[#06C0BA] px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-[#06C0BA] hover:text-white transition-all shadow-sm">Explorar</button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              filteredCursos.map(c => (
                <div key={c.id} className="bg-white dark:bg-zinc-900 border border-[#EAECEF] dark:border-zinc-800 overflow-hidden group hover:shadow-2xl transition-all flex flex-col h-full hover:-translate-y-2 rounded-[48px]">
                  <div className="h-56 relative overflow-hidden">
                    <img src={c.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={c.title} />
                    <div className="absolute top-6 right-6 flex gap-3">
                       <button onClick={(e) => { e.stopPropagation(); onToggleLike(c.id); }} className={`w-12 h-12 rounded-2xl backdrop-blur-md flex items-center justify-center transition-all ${likedIds.includes(c.id) ? 'bg-red-500 text-white shadow-lg' : 'bg-white/40 text-white hover:bg-white/60'}`}><i className={`fa-${likedIds.includes(c.id) ? 'solid' : 'regular'} fa-heart text-sm`}></i></button>
                       <button onClick={(e) => { e.stopPropagation(); onToggleSave(c.id); }} className={`w-12 h-12 rounded-2xl backdrop-blur-md flex items-center justify-center transition-all ${savedIds.includes(c.id) ? 'bg-[#06C0BA] text-white shadow-lg' : 'bg-white/40 text-white hover:bg-white/60'}`}><i className={`fa-${savedIds.includes(c.id) ? 'solid' : 'regular'} fa-bookmark text-sm`}></i></button>
                    </div>
                  </div>
                  <div className="p-10 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-4"><span className="text-[10px] font-black text-[#54E25F] uppercase tracking-widest">{c.category}</span><span className="text-[10px] font-bold text-gray-400 flex items-center gap-2"><i className="fa-solid fa-users text-[9px]"></i> {c.students}</span></div>
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-3 leading-tight line-clamp-1">{c.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-zinc-400 font-medium mb-10 line-clamp-2 leading-relaxed">{c.description}</p>
                    <div className="mb-8">
                      <div className="flex justify-between text-[9px] font-black uppercase text-gray-400 mb-2 tracking-widest"><span>Progresso</span><span className="text-[#06C0BA]">{c.progress}%</span></div>
                      <div className="h-2 bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-[#06C0BA] to-[#54E25F]" style={{ width: `${c.progress}%` }}></div></div>
                    </div>
                    <div className="mt-auto pt-6 border-t border-gray-50 dark:border-zinc-800">
                      <button onClick={() => onNavigate('learning', { course: c })} className="w-full py-5 bg-emerald-50 dark:bg-emerald-950/20 text-[#06C0BA] group-hover:bg-[#06C0BA] group-hover:text-white rounded-[24px] font-black text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-3"><i className="fa-solid fa-play text-xs"></i> Iniciar Treinamento</button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrilhasPage;
