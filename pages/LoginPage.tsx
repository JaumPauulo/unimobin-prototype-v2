
import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: (email: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, theme, onToggleTheme }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      onLogin(email);
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 flex flex-col md:flex-row bg-gray-50 dark:bg-black overflow-hidden transition-colors duration-300">
      {/* LADO ESQUERDO */}
      <div className="hidden md:flex md:w-[45%] lg:w-[40%] bg-[#002e2c] dark:bg-black relative overflow-hidden flex-col justify-between p-16 lg:p-24 transition-colors duration-300 group">
        
        {/* Background Image Map - Mais ênfase */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://st2.depositphotos.com/31006582/47204/v/600/depositphotos_472044182-stock-illustration-dark-green-jerusalem-city-area.jpg" 
            className="w-full h-full object-cover opacity-60 mix-blend-normal scale-105 hover:scale-110 transition-transform duration-[20s]"
            alt="City Map Background" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#06C0BA]/80 to-[#008F8A]/90 mix-blend-multiply"></div>
        </div>

        {/* Decorative Shapes - Grid Removido */}
        <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-[#06C0BA]/30 rounded-full blur-3xl animate-pulse z-0"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-80 h-80 bg-[#008F8A]/30 rounded-full blur-3xl z-0"></div>
        
        <div className="relative z-10">
          {/* Logo Original da Marca - Tab Style */}
          <div className="mb-16 -ml-16 lg:-ml-24 flex animate-in slide-in-from-left duration-700">
             <div className="bg-white py-5 pr-10 pl-16 lg:pl-24 rounded-r-[50px] shadow-[0_20px_40px_rgba(0,0,0,0.2)] flex items-center">
                <img src="https://unimobin.com.br/brand/logo.png" alt="UniMobin" className="h-8 lg:h-10 w-auto" />
             </div>
          </div>

          <h1 className="text-4xl lg:text-5xl font-black text-white leading-tight mb-6 tracking-tighter drop-shadow-lg">
            Universidade <br /> 
            Corporativa de <br /> 
            Mobilidade
          </h1>
          <p className="text-emerald-50/90 text-sm font-medium leading-relaxed max-w-sm drop-shadow-md">
            Potencialize o desenvolvimento da sua equipe com trilhas de aprendizado inteligentes e gamificadas.
          </p>
        </div>

        <div className="relative z-10 space-y-6">
          {[
            { text: 'Trilhas estratégicas', icon: 'fa-route' },
            { text: 'Gamificação real', icon: 'fa-trophy' },
            { text: 'Comunidade ativa', icon: 'fa-users' }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 text-white animate-in slide-in-from-left duration-500 hover:translate-x-2 transition-transform cursor-default drop-shadow-md" style={{ animationDelay: `${i * 150}ms` }}>
               <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-sm">
                 <i className={`fa-solid ${item.icon} text-sm text-[#91FF00]`}></i>
               </div>
               <span className="text-sm font-bold tracking-wide">{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* LADO DIREITO */}
      <div className="flex-grow flex items-center justify-center p-6 bg-gray-50 dark:bg-black transition-colors duration-300 relative overflow-hidden">
        
        {/* Decorative Blob for Right Side */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#06C0BA]/5 rounded-full blur-3xl pointer-events-none"></div>

        {/* CARD CONTAINER - AGORA VERDE/TEAL */}
        <div className="w-full max-w-[500px] bg-[#003e3b] dark:bg-emerald-950 rounded-[40px] shadow-[0_30px_60px_-15px_rgba(0,143,138,0.3)] border border-[#008F8A] dark:border-emerald-900 p-8 sm:p-12 relative animate-in fade-in slide-in-from-bottom-8 duration-700">
          
          <div className="absolute top-8 right-8">
             <button 
                onClick={onToggleTheme}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#008F8A]/50 text-emerald-200 hover:text-white hover:bg-[#008F8A]/80 transition-all border border-[#008F8A]/50"
              >
                <i className={`fa-solid ${theme === 'light' ? 'fa-moon' : 'fa-sun'}`}></i>
              </button>
          </div>

          <div className="mb-10 text-center md:text-left mt-2">
             <div className="md:hidden flex justify-center mb-6">
                <div className="inline-block bg-white px-5 py-2 rounded-xl shadow-md">
                  <img src="https://unimobin.com.br/brand/logo.png" alt="UniMobin" className="h-6 w-auto" />
                </div>
             </div>
            <h2 className="text-3xl font-black text-white tracking-tight mb-2">Bem-vindo! 👋</h2>
            <p className="text-emerald-200/80 font-medium text-sm">Insira suas credenciais para acessar o portal.</p>
          </div>

          <button className="w-full flex items-center justify-center gap-3 bg-white text-gray-700 border border-transparent py-4 rounded-2xl font-bold text-xs mb-8 hover:bg-gray-50 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-sm">
             <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="G" />
             Entrar com Google Workspace
          </button>
          
          <div className="relative flex py-2 items-center mb-8">
            <div className="flex-grow border-t border-[#008F8A]"></div>
            <span className="flex-shrink-0 mx-4 text-emerald-200/60 text-[10px] uppercase font-bold tracking-widest">Ou via email</span>
            <div className="flex-grow border-t border-[#008F8A]"></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2 group">
              <label className="text-[10px] font-black text-emerald-200/70 uppercase tracking-widest ml-1 group-focus-within:text-white transition-colors">E-mail Corporativo</label>
              <div className="relative">
                <input 
                  type="email" 
                  required
                  placeholder="seu@email.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-6 py-4 pl-12 bg-[#00201F]/50 border border-[#008F8A] rounded-2xl outline-none focus:ring-2 focus:ring-[#06C0BA] focus:border-[#06C0BA] transition-all text-sm font-medium text-white placeholder-emerald-700/60"
                />
                <i className="fa-regular fa-envelope absolute left-5 top-1/2 -translate-y-1/2 text-[#06C0BA] group-focus-within:text-[#91FF00] transition-colors"></i>
              </div>
            </div>

            <div className="space-y-2 group">
              <label className="text-[10px] font-black text-emerald-200/70 uppercase tracking-widest ml-1 group-focus-within:text-white transition-colors">Senha de Acesso</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  required
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-6 py-4 pl-12 bg-[#00201F]/50 border border-[#008F8A] rounded-2xl outline-none focus:ring-2 focus:ring-[#06C0BA] focus:border-[#06C0BA] transition-all text-sm font-medium text-white placeholder-emerald-700/60"
                />
                <i className="fa-solid fa-lock absolute left-5 top-1/2 -translate-y-1/2 text-[#06C0BA] group-focus-within:text-[#91FF00] transition-colors"></i>
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-[#06C0BA] hover:text-[#91FF00] transition-colors"
                >
                  <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-[#008F8A] bg-[#00201F]/50 text-[#06C0BA] focus:ring-[#06C0BA] cursor-pointer" />
                <span className="text-xs font-bold text-emerald-200/70 group-hover:text-emerald-100 transition-colors">Manter conectado</span>
              </label>
              <a href="#" className="text-xs font-bold text-[#06C0BA] hover:text-[#91FF00] hover:underline transition-colors">Esqueceu a senha?</a>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-[#06C0BA] hover:bg-[#008F8A] text-white py-5 rounded-[20px] font-black text-xs uppercase tracking-[0.2em] shadow-lg shadow-[#008F8A]/50 transition-all active:scale-[0.98] disabled:opacity-70 mt-4 flex items-center justify-center gap-2 relative overflow-hidden group/btn"
            >
              <span className="relative z-10 flex items-center gap-2">
                {isLoading ? (
                  <>
                    <i className="fa-solid fa-circle-notch fa-spin text-[#91FF00]"></i>
                    Aguarde...
                  </>
                ) : 'ENTRAR NA PLATAFORMA'}
              </span>
              {/* Shine effect to simulate the bar in the screenshot */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
            </button>
          </form>

          <p className="mt-10 text-center text-xs text-emerald-200/40 font-medium">
            &copy; 2026 UniMobin. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
