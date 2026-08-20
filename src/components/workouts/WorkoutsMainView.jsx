import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { HumanBodyViewer } from '../body/HumanBodyViewer';
import { WorkoutCreator } from './WorkoutCreator';
import { ActiveWorkoutSession } from './ActiveWorkoutSession';
import { WorkoutHistory } from './WorkoutHistory';
import { Dumbbell, User, Layers, Plus, History, Play, Sparkles } from 'lucide-react';
import { exercisesDatabase } from '../../data/exercisesData';

export const WorkoutsMainView = () => {
  const {
    subTabBodybuilding,
    setSubTabBodybuilding,
    userWorkouts,
    startWorkoutSession,
    activeWorkoutSession,
    setSelectedExerciseModal
  } = useApp();

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-300">
      
      {/* Specific Musculação Sub-Navigation Bar */}
      <div className="glass-card p-2 flex flex-wrap items-center justify-around gap-2 rounded-2xl border border-white/15 bg-[#090d1a]/90 backdrop-blur-xl">
        <button
          onClick={() => setSubTabBodybuilding('body')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            subTabBodybuilding === 'body'
              ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black shadow-md shadow-cyan-500/30'
              : 'text-slate-300 hover:bg-white/10'
          }`}
        >
          <User className="w-4 h-4" /> CORPO & ANATOMIA
        </button>

        <button
          onClick={() => setSubTabBodybuilding('exercises')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            subTabBodybuilding === 'exercises'
              ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black shadow-md shadow-cyan-500/30'
              : 'text-slate-300 hover:bg-white/10'
          }`}
        >
          <Layers className="w-4 h-4" /> BIBLIOTECA DE EXERCÍCIOS
        </button>

        <button
          onClick={() => setSubTabBodybuilding('my_workouts')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            subTabBodybuilding === 'my_workouts'
              ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black shadow-md shadow-cyan-500/30'
              : 'text-slate-300 hover:bg-white/10'
          }`}
        >
          <Dumbbell className="w-4 h-4" /> MEUS TREINOS
        </button>

        <button
          onClick={() => setSubTabBodybuilding('create')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            subTabBodybuilding === 'create'
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md shadow-purple-500/30'
              : 'text-slate-300 hover:bg-white/10'
          }`}
        >
          <Plus className="w-4 h-4" /> CRIAR TREINO
        </button>

        <button
          onClick={() => setSubTabBodybuilding('history')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            subTabBodybuilding === 'history'
              ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black shadow-md shadow-cyan-500/30'
              : 'text-slate-300 hover:bg-white/10'
          }`}
        >
          <History className="w-4 h-4" /> HISTÓRICO
        </button>
      </div>

      {/* Active Workout Banner if session active */}
      {activeWorkoutSession && subTabBodybuilding !== 'my_workouts' && (
        <div className="glass-card p-4 border border-cyan-500/40 bg-cyan-950/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-cyan-400 animate-ping" />
            <div>
              <h4 className="text-xs font-bold text-white">Sessão Ativa: {activeWorkoutSession.title}</h4>
              <p className="text-[10px] text-slate-400">Você possui um treino em andamento.</p>
            </div>
          </div>

          <button
            onClick={() => setSubTabBodybuilding('my_workouts')}
            className="btn-primary text-xs py-1.5 px-3"
          >
            Ver Sessão Ativa
          </button>
        </div>
      )}

      {/* SUB TAB CONTENT SWITCH */}
      
      {/* 1. CORPO / ANATOMIA */}
      {subTabBodybuilding === 'body' && <HumanBodyViewer />}

      {/* 2. BIBLIOTECA DE EXERCÍCIOS */}
      {subTabBodybuilding === 'exercises' && (
        <div className="glass-card p-6 border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <h3 className="text-xl font-extrabold text-white">CATÁLOGO DE EXERCÍCIOS</h3>
              <p className="text-xs text-slate-400">Fichas técnicas completas com instruções de execução e dicas.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {exercisesDatabase.map((ex) => (
              <div
                key={ex.id}
                onClick={() => setSelectedExerciseModal(ex)}
                className="glass-panel p-4 rounded-2xl border border-white/10 hover:border-cyan-400/40 transition cursor-pointer flex flex-col justify-between space-y-3 bg-white/[0.02]"
              >
                <div className="relative h-36 rounded-xl overflow-hidden">
                  <img src={ex.videoUrl} alt={ex.name} className="w-full h-full object-cover" />
                  <span className="absolute top-2 left-2 text-[9px] font-extrabold px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-cyan-300 border border-white/10">
                    {ex.muscleGroup.toUpperCase()}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-white">{ex.name}</h4>
                  <p className="text-[11px] text-slate-400 mt-1">Equipamento: {ex.equipment}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
                  <span className="text-cyan-400 font-semibold">{ex.defaultSets}x{ex.defaultReps}</span>
                  <span className="text-slate-400">Ver Ficha →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. MEUS TREINOS */}
      {subTabBodybuilding === 'my_workouts' && (
        <div className="space-y-6">
          {activeWorkoutSession ? (
            <ActiveWorkoutSession />
          ) : (
            <div className="glass-card p-6 border border-white/10 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-xl font-extrabold text-white">SUAS FICHAS DE TREINO</h3>
                  <p className="text-xs text-slate-400">Escolha uma ficha para iniciar a sessão com timer de descanso.</p>
                </div>

                <button
                  onClick={() => setSubTabBodybuilding('create')}
                  className="btn-purple text-xs py-2 px-4"
                >
                  <Plus className="w-4 h-4" /> Criar Nova Ficha
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {userWorkouts.map((wk) => (
                  <div
                    key={wk.id}
                    className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-purple-500/40 transition flex flex-col justify-between space-y-4 bg-gradient-to-br from-[#0c1326] to-[#090e1a]"
                  >
                    <div>
                      <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest block">
                        FICHA DE MUSCULAÇÃO
                      </span>
                      <h4 className="text-base font-extrabold text-white mt-1">{wk.title}</h4>
                      <p className="text-xs text-slate-400 mt-1">{wk.exercises?.length || 4} exercícios na sequência</p>
                    </div>

                    <button
                      onClick={() => startWorkoutSession(wk)}
                      className="btn-primary text-xs w-full py-2.5"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" /> Iniciar Esta Sessão
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 4. CRIAR TREINO */}
      {subTabBodybuilding === 'create' && (
        <WorkoutCreator onWorkoutCreated={() => setSubTabBodybuilding('my_workouts')} />
      )}

      {/* 5. HISTÓRICO */}
      {subTabBodybuilding === 'history' && <WorkoutHistory />}

    </div>
  );
};
