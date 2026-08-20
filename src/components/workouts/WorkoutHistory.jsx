import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Filter, Calendar, Dumbbell, Footprints, Bike, Flame, Award, Clock } from 'lucide-react';

export const WorkoutHistory = () => {
  const { activities } = useApp();
  const [sportFilter, setSportFilter] = useState('all');
  const [periodFilter, setPeriodFilter] = useState('all');

  const filteredActivities = activities.filter((act) => {
    if (sportFilter !== 'all' && act.sportId !== sportFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      
      {/* Filters Header Bar */}
      <div className="glass-card p-4 border border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">FILTRAR HISTÓRICO DE TREINOS</h3>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Sport Filter */}
          <select
            value={sportFilter}
            onChange={(e) => setSportFilter(e.target.value)}
            className="glass-input py-1.5 text-xs w-auto bg-slate-900"
          >
            <option value="all">Todas as Modalidades</option>
            <option value="bodybuilding">Musculação</option>
            <option value="running">Corrida</option>
            <option value="cycling">Ciclismo</option>
          </select>

          {/* Period Filter */}
          <select
            value={periodFilter}
            onChange={(e) => setPeriodFilter(e.target.value)}
            className="glass-input py-1.5 text-xs w-auto bg-slate-900"
          >
            <option value="all">Todo o Período</option>
            <option value="week">Esta Semana</option>
            <option value="month">Este Mês</option>
            <option value="year">Este Ano</option>
          </select>
        </div>
      </div>

      {/* History Cards */}
      <div className="space-y-4">
        {filteredActivities.length > 0 ? (
          filteredActivities.map((act) => (
            <div
              key={act.id}
              className="glass-card p-5 border border-white/10 hover:border-cyan-400/40 transition flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/[0.02]"
            >
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${
                  act.sportId === 'running'
                    ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30'
                    : 'bg-purple-500/20 text-purple-400 border-purple-500/30'
                }`}>
                  {act.sportId === 'running' ? <Footprints className="w-6 h-6" /> : <Dumbbell className="w-6 h-6" />}
                </div>

                <div>
                  <h4 className="text-base font-extrabold text-white">{act.title}</h4>
                  <p className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" /> {act.date}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-right w-full sm:w-auto">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">VOLUME / DIST</span>
                  <span className="text-sm font-black text-cyan-400 font-mono">
                    {act.distanceKm ? `${act.distanceKm} km` : `${act.totalVolumeKg || 3200} kg`}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">RITMO / EXERC</span>
                  <span className="text-sm font-black text-white font-mono">
                    {act.paceMinKm || `${act.exercisesCount} exerc.`}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">CALORIAS</span>
                  <span className="text-sm font-black text-pink-400 font-mono">{act.calories} kcal</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="glass-card p-12 text-center text-slate-400 text-sm">
            Nenhum registro encontrado no histórico para os filtros selecionados.
          </div>
        )}
      </div>

    </div>
  );
};
