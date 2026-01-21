
import React, { useState } from 'react';
import { Discussion, DiscussionComment, Notification } from '../types';

interface CommunityPageProps {
  onAddNotification: (notif: Omit<Notification, 'id' | 'time' | 'read'>) => void;
  onBanUser: (reason: string) => void;
}

const CommunityPage: React.FC<CommunityPageProps> = ({ onAddNotification, onBanUser }) => {
  const currentUser = { 
    id: 'user_jp', 
    name: 'João Paulo', 
    role: 'Administrador Master', 
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100' 
  };
  
  const [activeTab, setActiveTab] = useState('Todos');
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState<string | null>(null);
  const [showBanModal, setShowBanModal] = useState<string | null>(null);
  const [showRepostModal, setShowRepostModal] = useState<Discussion | null>(null);
  const [showOffensiveAlert, setShowOffensiveAlert] = useState(false);
  
  const [modReason, setModReason] = useState('');
  const [repostComment, setRepostComment] = useState('');
  
  const [editingPost, setEditingPost] = useState<Discussion | null>(null);
  const [newPostContent, setNewPostContent] = useState({ title: '', content: '', category: 'Dicas' as any, image: '' });
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  const prohibitedWords = ['palavrao', 'lixo', 'burro', 'estupido', 'merda', 'caralho', 'porra', 'vigarista', 'idiota', 'incapaz'];

  const containsProhibitedWords = (text: string) => {
    const words = text.toLowerCase().split(/[\s,.;!]+/);
    return words.some(word => prohibitedWords.includes(word));
  };

  const [discussions, setDiscussions] = useState<Discussion[]>([
    { 
      id: '1', 
      title: 'Economia de combustível em foco', 
      content: 'Pessoal, notei que manter a rotação entre 1200 e 1500 RPM nas subidas da BR-101 tem economizado cerca de 8% de diesel na frota pesada.',
      author: 'Jackson Araújo', 
      authorId: 'user_ja',
      role: 'Motorista Nível 3', 
      time: '2 horas atrás', 
      category: 'Destaque', 
      likes: 42, 
      image: 'https://viajante.marcopolo.com.br/wp-content/uploads/2023/12/Entrega-Blog_Transnacional_3.png',
      comments: [
        { id: 'c1', author: 'Carlos Alberto', authorId: 'ca1', text: 'Boa dica! Vou passar para o time.', time: '1 hora atrás', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100' }
      ]
    },
    { 
      id: '2', 
      title: 'Dúvida sobre o novo cronograma', 
      content: 'Alguém sabe onde encontro o PDF com o cronograma de manutenção?',
      author: 'João Paulo', 
      authorId: 'user_jp',
      role: 'Administrador Master', 
      time: '5 horas atrás', 
      category: 'Dúvidas', 
      likes: 12,
      image: 'https://viajante.marcopolo.com.br/wp-content/uploads/2023/12/Entrega-Blog_Transnacional_2.png',
      comments: [] 
    }
  ]);

  const avatars: Record<string, string> = {
    'Jackson Araújo': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100',
    'João Paulo': currentUser.avatar,
    'Monalysa Martins': 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100',
    'Carlos Alberto': 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100'
  };

  const handleLike = (id: string) => {
    setDiscussions(prev => prev.map(d => d.id === id ? { ...d, likes: d.likes + 1 } : d));
  };

  const handleAddComment = (postId: string, text: string) => {
    if (!text.trim()) return;
    if (containsProhibitedWords(text)) {
      setShowOffensiveAlert(true);
      return;
    }
    const newComment: DiscussionComment = {
      id: Math.random().toString(36),
      author: currentUser.name,
      authorId: currentUser.id,
      text: text,
      time: 'Agora',
      avatar: currentUser.avatar
    };
    setDiscussions(prev => prev.map(d => d.id === postId ? { ...d, comments: [...d.comments, newComment] } : d));
  };

  const handleRepost = () => {
    if (!showRepostModal) return;
    if (containsProhibitedWords(repostComment)) {
      setShowOffensiveAlert(true);
      return;
    }

    const newRepost: Discussion = {
      id: Date.now().toString(),
      title: `Repost: ${showRepostModal.title}`,
      content: '',
      author: currentUser.name,
      authorId: currentUser.id,
      role: currentUser.role,
      time: 'Agora',
      category: 'Repost',
      likes: 0,
      comments: [],
      isRepost: true,
      originalPost: showRepostModal,
      repostComment: repostComment
    };

    setDiscussions([newRepost, ...discussions]);
    setShowRepostModal(null);
    setRepostComment('');
  };

  const confirmDelete = () => {
    if (!showDeleteModal || !modReason) return;
    const postToDelete = discussions.find(d => d.id === showDeleteModal);
    if (postToDelete) {
      onAddNotification({
        type: 'moderation',
        title: 'Postagem Removida',
        message: `Sua postagem "${postToDelete.title}" foi removida por um administrador. Motivo: ${modReason}`
      });
      setDiscussions(prev => prev.filter(d => d.id !== showDeleteModal));
    }
    setShowDeleteModal(null);
    setModReason('');
  };

  const confirmBan = () => {
    if (!showBanModal || !modReason) return;
    onBanUser(modReason);
    setShowBanModal(null);
  };

  const handleSavePost = () => {
    if (!newPostContent.title || !newPostContent.content) return;
    if (containsProhibitedWords(newPostContent.title) || containsProhibitedWords(newPostContent.content)) {
      setShowOffensiveAlert(true);
      return;
    }

    if (editingPost) {
      setDiscussions(prev => prev.map(d => d.id === editingPost.id ? { 
        ...d, title: newPostContent.title, content: newPostContent.content, category: newPostContent.category, image: newPostContent.image
      } : d));
    } else {
      const newPost: Discussion = {
        id: Math.random().toString(36),
        title: newPostContent.title,
        content: newPostContent.content,
        author: currentUser.name,
        authorId: currentUser.id,
        role: currentUser.role,
        time: 'Agora',
        category: newPostContent.category,
        likes: 0,
        image: newPostContent.image,
        comments: []
      };
      setDiscussions([newPost, ...discussions]);
    }
    setShowModal(false);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* FULL SCREEN OFFENSE ALERT MODAL IMPROVED */}
      {showOffensiveAlert && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6">
          {/* Transparent backdrop with blur and subtle dark tint */}
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-md animate-in fade-in duration-300" 
            onClick={() => setShowOffensiveAlert(false)}
          ></div>
          
          <div className="bg-white dark:bg-zinc-900 rounded-[40px] md:rounded-[48px] p-8 md:p-14 max-w-xl w-full shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] relative z-10 text-center animate-in zoom-in-95 duration-500 border border-white/20 flex flex-col items-center">
             <div className="w-24 h-24 bg-red-50 dark:bg-red-950/30 text-red-500 rounded-[36px] flex items-center justify-center text-4xl mb-8 border border-red-100 dark:border-red-900/30 shadow-sm relative">
                <i className="fa-solid fa-triangle-exclamation"></i>
             </div>
             
             <h3 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">Conteúdo Bloqueado</h3>
             
             <div className="bg-red-50/50 dark:bg-red-900/10 px-6 py-5 rounded-3xl border border-red-100/50 dark:border-red-900/20 mb-8 w-full max-w-sm">
               <p className="text-red-700 dark:text-red-400 font-black text-[10px] uppercase tracking-[0.2em] mb-2">Motivo da Recusa:</p>
               <p className="text-gray-700 dark:text-zinc-300 text-sm font-medium leading-relaxed">
                 Termos que violam nossa <span className="font-black text-red-600 dark:text-red-500">Política de Conduta e Linguagem Imprópria</span>. 
               </p>
             </div>

             <p className="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed mb-10 max-w-xs font-medium">
               Mantenha o ambiente construtivo. Não permitimos ofensas ou palavras de baixo calão.
             </p>

             <div className="flex flex-col sm:flex-row gap-4 w-full">
                <button 
                  onClick={() => setShowOffensiveAlert(false)} 
                  className="flex-[1.5] py-4 md:py-5 bg-gray-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-[24px] font-black text-[10px] uppercase tracking-[0.2em] hover:opacity-90 transition-all shadow-lg active:scale-95"
                >
                  Revisar Texto
                </button>
                <button 
                  onClick={() => setShowOffensiveAlert(false)} 
                  className="flex-grow py-4 md:py-5 bg-white dark:bg-zinc-800 text-gray-400 dark:text-zinc-500 border border-gray-100 dark:border-zinc-700 rounded-[24px] font-black text-[10px] uppercase tracking-[0.2em] hover:bg-gray-50 dark:hover:bg-zinc-700 transition-all active:scale-95"
                >
                  Entendido
                </button>
             </div>
          </div>
        </div>
      )}

      {/* Delete/Mod Reason Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-emerald-950/40 backdrop-blur-sm animate-in fade-in" onClick={() => setShowDeleteModal(null)}></div>
          <div className="bg-white dark:bg-zinc-900 rounded-[40px] p-10 max-w-md w-full shadow-2xl relative z-10 animate-in zoom-in-95">
             <h3 className="text-xl font-black text-gray-900 dark:text-white mb-2">Excluir Postagem</h3>
             <p className="text-sm text-gray-500 mb-8">Defina o motivo para notificar o usuário.</p>
             <select 
              value={modReason} 
              onChange={e => setModReason(e.target.value)}
              className="w-full p-4 bg-gray-50 dark:bg-zinc-800 border-none rounded-2xl text-xs font-bold mb-8 outline-none focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900"
             >
                <option value="">Selecione um motivo...</option>
                <option value="Linguagem Ofensiva">Linguagem Ofensiva</option>
                <option value="Spam / Conteúdo Irrelevante">Spam / Conteúdo Irrelevante</option>
                <option value="Informação Falsa">Informação Falsa</option>
             </select>
             <div className="flex gap-4">
                <button onClick={() => setShowDeleteModal(null)} className="flex-grow py-4 rounded-2xl text-xs font-black text-gray-400 uppercase">Cancelar</button>
                <button 
                  onClick={confirmDelete}
                  disabled={!modReason}
                  className="flex-[2] py-4 bg-red-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-600 transition-all disabled:opacity-30"
                >
                  Confirmar Exclusão
                </button>
             </div>
          </div>
        </div>
      )}

      {/* Ban User Modal */}
      {showBanModal && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-red-950/40 backdrop-blur-sm animate-in fade-in" onClick={() => setShowBanModal(null)}></div>
          <div className="bg-white dark:bg-zinc-900 rounded-[40px] p-10 max-w-md w-full shadow-2xl relative z-10 animate-in zoom-in-95">
             <h3 className="text-xl font-black text-red-600 mb-2">Inativar Usuário</h3>
             <p className="text-sm text-gray-500 mb-8">Esta ação é imediata e bloqueia o acesso do colaborador.</p>
             <textarea 
              value={modReason} 
              onChange={e => setModReason(e.target.value)}
              placeholder="Descreva a violação de conduta..."
              className="w-full p-6 bg-gray-50 dark:bg-zinc-800 border-none rounded-2xl text-xs font-medium mb-8 outline-none focus:ring-2 focus:ring-red-100 dark:focus:ring-red-900 h-32 resize-none dark:text-white"
             />
             <div className="flex gap-4">
                <button onClick={() => setShowBanModal(null)} className="flex-grow py-4 rounded-2xl text-xs font-black text-gray-400 uppercase">Voltar</button>
                <button 
                  onClick={confirmBan}
                  disabled={!modReason}
                  className="flex-[2] py-4 bg-red-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-700 transition-all disabled:opacity-30"
                >
                  Efetuar Bloqueio
                </button>
             </div>
          </div>
        </div>
      )}

      {/* Repost Modal */}
      {showRepostModal && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-emerald-950/40 backdrop-blur-sm animate-in fade-in" onClick={() => setShowRepostModal(null)}></div>
          <div className="bg-white dark:bg-zinc-900 rounded-[40px] p-10 max-w-xl w-full shadow-2xl relative z-10 animate-in zoom-in-95 max-h-[90vh] overflow-y-auto custom-scrollbar">
             <h3 className="text-xl font-black text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                <i className="fa-solid fa-repeat text-emerald-500"></i> Repostar Conteúdo
             </h3>
             <textarea 
              value={repostComment} 
              onChange={e => setRepostComment(e.target.value)}
              placeholder="Adicione um comentário ao repost (opcional)..."
              className="w-full p-6 bg-gray-50 dark:bg-zinc-800 border-none rounded-2xl text-xs font-medium mb-6 outline-none focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900 h-24 resize-none dark:text-white"
             />
             <div className="p-6 bg-gray-50 dark:bg-zinc-800/50 rounded-3xl border border-gray-100 dark:border-zinc-800 opacity-60 mb-8">
                <p className="text-[10px] font-black text-emerald-600 mb-1 uppercase">Original: {showRepostModal.author}</p>
                <p className="text-xs font-medium text-gray-600 dark:text-zinc-400 line-clamp-2">{showRepostModal.content || showRepostModal.title}</p>
             </div>
             <div className="flex gap-4">
                <button onClick={() => setShowRepostModal(null)} className="flex-grow py-4 rounded-2xl text-xs font-black text-gray-400 uppercase">Cancelar</button>
                <button 
                  onClick={handleRepost}
                  className="flex-[2] py-4 bg-emerald-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-700 transition-all"
                >
                  Repostar Agora
                </button>
             </div>
          </div>
        </div>
      )}

      {/* Main Feed Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-[32px] border border-[#EAECEF] dark:border-zinc-800 flex flex-col sm:flex-row gap-6 shadow-sm items-center">
             <div className="w-12 h-12 rounded-2xl overflow-hidden shrink-0 shadow-inner border border-emerald-100 dark:border-zinc-700">
               <img src={currentUser.avatar} className="w-full h-full object-cover" alt="JP" />
             </div>
             <button 
              onClick={() => setShowModal(true)}
              className="flex-grow text-left px-8 py-4 bg-gray-50 dark:bg-zinc-800 hover:bg-emerald-50/50 dark:hover:bg-zinc-700 rounded-2xl text-gray-400 dark:text-zinc-500 font-bold text-sm transition-all border border-transparent hover:border-emerald-100 dark:hover:border-emerald-900"
             >
               No que você está pensando, {currentUser.name}?
             </button>
          </div>

          <div className="space-y-10">
            {discussions.map((post) => (
              <div key={post.id} className="bg-white dark:bg-zinc-900 rounded-[40px] border border-[#EAECEF] dark:border-zinc-800 hover:shadow-2xl transition-all group overflow-hidden animate-in fade-in">
                <div className="p-8 pb-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-[18px] overflow-hidden border border-emerald-100 dark:border-zinc-700 shadow-sm">
                      <img src={avatars[post.author] || avatars['Carlos Alberto']} className="w-full h-full object-cover" alt={post.author} />
                    </div>
                    <div>
                      <h4 className="text-base font-black text-gray-800 dark:text-white leading-tight">{post.author}</h4>
                      <p className="text-[10px] text-gray-400 dark:text-zinc-500 font-bold uppercase tracking-widest mt-1">{post.role} • {post.time}</p>
                    </div>
                  </div>
                  <div className="relative">
                    <button 
                      onClick={() => setActiveMenuId(activeMenuId === post.id ? null : post.id)}
                      className="w-10 h-10 rounded-xl hover:bg-gray-50 dark:hover:bg-zinc-800 text-gray-400 dark:text-zinc-500 flex items-center justify-center transition-all"
                    >
                      <i className="fa-solid fa-ellipsis-vertical"></i>
                    </button>
                    {activeMenuId === post.id && (
                      <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-gray-50 dark:border-zinc-800 py-2 z-20 animate-in fade-in zoom-in-95 duration-200">
                        {currentUser.role === 'Administrador Master' && (
                          <>
                            <button onClick={() => setShowDeleteModal(post.id)} className="w-full flex items-center gap-3 px-6 py-3 text-xs font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                              <i className="fa-solid fa-trash-can"></i> Excluir Post
                            </button>
                            {post.authorId !== currentUser.id && (
                              <button onClick={() => setShowBanModal(post.author)} className="w-full flex items-center gap-3 px-6 py-3 text-xs font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                                <i className="fa-solid fa-user-slash"></i> Inativar Usuário
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="px-8 pb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400`}>
                      {post.category}
                    </span>
                    <h3 className="text-lg font-black text-gray-800 dark:text-white leading-snug">{post.title}</h3>
                  </div>

                  {post.isRepost && (
                    <div className="mb-6 p-6 bg-gray-50 dark:bg-zinc-800/50 rounded-[32px] border border-gray-100 dark:border-zinc-800">
                       <p className="text-xs font-black text-emerald-600 dark:text-emerald-400 mb-4 flex items-center gap-2">
                          <i className="fa-solid fa-repeat"></i> Repostado com comentário
                       </p>
                       <p className="text-sm text-gray-800 dark:text-white font-bold mb-6">"{post.repostComment}"</p>
                       <div className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800 flex gap-4 opacity-80">
                          <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-gray-50 dark:border-zinc-800">
                             <img src={avatars[post.originalPost!.author] || avatars['Carlos Alberto']} className="w-full h-full object-cover" alt="Orig" />
                          </div>
                          <div>
                             <p className="text-[10px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-widest">{post.originalPost?.author}</p>
                             <p className="text-xs text-gray-500 dark:text-zinc-400 line-clamp-1">{post.originalPost?.content || post.originalPost?.title}</p>
                          </div>
                       </div>
                    </div>
                  )}

                  {!post.isRepost && (
                    <>
                      <p className="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed font-medium mb-6">{post.content}</p>
                      {post.image && (
                        <div className="rounded-[32px] overflow-hidden border border-gray-50 dark:border-zinc-800 mb-6 shadow-sm">
                           <img src={post.image} className="w-full h-auto object-cover max-h-[500px]" alt="Media" />
                        </div>
                      )}
                    </>
                  )}
                </div>

                <div className="px-8 py-6 bg-gray-50/50 dark:bg-zinc-800/20 border-t border-gray-50 dark:border-zinc-800 flex flex-col gap-6">
                  <div className="flex items-center gap-8 text-gray-400 dark:text-zinc-500">
                    <button onClick={() => handleLike(post.id)} className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest hover:text-red-500 transition-colors">
                      <i className="fa-solid fa-heart"></i> {post.likes}
                    </button>
                    <button className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest hover:text-[#10B981] transition-colors">
                      <i className="fa-solid fa-comment"></i> {post.comments.length}
                    </button>
                    <button 
                      onClick={() => setShowRepostModal(post)}
                      className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest hover:text-emerald-500 transition-colors"
                    >
                      <i className="fa-solid fa-repeat"></i> Repostar
                    </button>
                  </div>

                  {post.comments.length > 0 && (
                    <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-zinc-800">
                       {post.comments.map(c => (
                         <div key={c.id} className="flex gap-3">
                           <div className="w-9 h-9 rounded-xl overflow-hidden border border-gray-100 dark:border-zinc-800 shrink-0">
                             <img src={c.avatar} className="w-full h-full object-cover" alt={c.author} />
                           </div>
                           <div className="bg-white dark:bg-zinc-900 px-5 py-4 rounded-[20px] border border-gray-50 dark:border-zinc-800 shadow-sm flex-grow">
                              <p className="text-[11px] font-black text-gray-800 dark:text-white mb-1">{c.author} • <span className="text-gray-300 dark:text-zinc-600 font-bold uppercase">{c.time}</span></p>
                              <p className="text-xs text-gray-500 dark:text-zinc-400 font-medium">{c.text}</p>
                           </div>
                         </div>
                       ))}
                    </div>
                  )}

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-2xl overflow-hidden shrink-0 shadow-sm">
                      <img src={currentUser.avatar} className="w-full h-full object-cover" alt="Me" />
                    </div>
                    <div className="relative flex-grow">
                      <input 
                        type="text" 
                        placeholder="Escreva um comentário..." 
                        className="w-full bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-[18px] px-5 py-3 text-xs font-medium outline-none focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900 transition-all pr-12 shadow-sm dark:text-white" 
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            handleAddComment(post.id, (e.target as HTMLInputElement).value);
                            (e.target as HTMLInputElement).value = '';
                          }
                        }}
                      />
                      <button 
                        onClick={(e) => {
                          const input = (e.currentTarget.previousSibling as HTMLInputElement);
                          handleAddComment(post.id, input.value);
                          input.value = '';
                        }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-emerald-500 hover:text-emerald-600 transition-transform p-1"
                      >
                        <i className="fa-solid fa-paper-plane text-sm"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white dark:bg-zinc-900 rounded-[40px] border border-[#EAECEF] dark:border-zinc-800 p-10 shadow-sm text-center">
             <button onClick={() => setShowModal(true)} className="w-full bg-[#10B981] text-white py-5 rounded-[24px] font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-emerald-100 hover:bg-[#059669] transition-all mb-10">Nova Discussão</button>
             <h3 className="text-[10px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-[0.3em] mb-8 italic">Métricas da Comunidade</h3>
             <div className="grid grid-cols-2 gap-4">
                <div className="p-6 bg-gray-50 dark:bg-zinc-800 rounded-[28px]">
                   <p className="text-lg font-black text-gray-800 dark:text-white">1.2k</p>
                   <p className="text-[9px] font-bold text-gray-400 dark:text-zinc-500 uppercase">Posts</p>
                </div>
                <div className="p-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-[28px]">
                   <p className="text-lg font-black text-emerald-600 dark:text-emerald-400">340</p>
                   <p className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400 uppercase">Hoje</p>
                </div>
             </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-emerald-950/40 backdrop-blur-md" onClick={() => setShowModal(false)}></div>
          <div className="bg-white dark:bg-zinc-900 rounded-[48px] w-full max-w-2xl shadow-2xl relative z-10 animate-in zoom-in-95 p-12">
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-2xl font-black text-gray-800 dark:text-white tracking-tight">Nova Postagem</h3>
                <button onClick={() => setShowModal(false)} className="w-12 h-12 rounded-2xl hover:bg-gray-50 dark:hover:bg-zinc-800 text-gray-400 dark:text-zinc-500 flex items-center justify-center transition-all">
                  <i className="fa-solid fa-xmark text-xl"></i>
                </button>
              </div>
              <div className="space-y-8">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-[0.2em] mb-3">Título</label>
                  <input type="text" value={newPostContent.title} onChange={e => setNewPostContent({...newPostContent, title: e.target.value})} className="w-full px-8 py-5 bg-gray-50 dark:bg-zinc-800 border-none rounded-[24px] text-sm font-bold outline-none dark:text-white" placeholder="Ex: Dica de Manutenção..." />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-[0.2em] mb-3">Conteúdo</label>
                  <textarea rows={5} value={newPostContent.content} onChange={e => setNewPostContent({...newPostContent, content: e.target.value})} className="w-full px-8 py-6 bg-gray-50 dark:bg-zinc-800 border-none rounded-[32px] text-sm font-medium outline-none resize-none dark:text-white" placeholder="Compartilhe com a comunidade..." />
                </div>
              </div>
              <div className="flex items-center justify-end gap-6 mt-12">
                <button onClick={() => setShowModal(false)} className="px-10 py-5 rounded-[24px] text-xs font-black text-gray-400 uppercase tracking-widest">Cancelar</button>
                <button onClick={handleSavePost} className="bg-[#10B981] text-white px-12 py-5 rounded-[24px] font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-[#059669] transition-all">Publicar</button>
              </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommunityPage;
