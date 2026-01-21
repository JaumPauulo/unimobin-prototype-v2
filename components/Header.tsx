
import React, { useState } from 'react';
import { Page, Notification } from '../types';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page, params?: any) => void;
  notifications: Notification[];
  onMarkAsRead: () => void;
  onLogout: () => void;
  onOpenSidebar: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  currentPage, 
  onNavigate, 
  notifications, 
  onMarkAsRead, 
  onLogout, 
  onOpenSidebar,
  theme,
  onToggleTheme
}) => {
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [catalogDropdownOpen, setCatalogDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const menuItems = [
    { id: 'inicio', label: 'Início', icon: 'fa-house' },
    { 
      id: 'catalogo', 
      label: 'Catálogo', 
      icon: 'fa-book-open',
      subItems: [
        { id: 'trilhas_sub', label: 'Trilhas de Carreira', icon: 'fa-route', page: 'trilhas', params: { tab: 'trilhas' } },
        { id: 'cursos_sub', label: 'Cursos Livres', icon: 'fa-graduation-cap', page: 'trilhas', params: { tab: 'cursos' } }
      ]
    },
    { id: 'comunidade', label: 'Comunidade', icon: 'fa-comments' },
    { id: 'ranking', label: 'Ranking', icon: 'fa-trophy' },
    { id: 'configuracoes', label: 'Configurações', icon: 'fa-sliders' },
  ];

  const userProfile = {
    name: 'João Paulo',
    role: 'Desenvolvedor',
    sector: 'Unimobin',
    avatar: 'https://avatars.githubusercontent.com/u/105255303?v=4'
  };

  const isActive = (id: string) => {
    if (id === 'inicio' && (currentPage === 'home' || currentPage === 'inicio')) return true;
    if (id === 'catalogo' && currentPage === 'trilhas') return true;
    return currentPage === id;
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-zinc-900 border-b border-[#EAECEF] dark:border-zinc-800 z-[60] transition-colors duration-300">
      <div className="w-full max-w-[1600px] mx-auto h-full flex items-center justify-between px-6 md:px-10">
        <div className="flex items-center gap-2 sm:gap-4">
          <button 
            onClick={onOpenSidebar}
            className="lg:hidden w-10 h-10 flex items-center justify-center text-gray-500 dark:text-zinc-400 hover:text-[#06C0BA] hover:bg-emerald-50 dark:hover:bg-zinc-800 rounded-xl transition-all"
          >
            <i className="fa-solid fa-bars-staggered text-lg"></i>
          </button>
          <div 
            className="flex items-center cursor-pointer select-none group"
            onClick={() => onNavigate('inicio')}
          >
            <img src="https://unimobin.com.br/brand/logo.png" alt="UniMobin" className="h-6 sm:h-8 transition-transform group-hover:scale-105 dark:brightness-200" />
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-1 h-full">
          {menuItems.map((item) => {
            if (item.subItems) {
              return (
                <div key={item.id} className="relative h-full flex items-center">
                  <button
                    onClick={() => setCatalogDropdownOpen(!catalogDropdownOpen)}
                    className={`flex items-center gap-2 h-10 px-4 rounded-xl transition-all font-semibold text-xs uppercase tracking-wider ${
                      isActive(item.id) || catalogDropdownOpen
                      ? 'bg-emerald-50 dark:bg-emerald-900/20 text-[#06C0BA]' 
                      : 'text-gray-500 dark:text-zinc-400 hover:text-[#06C0BA] hover:bg-emerald-50/50 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <i className={`fa-solid ${item.icon} text-[14px]`}></i>
                    {item.label}
                    <i className={`fa-solid fa-chevron-down text-[10px] ml-1 transition-transform ${catalogDropdownOpen ? 'rotate-180' : ''}`}></i>
                  </button>
                  
                  {catalogDropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setCatalogDropdownOpen(false)}></div>
                      <div className="absolute top-[60px] left-0 w-56 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-gray-100 dark:border-zinc-800 p-2 animate-in fade-in slide-in-from-top-2 duration-200 z-20">
                        {item.subItems.map(sub => (
                          <button
                            key={sub.id}
                            onClick={() => {
                              onNavigate(sub.page as Page, sub.params);
                              setCatalogDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-emerald-50 dark:hover:bg-zinc-800 transition-colors text-left group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-zinc-800 text-[#06C0BA] flex items-center justify-center group-hover:bg-[#06C0BA] group-hover:text-white transition-all">
                               <i className={`fa-solid ${sub.icon} text-xs`}></i>
                            </div>
                            <span className="text-xs font-bold text-gray-700 dark:text-zinc-300 group-hover:text-[#06C0BA]">{sub.label}</span>
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              );
            }

            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as Page)}
                className={`flex items-center gap-2 h-10 px-4 rounded-xl transition-all font-semibold text-xs uppercase tracking-wider ${
                  isActive(item.id)
                  ? 'bg-emerald-50 dark:bg-emerald-900/20 text-[#06C0BA]' 
                  : 'text-gray-500 dark:text-zinc-400 hover:text-[#06C0BA] hover:bg-emerald-50/50 dark:hover:bg-zinc-800'
                }`}
              >
                <i className={`fa-solid ${item.icon} text-[14px]`}></i>
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          {/* BOTÃO NOTIFICAÇÕES REINSTAURADO */}
          <div className="relative">
            <button 
              onClick={() => { setNotifOpen(!notifOpen); if(!notifOpen) onMarkAsRead(); }}
              className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all relative ${notifOpen ? 'bg-emerald-50 dark:bg-zinc-800 text-[#06C0BA]' : 'text-gray-400 hover:bg-gray-50 dark:hover:bg-zinc-800'}`}
            >
              <i className="fa-solid fa-bell text-lg"></i>
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-4 h-4 bg-red-500 text-white text-[9px] font-black flex items-center justify-center rounded-full border-2 border-white dark:border-zinc-900 animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setNotifOpen(false)}></div>
                <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-zinc-800 z-20 overflow-hidden animate-in fade-in slide-in-from-top-2">
                   <div className="px-5 py-4 border-b border-gray-50 dark:border-zinc-800 flex justify-between items-center">
                      <h3 className="text-xs font-black text-gray-800 dark:text-white uppercase tracking-widest">Notificações</h3>
                      <span className="text-[10px] font-bold text-gray-400">{unreadCount} novas</span>
                   </div>
                   <div className="max-h-[360px] overflow-y-auto custom-scrollbar">
                      {notifications.length > 0 ? notifications.map(n => (
                        <div key={n.id} className={`px-5 py-4 border-b border-gray-50 dark:border-zinc-800 last:border-0 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer ${!n.read ? 'bg-emerald-50/30 dark:bg-emerald-950/10' : ''}`}>
                           <div className="flex gap-4">
                              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${n.type === 'system' ? 'bg-blue-50 text-blue-500' : n.type === 'moderation' ? 'bg-red-50 text-red-500' : 'bg-emerald-50 text-[#06C0BA]'}`}>
                                 <i className={`fa-solid ${n.type === 'system' ? 'fa-circle-info' : n.type === 'moderation' ? 'fa-shield-halved' : 'fa-users-line'} text-xs`}></i>
                              </div>
                              <div className="flex-grow">
                                 <p className="text-[11px] font-black text-gray-800 dark:text-white mb-0.5">{n.title}</p>
                                 <p className="text-[10px] text-gray-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">{n.message}</p>
                                 <p className="text-[8px] font-bold text-gray-300 dark:text-zinc-600 uppercase mt-2">{n.time}</p>
                              </div>
                           </div>
                        </div>
                      )) : (
                        <div className="p-10 text-center">
                           <i className="fa-solid fa-bell-slash text-2xl text-gray-100 dark:text-zinc-800 mb-3"></i>
                           <p className="text-[10px] font-bold text-gray-400 uppercase">Tudo limpo por aqui!</p>
                        </div>
                      )}
                   </div>
                </div>
              </>
            )}
          </div>

          <button 
            onClick={onToggleTheme}
            className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-[#06C0BA] hover:bg-emerald-50 dark:hover:bg-zinc-800 rounded-xl transition-all"
            title={theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}
          >
            <i className={`fa-solid ${theme === 'light' ? 'fa-moon' : 'fa-sun'} text-lg`}></i>
          </button>

          <div className="relative ml-2">
            <button 
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              className="w-10 h-10 rounded-xl overflow-hidden border-2 border-emerald-100 dark:border-zinc-800 shadow-sm hover:scale-105 transition-all"
            >
              <img src={userProfile.avatar} className="w-full h-full object-cover" alt="User Profile" />
            </button>

            {userDropdownOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setUserDropdownOpen(false)}></div>
                <div className="absolute right-0 mt-3 w-64 bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-zinc-800 z-20 py-2 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-5 py-4 border-b border-gray-50 dark:border-zinc-800 mb-1 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-emerald-100 dark:border-zinc-700 shadow-sm">
                      <img src={userProfile.avatar} className="w-full h-full object-cover" alt={userProfile.name} />
                    </div>
                    <div>
                      <p className="font-bold text-[#1E293B] dark:text-white text-sm leading-none">{userProfile.name}</p>
                      <p className="text-[10px] text-[#06C0BA] font-black uppercase tracking-widest mt-1.5">{userProfile.role}</p>
                    </div>
                  </div>
                  
                  <div className="py-1">
                    <button 
                      onClick={() => { onNavigate('perfil', { tab: 'perfil' }); setUserDropdownOpen(false); }}
                      className="w-full flex items-center gap-3 px-5 py-2.5 text-xs font-bold text-gray-600 dark:text-zinc-400 hover:bg-emerald-50 dark:hover:bg-zinc-800 hover:text-[#06C0BA] transition-colors"
                    >
                      <i className="fa-regular fa-user text-sm"></i> Perfil
                    </button>
                    <button 
                      onClick={() => { onNavigate('perfil', { tab: 'cursos' }); setUserDropdownOpen(false); }}
                      className="w-full flex items-center gap-3 px-5 py-2.5 text-xs font-bold text-gray-600 dark:text-zinc-400 hover:bg-emerald-50 dark:hover:bg-zinc-800 hover:text-[#06C0BA] transition-colors"
                    >
                      <i className="fa-solid fa-graduation-cap text-sm"></i> Meus Cursos
                    </button>
                    <button 
                      onClick={() => { onNavigate('seguranca'); setUserDropdownOpen(false); }}
                      className="w-full flex items-center gap-3 px-5 py-2.5 text-xs font-bold text-gray-600 dark:text-zinc-400 hover:bg-emerald-50 dark:hover:bg-zinc-800 hover:text-[#06C0BA] transition-colors"
                    >
                      <i className="fa-solid fa-shield-halved text-sm"></i> Segurança
                    </button>
                  </div>
                  <div className="mt-1 pt-1 border-t border-gray-50 dark:border-zinc-800">
                    <button 
                      onClick={onLogout}
                      className="w-full flex items-center gap-3 px-5 py-3 text-xs font-black text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    >
                      <i className="fa-solid fa-power-off text-sm"></i> Sair
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
