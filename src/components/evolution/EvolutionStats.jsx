import React from 'react';
import { useApp } from '../../context/AppContext';
import { TrendingUp, Flame, Award, Calendar, BarChart3, Activity, Zap } from 'lucide-react';

export const EvolutionStats = () => {
  const { activities, userProfile } = useApp();

  const weeklyData = [
    { day: 'Seg', dist: 5.2, volume: 3800 },
    { day: 'Ter', dist: 0.0, volume: 4850 },
    { day: 'Qua', dist: 6.4, volume: 0 },
    { day: 'Qui', dist: 0.0, volume: 4200 },
    { day: 'Sex', dist: 8.0, volume: 0 },
    { day: 'Sáb', dist: 12.5, volume: 5100 },
    { day: 'Dom', dist: 0.0, volume: 0 }
  ];

  const maxDist = Math.max(...weeklyData.map((d) => d.dist));
  const maxVol = Math.max(...weeklyData.map((d) => d.volume));

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-300">
      
      {/* Title */}
      <div className="glass-card p-6 border border-white/10 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-cyan-400" />
            <h2 className="text-xl font-extrabold text-white tracking-wide">PAINEL MINHA EVOLUÇÃO</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">Análise de volume de carga, distância e constância semanal.</p>
        </div>

        <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">
          Status: Atleta em Evolução
        </span>
      </div>

      {/* Summary KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-4 border border-white/10 text-center">
          <span className="text-[10px] font-bold text-slate-400 uppercase block">FREQ. SEMANAL</span>
          <span className="text-2xl font-black text-cyan-400 font-mono">5 / 7 dias</span>
        </div>

        <div className="glass-card p-4 border border-white/10 text-center">
          <span className="text-[10px] font-bold text-slate-400 uppercase block">VOLUME TOTAL</span>
          <span className="text-2xl font-black text-purple-400 font-mono">17.950 KG</span>
        </div>

        <div className="glass-card p-4 border border-white/10 text-center">
          <span className="text-[10px] font-bold text-slate-400 uppercase block">DISTÂNCIA MÊS</span>
          <span className="text-2xl font-black text-white font-mono">68.4 KM</span>
        </div>

        <div className="glass-card p-4 border border-white/10 text-center">
          <span className="text-[10px] font-bold text-slate-400 uppercase block">CALORIAS QUEIMADAS</span>
          <span className="text-2xl font-black text-pink-400 font-mono">14.620 KCAL</span>
        </div>
      </div>

      {/* Distance Chart Card (Bar Graph) */}
      <div className="glass-card p-6 border border-cyan-500/30 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest block">PROGRESSO DE CORRIDA / GPS</span>
            <h3 className="text-base font-extrabold text-white">Quilometragem Percorrida por Dia (KM)</h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">Esta Semana</span>
        </div>

        {/* Custom SVG Bar Graph */}
        <div className="h-44 flex items-end justify-between gap-3 pt-6 px-2 border-b border-white/10">
          {weeklyData.map((item, idx) => {
            const heightPercent = maxDist > 0 ? (item.dist / maxDist) * 100 : 0;

            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                {item.dist > 0 && (
                  <span className="text-[10px] font-bold text-cyan-300 font-mono opacity-0 group-hover:opacity-100 transition">
                    {item.dist}k
                  </span>
                )}
                
                <div
                  style={{ height: `${Math.max(8, heightPercent)}%` }}
                  className={`w-full rounded-t-xl transition-all duration-500 ${
                    item.dist > 0
                      ? 'bg-gradient-to-t from-cyan-600 to-cyan-300 shadow-[0_0_15px_rgba(0,242,254,0.4)] group-hover:scale-105'
                      : 'bg-white/5 border border-white/5'
                  }`}
                />

                <span className="text-xs font-bold text-slate-400 mt-1">{item.day}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Volume Load Chart Card (Musculação) */}
      <div className="glass-card p-6 border border-purple-500/30 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest block">VOLUME DE CARGA ACUMULADO</span>
            <h3 className="text-base font-extrabold text-white">Carga Total de Musculação Levantada (KG)</h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">Esta Semana</span>
        </div>

        <div className="h-44 flex items-end justify-between gap-3 pt-6 px-2 border-b border-white/10">
          {weeklyData.map((item, idx) => {
            const heightPercent = maxVol > 0 ? (item.volume / maxVol) * 100 : 0;

            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                {item.volume > 0 && (
                  <span className="text-[9px] font-bold text-purple-300 font-mono opacity-0 group-hover:opacity-100 transition">
                    {item.volume}kg
                  </span>
                )}
                
                <div
                  style={{ height: `${Math.max(8, heightPercent)}%` }}
                  className={`w-full rounded-t-xl transition-all duration-500 ${
                    item.volume > 0
                      ? 'bg-gradient-to-t from-purple-600 to-pink-500 shadow-[0_0_15px_rgba(255,0,128,0.4)] group-hover:scale-105'
                      : 'bg-white/5 border border-white/5'
                  }`}
                />

                <span className="text-xs font-bold text-slate-400 mt-1">{item.day}</span>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
