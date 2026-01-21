
import React, { useState, useEffect } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Page, Course, Notification } from './types';
import Header from './components/Header';
import Breadcrumbs from './components/Breadcrumbs';
import Dashboard from './pages/Dashboard';
import AdminSettings from './pages/AdminSettings';
import UnitsAdmin from './pages/UnitsAdmin';
import UsersAdmin from './pages/UsersAdmin';
import SecurityPage from './pages/SecurityPage';
import RankingPage from './pages/RankingPage';
import CommunityPage from './pages/CommunityPage';
import ProfilePage from './pages/ProfilePage';
import TrilhasPage from './pages/TrilhasPage';
import LearningPage from './pages/LearningPage';
import LoginPage from './pages/LoginPage';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('inicio');
  const [currentParams, setCurrentParams] = useState<any>(null); // State to hold navigation params
  const [learningCourse, setLearningCourse] = useState<Course | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
  });
  
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const [banReason, setBanReason] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: '1', type: 'system', title: 'Bem-vindo!', message: 'Explore as novas trilhas de carreira.', time: 'Há 1 dia', read: false }
  ]);

  const [savedIds, setSavedIds] = useState<string[]>(['c1', 't1']);
  const [likedIds, setLikedIds] = useState<string[]>(['c1']);

  const toggleSave = (id: string) => {
    setSavedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleLike = (id: string) => {
    setLikedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const addNotification = (notif: Omit<Notification, 'id' | 'time' | 'read'>) => {
    const newNotif: Notification = {
      ...notif,
      id: Date.now().toString(),
      time: 'Agora mesmo',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const handleBanUser = (reason: string) => {
    setBanReason(reason);
    setCurrentPage('banned');
  };

  const handleLogin = (email: string) => {
    if (email === 'ban@unimobin.com') {
      handleBanUser("Violação persistente dos termos de uso e linguagem imprópria na comunidade.");
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(true);
      setCurrentPage('inicio');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setBanReason(null);
    setCurrentPage('inicio');
    setIsSidebarOpen(false);
  };

  const handleNavigate = (page: Page, params?: any) => {
    if (currentPage === 'banned') return;
    if (page === 'learning' && params?.course) {
      setLearningCourse(params.course);
    }
    setCurrentParams(params); // Store params
    setCurrentPage(page);
    setIsSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} theme={theme} onToggleTheme={toggleTheme} />;
  }

  // Sidebar specific menu items
  const sidebarItems = [
    { id: 'inicio', label: 'Início', icon: 'fa-house' },
    { id: 'trilhas', label: 'Catálogo', icon: 'fa-book-open' }, // Renamed for consistency
    { id: 'comunidade', label: 'Comunidade', icon: 'fa-comments' },
    { id: 'ranking', label: 'Ranking', icon: 'fa-trophy' },
    { id: 'perfil', label: 'Meu Perfil', icon: 'fa-user' },
    { id: 'configuracoes', label: 'Painel Admin', icon: 'fa-sliders' },
  ];

  const renderContent = () => {
    if (currentPage === 'banned') {
      return (
        <div className="fixed inset-0 bg-white dark:bg-black z-[9999] flex items-center justify-center p-6 animate-in fade-in">
           <div className="max-w-md w-full text-center">
              <div className="w-24 h-24 bg-red-50 dark:bg-red-950/20 text-red-500 rounded-[32px] flex items-center justify-center text-4xl mx-auto mb-8 shadow-xl border border-red-100 dark:border-red-900/50">
                <i className="fa-solid fa-user-slash"></i>
              </div>
              <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">Acesso Bloqueado</h1>
              <div className="bg-gray-50 dark:bg-zinc-900 p-8 rounded-[32px] border border-gray-100 dark:border-zinc-800 mb-8">
                <p className="text-sm text-gray-400 font-bold uppercase tracking-widest mb-2">Motivo da Inativação:</p>
                <p className="text-gray-700 dark:text-zinc-300 font-medium leading-relaxed italic">"{banReason}"</p>
              </div>
              <p className="text-sm text-gray-500 mb-10">Se você acredita que isso foi um erro, entre em contato com o RH da sua unidade.</p>
              <button 
                onClick={handleLogout}
                className="w-full py-5 bg-[#06C0BA] text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-[#008F8A] transition-all"
              >
                Voltar para o Login
              </button>
           </div>
        </div>
      );
    }

    switch (currentPage) {
      case 'home':
      case 'inicio':
        return <Dashboard onNavigate={handleNavigate} savedIds={savedIds} likedIds={likedIds} onToggleSave={toggleSave} onToggleLike={toggleLike} />;
      case 'trilhas':
        return (
          <TrilhasPage 
            onNavigate={handleNavigate} 
            savedIds={savedIds} 
            likedIds={likedIds} 
            onToggleSave={toggleSave} 
            onToggleLike={toggleLike}
            initialTab={currentParams?.tab} // Pass the tab param
          />
        );
      case 'learning':
        return learningCourse ? <LearningPage course={learningCourse} onNavigate={handleNavigate} /> : null;
      case 'perfil':
        return (
          <>
            <Breadcrumbs items={[{ label: 'Meu Perfil' }]} onNavigate={handleNavigate} />
            <ProfilePage savedIds={savedIds} onToggleSave={toggleSave} />
          </>
        );
      case 'comunidade':
        return (
          <>
            <Breadcrumbs items={[{ label: 'Comunidade' }]} onNavigate={handleNavigate} />
            <CommunityPage onAddNotification={addNotification} onBanUser={handleBanUser} />
          </>
        );
      case 'ranking':
        return (
          <>
            <Breadcrumbs items={[{ label: 'Ranking & Engajamento' }]} onNavigate={handleNavigate} />
            <RankingPage />
          </>
        );
      case 'configuracoes':
        return (
          <>
            <Breadcrumbs items={[{ label: 'Configurações' }]} onNavigate={handleNavigate} />
            <AdminSettings />
          </>
        );
      case 'seguranca':
        return (
          <>
            <Breadcrumbs items={[{ label: 'Segurança' }]} onNavigate={handleNavigate} />
            <SecurityPage onNavigate={handleNavigate} />
          </>
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400 italic">
            <i className="fa-solid fa-compass text-4xl mb-4"></i>
            <p>Em breve: Módulo de {currentPage.charAt(0).toUpperCase() + currentPage.slice(1)}</p>
            <button onClick={() => handleNavigate('inicio')} className="mt-4 text-[#06C0BA] font-bold hover:underline">Voltar ao Início</button>
          </div>
        );
    }
  };

  const isFullWidthPage = currentPage === 'inicio' || currentPage === 'home' || currentPage === 'trilhas' || currentPage === 'learning';

  return (
    <div className={`min-h-screen flex flex-col selection:bg-emerald-100 selection:text-emerald-900 bg-[#F8FAFC] dark:bg-black transition-colors duration-300`}>
      {currentPage !== 'banned' && (
        <>
          <Header 
            currentPage={currentPage} 
            onNavigate={handleNavigate} 
            notifications={notifications}
            onMarkAsRead={() => setNotifications(prev => prev.map(n => ({...n, read: true})))}
            onLogout={handleLogout}
            onOpenSidebar={() => setIsSidebarOpen(true)}
            theme={theme}
            onToggleTheme={toggleTheme}
          />

          {isSidebarOpen && (
            <>
              <div 
                className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] animate-in fade-in"
                onClick={() => setIsSidebarOpen(false)}
              ></div>
              <div className="fixed left-0 top-0 bottom-0 w-[280px] bg-white dark:bg-zinc-900 z-[110] shadow-2xl animate-in slide-in-from-left duration-300 flex flex-col p-6">
                <div className="flex items-center justify-between mb-10">
                  <img src="https://unimobin.com.br/brand/logo.png" alt="UniMobin" className="h-7 dark:brightness-200" />
                  <button onClick={() => setIsSidebarOpen(false)} className="text-gray-400 hover:text-emerald-500">
                    <i className="fa-solid fa-xmark text-xl"></i>
                  </button>
                </div>
                <div className="flex-grow space-y-2">
                  {sidebarItems.map(item => (
                    <button
                      key={item.id}
                      onClick={() => handleNavigate(item.id as Page)}
                      className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all font-bold text-sm ${
                        currentPage === item.id || (item.id === 'inicio' && currentPage === 'home')
                        ? 'bg-emerald-50 dark:bg-emerald-900/20 text-[#06C0BA] dark:text-[#06C0BA]'
                        : 'text-gray-500 dark:text-zinc-400 hover:bg-gray-50 dark:hover:bg-zinc-800'
                      }`}
                    >
                      <i className={`fa-solid ${item.icon} text-lg`}></i>
                      {item.label}
                    </button>
                  ))}
                </div>
                <button 
                  onClick={handleLogout}
                  className="mt-auto w-full flex items-center gap-4 p-4 rounded-2xl text-red-500 font-bold text-sm hover:bg-red-50 dark:hover:bg-red-950/20 transition-all"
                >
                  <i className="fa-solid fa-power-off text-lg"></i>
                  Sair da Conta
                </button>
              </div>
            </>
          )}

          <div className="lg:hidden fixed bottom-0 left-0 right-0 h-20 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl border-t border-[#EAECEF] dark:border-zinc-800 z-[50] px-4 flex items-center justify-around shadow-[0_-8px_24px_rgba(0,0,0,0.05)]">
            {[
              { id: 'inicio', icon: 'fa-house' },
              { id: 'trilhas', icon: 'fa-book-open' }, // Changed icon to book for catalog
              { id: 'comunidade', icon: 'fa-comments' },
              { id: 'ranking', icon: 'fa-trophy' },
              { id: 'perfil', icon: 'fa-user' },
            ].map((item) => {
              const active = currentPage === item.id || (item.id === 'inicio' && currentPage === 'home');
              return (
                <button 
                  key={item.id}
                  onClick={() => handleNavigate(item.id as Page)}
                  className={`flex flex-col items-center justify-center w-14 h-14 rounded-2xl transition-all ${
                    active ? 'bg-emerald-50 dark:bg-emerald-900/20 text-[#06C0BA] dark:text-[#06C0BA]' : 'text-gray-400 dark:text-zinc-500'
                  }`}
                >
                  <i className={`fa-solid ${item.icon} text-xl`}></i>
                </button>
              );
            })}
          </div>
        </>
      )}
      
      <main className={`flex-grow ${currentPage === 'banned' ? '' : isFullWidthPage ? 'pt-16 pb-24 lg:pb-16' : 'pt-20 pb-24 lg:pb-16'} ${isFullWidthPage ? '' : 'px-4 sm:px-8'}`}>
        <div className={`${isFullWidthPage ? 'w-full' : 'max-w-[1280px] mx-auto'} h-full`}>
          {renderContent()}
        </div>
      </main>

      {currentPage !== 'banned' && (
        <footer className="hidden lg:block py-8 bg-white dark:bg-zinc-900 border-t border-[#EAECEF] dark:border-zinc-800 text-center">
          <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-between px-8 gap-4">
            <div className="flex items-center gap-2">
              <img src="https://unimobin.com.br/favicon.ico" alt="U" className="w-5 h-5 dark:brightness-200" />
              <span className="text-sm font-bold text-gray-700 dark:text-zinc-400 uppercase tracking-tighter">UniMobin Prototype</span>
            </div>
            <p className="text-xs text-gray-400 dark:text-zinc-500 font-medium">© 2026 UniMobin - Criado e desenvolvido por João Paulo.</p>
          </div>
        </footer>
      )}
      <SpeedInsights />
    </div>
  );
};

export default App;
