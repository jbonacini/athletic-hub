import React from 'react';
import { useDevice } from '../../context/DeviceContext';
import { Smartphone, Wifi, Battery, Signal, Sparkles, Monitor, X } from 'lucide-react';

export const MobileFrameSimulator = ({ children }) => {
  const { deviceMode, setDeviceMode, setIsPwaModalOpen } = useDevice();

  if (deviceMode === 'desktop') {
    return <>{children}</>;
  }

  const isIos = deviceMode === 'ios';

  return (
    <div className="min-h-screen bg-[#03050a] py-6 px-2 flex flex-col items-center justify-center relative overflow-x-hidden">
      
      {/* Top Simulator Banner Controls */}
      <div className="w-full max-w-md mb-4 flex items-center justify-between px-4 glass-card py-2.5 border border-cyan-500/30">
        <div className="flex items-center gap-2">
          <Smartphone className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-bold text-white uppercase">
            SIMULADOR {isIos ? 'IPHONE (iOS)' : 'ANDROID (GALAXY S24)'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPwaModalOpen(true)}
            className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 text-[10px] font-bold hover:bg-cyan-500/30 transition"
          >
            Baixar App (.APK / iOS)
          </button>
          
          <button
            onClick={() => setDeviceMode('desktop')}
            className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10"
            title="Voltar ao Modo Desktop Web"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Smartphone Frame Outer Shell */}
      <div className={`relative max-w-[410px] w-full h-[850px] bg-[#060913] rounded-[50px] border-[10px] ${
        isIos ? 'border-slate-800 shadow-[0_0_50px_rgba(0,242,254,0.3)]' : 'border-slate-900 shadow-[0_0_50px_rgba(121,40,202,0.3)]'
      } shadow-2xl flex flex-col overflow-hidden ring-1 ring-white/20`}>
        
        {/* Top Status Bar & Notch */}
        <div className="w-full h-11 bg-[#060913] px-6 flex items-center justify-between shrink-0 relative z-50 text-white text-[11px] font-mono">
          <span>09:41</span>

          {/* Dynamic Island (iOS) or Hole-Punch Camera (Android) */}
          {isIos ? (
            <div className="w-24 h-5 rounded-full bg-black border border-white/10 mx-auto flex items-center justify-center">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-700" />
            </div>
          ) : (
            <div className="w-3.5 h-3.5 rounded-full bg-black border border-white/20 mx-auto" />
          )}

          <div className="flex items-center gap-1.5 text-slate-300">
            <Signal className="w-3 h-3" />
            <Wifi className="w-3 h-3" />
            <Battery className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Inner App Content Screen */}
        <div className="flex-1 overflow-y-auto relative bg-[#060913]">
          {children}
        </div>

        {/* Bottom Home Indicator Bar (iOS / Android) */}
        <div className="w-full h-6 bg-[#060913] flex items-center justify-center shrink-0 relative z-50">
          <div className="w-32 h-1 bg-white/40 rounded-full" />
        </div>

      </div>

    </div>
  );
};
