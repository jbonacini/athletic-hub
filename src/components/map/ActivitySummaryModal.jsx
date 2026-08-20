import React from 'react';
import { useApp } from '../../context/AppContext';
import { Trophy, CheckCircle, Award, Share2, Sparkles, X, Footprints, Clock, Zap, Flame } from 'lucide-react';

export const ActivitySummaryModal = ({ activity, onClose }) => {
  const { addActivity } = useApp();

  const handleSave = () => {
    addActivity(activity);
    onClose();
  };

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins}m ${s < 10 ? '0' : ''}${s}s`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in">
      <div className="glass-card max-w-lg w-full p-6 sm:p-8 border border-cyan-500/40 shadow-2xl relative bg-[#090e1e]/95 rounded-3xl text-center">
        
        {/* Top Glow & Badge */}
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-400 to-purple-600 p-[2px] mx-auto mb-4 shadow-xl shadow-cyan-500/30">
          <div className="w-full h-full bg-[#090e1a] rounded-[14px] flex items-center justify-center">
            <Trophy className="w-8 h-8 text-cyan-400 animate-bounce" />
          </div>
        </div>

        <span className="text-[10px] font-extrabold uppercase px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">
          ATIVIDADE FINALIZADA COM SUCESSO!
        </span>

        <h3 className="text-2xl font-black text-white mt-2 font-['Outfit']">{activity.title}</h3>
        <p className="text-xs text-slate-400 mt-1">Sua atividade foi gravada e adicionada ao seu histórico oficial.</p>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
          <div className="glass-panel p-3 rounded-xl border border-white/10">
            <span className="text-[9px] font-bold text-slate-400 uppercase block">DISTÂNCIA</span>
            <span className="text-lg font-black text-cyan-400 font-mono">{activity.distanceKm} KM</span>
          </div>

          <div className="glass-panel p-3 rounded-xl border border-white/10">
            <span className="text-[9px] font-bold text-slate-400 uppercase block">TEMPO</span>
            <span className="text-lg font-black text-white font-mono">{formatTime(activity.durationSeconds)}</span>
          </div>

          <div className="glass-panel p-3 rounded-xl border border-white/10">
            <span className="text-[9px] font-bold text-slate-400 uppercase block">PACE MÉDIO</span>
            <span className="text-lg font-black text-purple-300 font-mono">{activity.paceMinKm}</span>
          </div>

          <div className="glass-panel p-3 rounded-xl border border-white/10">
            <span className="text-[9px] font-bold text-slate-400 uppercase block">CALORIAS</span>
            <span className="text-lg font-black text-pink-400 font-mono">{activity.calories} KCAL</span>
          </div>
        </div>

        {/* Record Badge Earned */}
        <div className="glass-panel p-3.5 rounded-xl border border-yellow-500/30 bg-yellow-950/20 flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5 text-left">
            <Award className="w-6 h-6 text-yellow-400 shrink-0" />
            <div>
              <h5 className="text-xs font-bold text-white">RECORDE PESSOAL (RP) OBTIDO!</h5>
              <p className="text-[10px] text-slate-300">Você bateu seu melhor ritmo de 5K dos últimos 30 dias.</p>
            </div>
          </div>
          <span className="text-xs font-bold text-yellow-400">PR +1</span>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3">
          <button onClick={handleSave} className="w-full btn-primary py-3 rounded-xl">
            <CheckCircle className="w-4 h-4" /> Salvar & Concluir
          </button>
        </div>

      </div>
    </div>
  );
};
