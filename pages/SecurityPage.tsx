
import React, { useState } from 'react';
import { Page } from '../types';

interface SecurityPageProps {
  onNavigate: (page: Page) => void;
}

const SecurityPage: React.FC<SecurityPageProps> = ({ onNavigate }) => {
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);
  const [showWizard, setShowWizard] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);

  const handleEnable = () => {
    setIs2FAEnabled(true);
    setShowWizard(false);
    setWizardStep(1);
    setVerificationCode(['', '', '', '', '', '']);
  };

  const handleCodeChange = (index: number, val: string) => {
    const next = [...verificationCode];
    next[index] = val.slice(-1);
    setVerificationCode(next);
    
    // Auto-focus next input
    if (val && index < 5) {
      const el = document.getElementById(`digit-${index + 1}`);
      el?.focus();
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => onNavigate('inicio')}
          className="w-10 h-10 flex items-center justify-center bg-white border border-[#EAECEF] rounded-xl text-gray-500 hover:text-[#10B981] transition-all shadow-sm"
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Configurações de Segurança</h1>
      </div>

      <div className="max-w-xl mx-auto">
        <div className="bg-white rounded-[32px] border border-[#EAECEF] shadow-sm p-12 text-center flex flex-col items-center">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl mb-8 shadow-inner transition-colors duration-500 ${is2FAEnabled ? 'bg-emerald-50 text-emerald-500' : 'bg-gray-50 text-gray-300'}`}>
            <i className={`fa-solid ${is2FAEnabled ? 'fa-shield-check' : 'fa-shield'}`}></i>
          </div>
          
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Autenticação de Dois Fatores</h2>
          <p className="text-sm text-gray-500 mb-6 leading-relaxed">Proteja sua conta adicionando uma camada extra de segurança.</p>
          
          <div className="mb-10">
            <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${is2FAEnabled ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-100 text-gray-400'}`}>
              {is2FAEnabled ? 'Ativado' : 'Desativado'}
            </span>
          </div>

          {!is2FAEnabled ? (
            <button 
              onClick={() => setShowWizard(true)}
              className="bg-[#10B981] text-white px-8 py-3.5 rounded-2xl font-bold shadow-lg shadow-emerald-50 hover:bg-[#059669] hover:scale-105 transition-all flex items-center gap-2"
            >
              <i className="fa-solid fa-key"></i> Configurar 2FA
            </button>
          ) : (
            <button 
              onClick={() => setIs2FAEnabled(false)}
              className="text-red-500 font-bold text-sm hover:underline"
            >
              Desativar Autenticação de Dois Fatores
            </button>
          )}
        </div>
      </div>

      {showWizard && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200" onClick={() => setShowWizard(false)}></div>
          <div className="bg-white rounded-[32px] w-full max-w-md shadow-2xl relative z-10 animate-in zoom-in-95 duration-200 p-10">
            <h3 className="text-xl font-bold text-gray-800 mb-1">Configurar 2FA</h3>
            <p className="text-sm text-gray-500 mb-8">Passo {wizardStep} de 2</p>
            
            <div className="h-1 bg-gray-100 rounded-full mb-8 overflow-hidden">
              <div className={`h-full bg-[#10B981] transition-all duration-300 ${wizardStep === 1 ? 'w-1/2' : 'w-full'}`}></div>
            </div>

            {wizardStep === 1 ? (
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-6 font-medium">Escaneie o QR Code abaixo no seu aplicativo de autenticação.</p>
                <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm inline-block mb-8">
                  <div className="w-40 h-40 bg-gray-50 rounded-2xl flex items-center justify-center border-4 border-gray-50">
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=UniMobinProto2FA" alt="QR Code" className="w-full h-full" />
                  </div>
                </div>
                <button 
                  onClick={() => setWizardStep(2)}
                  className="w-full bg-[#10B981] text-white py-4 rounded-2xl font-bold shadow-md hover:bg-[#059669] transition-all"
                >
                  Próximo Passo
                </button>
              </div>
            ) : (
              <div>
                <p className="text-sm text-gray-600 mb-6 font-medium text-center">Insira o código de 6 dígitos gerado pelo seu aplicativo.</p>
                <div className="flex gap-2 mb-8 justify-center">
                  {verificationCode.map((digit, i) => (
                    <input 
                      key={i} 
                      id={`digit-${i}`}
                      type="text" 
                      value={digit}
                      onChange={(e) => handleCodeChange(i, e.target.value)}
                      maxLength={1} 
                      className="w-12 h-14 bg-gray-50 border-none rounded-xl text-center text-xl font-bold focus:bg-white focus:ring-2 focus:ring-[#10B981]/20 outline-none transition-all" 
                      placeholder="•" 
                    />
                  ))}
                </div>
                <div className="flex gap-3">
                  <button 
                    onClick={() => setWizardStep(1)}
                    className="flex-grow py-4 rounded-2xl text-sm font-bold text-gray-500 hover:bg-gray-50 transition-colors"
                  >
                    Voltar
                  </button>
                  <button 
                    disabled={verificationCode.some(d => !d)}
                    onClick={handleEnable}
                    className={`flex-[2] py-4 rounded-2xl font-bold shadow-md transition-all ${verificationCode.every(d => d) ? 'bg-[#10B981] text-white hover:bg-[#059669]' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                  >
                    Ativar 2FA
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SecurityPage;
