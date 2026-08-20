import React from 'react';
import { useDevice } from '../../context/DeviceContext';
import { Smartphone, Download, X, CheckCircle2, Sparkles, Apple, Play } from 'lucide-react';

export const PwaInstallModal = () => {
  const { isPwaModalOpen, setIsPwaModalOpen } = useDevice();

  if (!isPwaModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in">
      <div className="glass-card max-w-lg w-full p-6 sm:p-8 border border-cyan-500/40 shadow-2xl relative bg-[#090e1e]/95 rounded-3xl text-center">
        
        {/* Close Button */}
        <button
          onClick={() => setIsPwaModalOpen(false)}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-400 to-purple-600 p-[2px] mx-auto mb-4 shadow-xl shadow-cyan-500/30">
          <div className="w-full h-full bg-[#090e1a] rounded-[14px] flex items-center justify-center">
            <Smartphone className="w-8 h-8 text-cyan-400" />
          </div>
        </div>

        <span className="text-[10px] font-extrabold uppercase px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">
          INSTALE O ATHLETIC HUB NO SEU CELULAR
        </span>

        <h3 className="text-2xl font-black text-white mt-2 font-['Outfit']">Aplicativo Nativo Android & iOS</h3>
        <p className="text-xs text-slate-400 mt-1">
          Acesse todas as métricas, rastreamento GPS e treino offline diretamente da tela inicial do seu smartphone.
        </p>

        {/* Option Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
          
          {/* Android Options */}
          <div className="glass-panel p-4 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 text-left space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
              <Play className="w-4 h-4 fill-current" /> Versão Android (.APK)
            </div>
            <p className="text-[11px] text-slate-300">Compatível com Android 8.0+ via PWA ou pacote de instalação direta.</p>
            <button
              onClick={() => alert('Fazendo download do pacote APK ATHLETIC HUB Android...')}
              className="w-full btn-primary text-xs py-2 bg-gradient-to-r from-emerald-400 to-teal-500 text-black shadow-none mt-2"
            >
              <Download className="w-3.5 h-3.5" /> Baixar APK Android
            </button>
          </div>

          {/* iOS Options */}
          <div className="glass-panel p-4 rounded-2xl border border-purple-500/30 bg-purple-950/20 text-left space-y-2">
            <div className="flex items-center gap-2 text-purple-300 font-bold text-xs">
              <Apple className="w-4 h-4 fill-current" /> Versão iOS (iPhone)
            </div>
            <p className="text-[11px] text-slate-300">Toque em "Compartilhar" no Safari e escolha "Adicionar à Tela de Início".</p>
            <button
              onClick={() => alert('Instruções enviadas! Abra no Safari e toque em Adicionar à Tela de Início.')}
              className="w-full btn-purple text-xs py-2 shadow-none mt-2"
            >
              <Download className="w-3.5 h-3.5" /> Adicionar no iPhone
            </button>
          </div>

        </div>

        <button
          onClick={() => setIsPwaModalOpen(false)}
          className="btn-ghost text-xs w-full py-2.5"
        >
          Continuar Navegando na Web
        </button>

      </div>
    </div>
  );
};
