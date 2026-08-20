import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Play, Pause, CheckCircle2, Clock, Dumbbell, Award, ArrowRight, ShieldCheck, Flame, RotateCcw } from 'lucide-react';

export const ActiveWorkoutSession = () => {
  const { activeWorkoutSession, setActiveWorkoutSession, endWorkoutSession, showToast } = useApp();

  const [sessionExercises, setSessionExercises] = useState(activeWorkoutSession?.exercises || []);
  const [currentIdx, setCurrentIdx] = useState(0);

  // Active Rest Timer State
  const [restTimerSeconds, setRestTimerSeconds] = useState(0);
  const [isRestTimerActive, setIsRestTimerActive] = useState(false);

  // Workout Session Timer
  const [elapsedSecs, setElapsedSecs] = useState(0);

  useEffect(() => {
    const sessionTimer = setInterval(() => {
      setElapsedSecs((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(sessionTimer);
  }, []);

  // Rest Timer Countdown Loop
  useEffect(() => {
    let restInterval = null;
    if (isRestTimerActive && restTimerSeconds > 0) {
      restInterval = setInterval(() => {
        setRestTimerSeconds((prev) => {
          if (prev <= 1) {
            setIsRestTimerActive(false);
            showToast('🔔 Tempo de Descanso Concluído! Inicie a próxima série.', 'info');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(restInterval);
  }, [isRestTimerActive, restTimerSeconds]);

  if (!activeWorkoutSession) return null;

  const currentExercise = sessionExercises[currentIdx] || sessionExercises[0];

  const handleCompleteSet = (setNumber) => {
    const updated = [...sessionExercises];
    const ex = updated[currentIdx];
    if (ex) {
      ex.setsDone = Math.min(ex.totalSets, ex.setsDone + 1);
      if (ex.setsDone >= ex.totalSets) {
        ex.completed = true;
      }
      setSessionExercises(updated);

      // Trigger Rest Timer
      setRestTimerSeconds(ex.restSec || 60);
      setIsRestTimerActive(true);
    }
  };

  const handleFinishWorkout = () => {
    const totalVolume = sessionExercises.reduce((acc, ex) => {
      const weight = Number(ex.weightKg) || 40;
      const sets = Number(ex.setsDone) || 4;
      const reps = parseInt(ex.reps) || 10;
      return acc + (weight * sets * reps);
    }, 0);

    endWorkoutSession({ totalVolume });
  };

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins < 10 ? '0' : ''}${mins}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="glass-card p-6 border border-cyan-500/40 space-y-6 bg-gradient-to-b from-[#090e1e] via-[#0d162d] to-[#080d19]">
      
      {/* Top Header Session Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-cyan-400 animate-pulse" /> SESSÃO DE TREINO EM ANDAMENTO
          </span>
          <h3 className="text-xl font-extrabold text-white">{activeWorkoutSession.title}</h3>
        </div>

        <div className="text-right">
          <span className="text-[10px] font-bold text-slate-400 uppercase block">DURAÇÃO</span>
          <span className="text-lg font-black text-white font-mono">{formatTime(elapsedSecs)}</span>
        </div>
      </div>

      {/* Rest Timer Banner */}
      {isRestTimerActive && (
        <div className="glass-panel p-4 rounded-2xl border border-purple-500/40 bg-purple-950/30 flex items-center justify-between animate-pulse">
          <div className="flex items-center gap-3">
            <Clock className="w-6 h-6 text-purple-400 animate-spin" style={{ animationDuration: '4s' }} />
            <div>
              <span className="text-[10px] font-bold text-purple-300 uppercase block">DESCANSO ATIVO</span>
              <h4 className="text-xs font-semibold text-slate-200">Respire e hidrate-se antes da próxima série</h4>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl font-black text-purple-300 font-mono">{restTimerSeconds}s</span>
            <button
              onClick={() => setIsRestTimerActive(false)}
              className="text-xs text-slate-400 hover:text-white underline"
            >
              Pular
            </button>
          </div>
        </div>
      )}

      {/* Current Exercise Spec & Set Checker */}
      <div className="glass-panel p-6 rounded-2xl border border-white/15 bg-white/[0.02] space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold text-cyan-400 uppercase tracking-wider">
              EXERCÍCIO {currentIdx + 1} DE {sessionExercises.length}
            </span>
            <h4 className="text-2xl font-black text-white mt-1">{currentExercise.name}</h4>
          </div>

          <span className="text-xs font-bold px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
            Carga: {currentExercise.weightKg} kg
          </span>
        </div>

        {/* Series Checkbox Buttons Grid */}
        <div className="space-y-2 pt-2">
          <span className="text-xs font-semibold text-slate-300 block">Marcar Séries Concluídas:</span>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {Array.from({ length: currentExercise.totalSets }).map((_, sIdx) => {
              const isSetDone = sIdx < currentExercise.setsDone;

              return (
                <button
                  key={sIdx}
                  onClick={() => handleCompleteSet(sIdx + 1)}
                  className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-between transition ${
                    isSetDone
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-md shadow-emerald-500/20'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <span>Série {sIdx + 1} ({currentExercise.reps} reps)</span>
                  {isSetDone ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <span className="w-4 h-4 rounded-full border border-slate-500" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Exercises Navigation & Finish Button */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentIdx(Math.max(0, currentIdx - 1))}
            disabled={currentIdx === 0}
            className={`btn-ghost text-xs ${currentIdx === 0 ? 'opacity-40 cursor-not-allowed' : ''}`}
          >
            Anterior
          </button>

          <button
            onClick={() => setCurrentIdx(Math.min(sessionExercises.length - 1, currentIdx + 1))}
            disabled={currentIdx === sessionExercises.length - 1}
            className={`btn-ghost text-xs ${currentIdx === sessionExercises.length - 1 ? 'opacity-40 cursor-not-allowed' : ''}`}
          >
            Próximo <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <button onClick={handleFinishWorkout} className="btn-primary">
          <Award className="w-4 h-4" /> Concluir Sessão & Salvar Treino
        </button>
      </div>

    </div>
  );
};
