import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, Play, Flame, Footprints, Dumbbell, Trophy, ArrowRight, Zap, Clock, TrendingUp, Calendar, Plus } from 'lucide-react';

export const DashboardHome = () => {
  const { userProfile, setActiveTab, setActiveSport, activities, userWorkouts, setIsQuickActionOpen } = useApp();

  // Countdown timer simulation for Next Race Event
  const [timeLeft, setTimeLeft] = useState({ days: 24, hours: 18, mins: 42, secs: 9 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        return { ...prev, secs: 59, mins: prev.mins > 0 ? prev.mins - 1 : 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Dynamic calculations from user activities
  const totalDistance = activities.reduce((acc, act) => acc + Number(act.distance_km || act.distanceKm || 0), 0);
  const totalCalories = activities.reduce((acc, act) => acc + Number(act.calories || 0), 0);
  const totalDurationSecs = activities.reduce((acc, act) => acc + Number(act.duration_seconds || act.durationSeconds || 0), 0);
  
  const totalHours = Math.floor(totalDurationSecs / 3600);
  const totalMins = Math.floor((totalDurationSecs % 3600) / 60);

  // Weekly Goal Calculation (Target 40km or weekly frequency)
  const targetKm = (userProfile.weeklyFrequency || 4) * 12;
  const progressPercent = Math.min(100, Math.round((totalDistance / (targetKm || 1)) * 100));

  const nextWorkout = userWorkouts[0] || { title: 'Treino A - Peitoral & Tríceps', exercises: [1, 2, 3, 4] };

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-300">
      
      {/* 1. HERO SECTION (Main Banner & Race Countdown) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Main Hero Card (Ref Image "DEFY LIMITS") */}
        <div className="lg:col-span-8 glass-card p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between min-h-[320px] bg-gradient-to-br from-slate-900/90 via-[#0a1329]/80 to-purple-950/40 border border-white/15">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-luminosity pointer-events-none"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=80')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070b19] via-[#070b19]/80 to-transparent pointer-events-none" />

          {/* Top Badge & Date */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-xs font-bold shadow-lg shadow-cyan-500/20">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>DESAFIO ATHLETIC HUB</span>
            </div>
            <span className="text-xs font-semibold text-slate-300 bg-white/10 px-3 py-1 rounded-full border border-white/10">
              OBJETIVO: {userProfile.mainGoal}
            </span>
          </div>

          {/* Hero Content */}
          <div className="relative z-10 my-6 max-w-lg">
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase leading-none font-['Outfit']">
              DEFY <span className="text-gradient-cyan">LIMITS</span>
            </h2>
            <p className="text-sm font-semibold text-slate-300 tracking-wider uppercase mt-2">
              CADA QUILÔMETRO É UM NOVO RECOMEÇO.
            </p>
            <p className="text-xs text-slate-400 mt-2">
              Olá, <strong className="text-white">{userProfile.name}</strong>! Seu plano de treino semanal para {userProfile.weeklyFrequency} dias por semana está ativo.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveTab('map')}
                className="btn-primary shadow-lg shadow-cyan-500/40 hover:scale-105"
              >
                <Play className="w-4 h-4 fill-current" /> Iniciar GPS Rápido
              </button>
              <button
                onClick={() => setActiveTab('workouts')}
                className="btn-ghost"
              >
                <Dumbbell className="w-4 h-4 text-purple-400" /> Ir para Musculação
              </button>
            </div>

            <button
              onClick={() => setIsQuickActionOpen(true)}
              className="flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 hover:bg-cyan-500/30 transition"
            >
              <Plus className="w-4 h-4" /> Nova Atividade
            </button>
          </div>
        </div>

        {/* Countdown & Weekly Circular Progress Column */}
        <div className="lg:col-span-4 space-y-6 flex flex-col justify-between">
          
          {/* Race Countdown Card */}
          <div className="glass-card p-5 relative overflow-hidden bg-gradient-to-br from-slate-900/90 via-[#0a1224]/80 to-cyan-950/30 border border-cyan-500/30">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold tracking-widest text-slate-300 uppercase">PRÓXIMO DESAFIO</span>
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            </div>

            <div className="grid grid-cols-4 gap-2 text-center my-3">
              <div className="glass-panel p-2 rounded-xl border border-white/10 bg-white/5">
                <span className="text-xl sm:text-2xl font-extrabold text-white font-mono">{timeLeft.days}</span>
                <span className="block text-[9px] text-slate-400 font-semibold uppercase">DIAS</span>
              </div>
              <div className="glass-panel p-2 rounded-xl border border-white/10 bg-white/5">
                <span className="text-xl sm:text-2xl font-extrabold text-cyan-400 font-mono">{timeLeft.hours}</span>
                <span className="block text-[9px] text-slate-400 font-semibold uppercase">HORAS</span>
              </div>
              <div className="glass-panel p-2 rounded-xl border border-white/10 bg-white/5">
                <span className="text-xl sm:text-2xl font-extrabold text-white font-mono">{timeLeft.mins}</span>
                <span className="block text-[9px] text-slate-400 font-semibold uppercase">MINS</span>
              </div>
              <div className="glass-panel p-2 rounded-xl border border-white/10 bg-white/5">
                <span className="text-xl sm:text-2xl font-extrabold text-purple-400 font-mono">{timeLeft.secs}</span>
                <span className="block text-[9px] text-slate-400 font-semibold uppercase">SEGS</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 text-center font-medium">Maratona Internacional Cidade de São Paulo</p>
          </div>

          {/* Circular Progress Gauge */}
          <div className="glass-card p-5 flex items-center justify-between border border-white/15 bg-[#0a1128]/70">
            <div>
              <span className="text-xs font-bold tracking-widest text-slate-300 uppercase block mb-1">PROGRESSO SEMANAL</span>
              <h4 className="text-xl font-black text-white">{totalDistance.toFixed(1)} / {targetKm} KM</h4>
              <p className="text-xs text-cyan-400 font-semibold mt-1">🔥 Meta: {userProfile.weeklyFrequency} treinos/semana</p>
            </div>

            <div className="relative w-20 h-20 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-800"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-cyan-400 drop-shadow-[0_0_10px_#00f2fe]"
                  strokeDasharray={`${progressPercent}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-sm font-extrabold text-white">{progressPercent}%</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* 2. STATS BAR (Dynamic Data) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        <div className="glass-card p-4 flex items-center gap-3 border border-white/10 hover:border-cyan-400/40 transition">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-400/30">
            <Footprints className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">DISTÂNCIA TOTAL</span>
            <span className="text-lg font-black text-white font-mono">{totalDistance.toFixed(1)} <span className="text-xs font-normal text-slate-400">KM</span></span>
          </div>
        </div>

        <div className="glass-card p-4 flex items-center gap-3 border border-white/10 hover:border-blue-400/40 transition">
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center border border-blue-400/30">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">TEMPO ACUMULADO</span>
            <span className="text-lg font-black text-white font-mono">{totalHours}h {totalMins}m</span>
          </div>
        </div>

        <div className="glass-card p-4 flex items-center gap-3 border border-white/10 hover:border-purple-400/40 transition">
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center border border-purple-400/30">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">ATIVIDADES CONCLUÍDAS</span>
            <span className="text-lg font-black text-white font-mono">{activities.length} <span className="text-xs font-normal text-slate-400">Treinos</span></span>
          </div>
        </div>

        <div className="glass-card p-4 flex items-center gap-3 border border-white/10 hover:border-pink-400/40 transition">
          <div className="w-10 h-10 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center border border-pink-400/30">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">CALORIAS ESTIMADAS</span>
            <span className="text-lg font-black text-white font-mono">{totalCalories} <span className="text-xs font-normal text-slate-400">KCAL</span></span>
          </div>
        </div>

      </div>

      {/* 3. MIDDLE ROW: Dynamic Activities Stream & Next Workout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Recent Activities Feed */}
        <div className="lg:col-span-7 glass-card p-6 border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-cyan-400" />
              <h3 className="text-base font-bold text-white tracking-wide">ÚLTIMAS ATIVIDADES REGISTRADAS</h3>
            </div>
            <button onClick={() => setActiveTab('evolution')} className="text-xs text-cyan-400 font-bold hover:underline">
              Ver Histórico →
            </button>
          </div>

          <div className="space-y-3">
            {activities.length > 0 ? (
              activities.slice(0, 4).map((act) => (
                <div
                  key={act.id}
                  className="glass-panel p-4 rounded-xl border border-white/10 hover:border-cyan-500/30 transition flex items-center justify-between bg-white/[0.03]"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      act.sport_id === 'running' || act.sportId === 'running'
                        ? 'bg-cyan-500/20 text-cyan-400'
                        : 'bg-purple-500/20 text-purple-400'
                    }`}>
                      {act.sport_id === 'running' || act.sportId === 'running' ? <Footprints className="w-5 h-5" /> : <Dumbbell className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">{act.title}</h4>
                      <p className="text-[11px] text-slate-400">{act.date}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    {act.distance_km || act.distanceKm ? (
                      <span className="text-sm font-black text-cyan-400 font-mono">{act.distance_km || act.distanceKm} KM</span>
                    ) : (
                      <span className="text-sm font-black text-purple-400 font-mono">{act.total_volume_kg || 3200} kg</span>
                    )}
                    <span className="block text-[10px] text-slate-400">{act.calories} kcal</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="glass-panel p-8 text-center border border-white/10 rounded-xl">
                <p className="text-xs font-semibold text-slate-400">Você ainda não registrou nenhuma atividade.</p>
                <button
                  onClick={() => setIsQuickActionOpen(true)}
                  className="btn-primary text-xs py-2 px-4 mt-3"
                >
                  <Plus className="w-3.5 h-3.5" /> Registrar Primeiro Treino
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Next Workout Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card p-6 border border-purple-500/30 bg-gradient-to-br from-[#0e1630] to-purple-950/20">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-purple-400 uppercase tracking-widest flex items-center gap-1.5">
                <Calendar className="w-4 h-4" /> PRÓXIMO TREINO
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">
                Programado
              </span>
            </div>

            <h4 className="text-lg font-bold text-white">{nextWorkout.title}</h4>
            <p className="text-xs text-slate-400 mt-1">{nextWorkout.exercises?.length || 4} exercícios na ficha • Duração aprox: 45 min</p>

            <button
              onClick={() => {
                setActiveSport('bodybuilding');
                setActiveTab('workouts');
              }}
              className="btn-purple text-xs w-full py-2.5 mt-4"
            >
              <Play className="w-3.5 h-3.5 fill-current" /> Iniciar Treino Agora
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
