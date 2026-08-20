import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, Play, ShieldAlert, CheckCircle2, Dumbbell, Clock, Layers, Sparkles, Plus } from 'lucide-react';

export const ExerciseDetailModal = () => {
  const { selectedExerciseModal, setSelectedExerciseModal, showToast } = useApp();

  if (!selectedExerciseModal) return null;

  const ex = selectedExerciseModal;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="glass-card max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 border border-white/20 shadow-2xl relative bg-[#090e1e]/95 rounded-3xl">
        
        {/* Close Button */}
        <button
          onClick={() => setSelectedExerciseModal(null)}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Video / Hero Banner */}
        <div className="relative rounded-2xl overflow-hidden h-56 mb-6 border border-white/15 shadow-xl">
          <img
            src={ex.videoUrl}
            alt={ex.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090e1e] via-transparent to-black/40" />

          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
            <div>
              <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded bg-cyan-500/30 text-cyan-300 border border-cyan-400/40">
                {ex.difficulty}
              </span>
              <h3 className="text-2xl font-black text-white mt-1.5 font-['Outfit']">{ex.name}</h3>
            </div>
          </div>
        </div>

        {/* Quick Spec Pills */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="glass-panel p-3 rounded-xl border border-white/10 text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">EQUIPAMENTO</span>
            <span className="text-xs font-bold text-cyan-300">{ex.equipment}</span>
          </div>

          <div className="glass-panel p-3 rounded-xl border border-white/10 text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">SÉRIES & REPS</span>
            <span className="text-xs font-bold text-white">{ex.defaultSets} séries x {ex.defaultReps}</span>
          </div>

          <div className="glass-panel p-3 rounded-xl border border-white/10 text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">DESCANSO</span>
            <span className="text-xs font-bold text-purple-300">{ex.defaultRest} seg</span>
          </div>
        </div>

        {/* Secondary Muscles */}
        <div className="mb-6">
          <h4 className="text-xs font-bold text-slate-300 uppercase mb-2 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-cyan-400" /> Músculos Secundários Solicitados:
          </h4>
          <div className="flex flex-wrap gap-2">
            {ex.secondaryMuscles.map((m, i) => (
              <span key={i} className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-200">
                {m}
              </span>
            ))}
          </div>
        </div>

        {/* Execution Steps */}
        <div className="mb-6 space-y-2">
          <h4 className="text-xs font-bold text-slate-300 uppercase flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Instruções de Execução Passo a Passo:
          </h4>
          <ul className="space-y-1.5">
            {ex.executionSteps.map((step, idx) => (
              <li key={idx} className="text-xs text-slate-300 flex items-start gap-2 bg-white/[0.02] p-2 rounded-lg border border-white/5">
                <span className="w-4 h-4 rounded-full bg-cyan-500/20 text-cyan-400 font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Common Errors & Safety Tips */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="glass-panel p-4 rounded-xl border border-rose-500/20 bg-rose-950/10">
            <h5 className="text-xs font-bold text-rose-400 uppercase flex items-center gap-1 mb-2">
              <ShieldAlert className="w-3.5 h-3.5" /> Erros Comuns
            </h5>
            <ul className="space-y-1 text-[11px] text-slate-300 list-disc list-inside">
              {ex.commonErrors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>

          <div className="glass-panel p-4 rounded-xl border border-cyan-500/20 bg-cyan-950/10">
            <h5 className="text-xs font-bold text-cyan-400 uppercase flex items-center gap-1 mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Dicas de Técnica
            </h5>
            <ul className="space-y-1 text-[11px] text-slate-300 list-disc list-inside">
              {ex.safetyTips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => {
            showToast(`Exercício "${ex.name}" adicionado à sua ficha de treino!`, 'success');
            setSelectedExerciseModal(null);
          }}
          className="w-full btn-primary py-3 rounded-xl flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" /> Adicionar ao Meu Treino
        </button>

      </div>
    </div>
  );
};
