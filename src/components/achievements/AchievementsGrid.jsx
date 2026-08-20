import React from 'react';
import { useApp } from '../../context/AppContext';
import { Trophy, Award, Sparkles, CheckCircle2, Lock, Flame, Zap, Footprints, Dumbbell, Moon } from 'lucide-react';

export const AchievementsGrid = () => {
  const { achievements } = useApp();

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Footprints': return <Footprints className="w-6 h-6" />;
      case 'Dumbbell': return <Dumbbell className="w-6 h-6" />;
      case 'Flame': return <Flame className="w-6 h-6" />;
      case 'Zap': return <Zap className="w-6 h-6" />;
      case 'Moon': return <Moon className="w-6 h-6" />;
      default: return <Trophy className="w-6 h-6" />;
    }
  };

  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="glass-card p-6 border border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-400" />
            <h2 className="text-xl font-extrabold text-white tracking-wide">SISTEMA DE CONQUISTAS & BADGES</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">Supere seus limites e desbloqueie insígnias de alta performance.</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-300">CONQUISTADAS:</span>
          <span className="text-sm font-black px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-300 border border-yellow-400/40">
            {unlockedCount} / {achievements.length} Medalhas
          </span>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((item) => (
          <div
            key={item.id}
            className={`glass-card p-6 border transition flex flex-col justify-between space-y-4 ${
              item.unlocked
                ? 'border-cyan-500/40 bg-gradient-to-br from-[#0c162e] via-[#090e1a] to-cyan-950/20 shadow-xl shadow-cyan-500/10'
                : 'border-white/10 opacity-70 bg-white/[0.01]'
            }`}
          >
            <div className="flex items-start justify-between">
              
              {/* Hexagonal Badge Graphic (Ref image Hexagon Badge) */}
              <div className={`w-14 h-14 rounded-2xl p-[2px] shadow-lg flex items-center justify-center ${
                item.unlocked
                  ? 'bg-gradient-to-tr from-cyan-400 to-purple-600 shadow-cyan-500/30'
                  : 'bg-slate-700'
              }`}>
                <div className="w-full h-full bg-[#090e1a] rounded-[14px] flex items-center justify-center text-cyan-400">
                  {getIcon(item.icon)}
                </div>
              </div>

              <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                item.unlocked
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}>
                {item.unlocked ? 'DESBLOQUEADO' : 'EM PROGRESSO'}
              </span>
            </div>

            <div>
              <h3 className="text-base font-extrabold text-white">{item.title}</h3>
              <p className="text-xs text-slate-300 mt-1">{item.description}</p>
            </div>

            {/* Progress Bar */}
            <div className="space-y-1.5 pt-2 border-t border-white/10">
              <div className="flex justify-between text-[10px] font-semibold text-slate-400">
                <span>Progresso: {item.progress}%</span>
                {item.unlockedAt && <span className="text-cyan-400">Conquistado em {item.unlockedAt}</span>}
              </div>

              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    item.unlocked ? 'bg-gradient-to-r from-cyan-400 to-emerald-400' : 'bg-purple-500'
                  }`}
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
