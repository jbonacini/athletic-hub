import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { exercisesDatabase } from '../../data/exercisesData';
import { Plus, Trash2, Dumbbell, Save, Clock, Sparkles } from 'lucide-react';

export const WorkoutCreator = ({ onWorkoutCreated }) => {
  const { saveCustomWorkout } = useApp();

  const [title, setTitle] = useState('Meu Treino Personalizado');
  const [selectedSport, setSelectedSport] = useState('bodybuilding');
  const [selectedExercises, setSelectedExercises] = useState([
    { exerciseId: 'chest_1', name: 'Supino Reto com Barra', sets: 4, reps: '10', weightKg: 80, restSec: 90 },
    { exerciseId: 'chest_2', name: 'Supino Inclinado com Halteres', sets: 4, reps: '12', weightKg: 26, restSec: 60 }
  ]);

  const handleAddExercise = (exerciseObj) => {
    setSelectedExercises((prev) => [
      ...prev,
      {
        exerciseId: exerciseObj.id,
        name: exerciseObj.name,
        sets: exerciseObj.defaultSets || 4,
        reps: exerciseObj.defaultReps || '10',
        weightKg: 20,
        restSec: exerciseObj.defaultRest || 60
      }
    ]);
  };

  const handleRemoveExercise = (idx) => {
    setSelectedExercises((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleUpdateExercise = (idx, field, value) => {
    setSelectedExercises((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, [field]: value } : item))
    );
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (selectedExercises.length === 0) return;
    saveCustomWorkout({
      title,
      sportId: selectedSport,
      exercises: selectedExercises
    });
    if (onWorkoutCreated) onWorkoutCreated();
  };

  return (
    <div className="glass-card p-6 border border-white/10 space-y-6">
      
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <h3 className="text-lg font-extrabold text-white">CONSTRUTOR DE TREINOS PERSONALIZADOS</h3>
          </div>
          <p className="text-xs text-slate-400">Monte suas séries, repetições, cargas e tempo de descanso ideal.</p>
        </div>

        <button onClick={handleSave} className="btn-primary text-xs py-2 px-4">
          <Save className="w-4 h-4" /> Salvar Ficha de Treino
        </button>
      </div>

      {/* Workout Title Input */}
      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-1">Nome do Treino / Ficha:</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="glass-input"
          placeholder="Ex: Treino A - Peito & Tríceps"
        />
      </div>

      {/* Exercises List in Custom Workout */}
      <div className="space-y-3">
        <label className="block text-xs font-semibold text-slate-300">Exercícios Selecionados ({selectedExercises.length}):</label>
        
        {selectedExercises.map((item, idx) => (
          <div
            key={idx}
            className="glass-panel p-4 rounded-xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 bg-white/[0.02]"
          >
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <span className="w-7 h-7 rounded-lg bg-cyan-500/20 text-cyan-400 font-bold text-xs flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <span className="text-sm font-bold text-white">{item.name}</span>
            </div>

            {/* Set Config Inputs */}
            <div className="grid grid-cols-4 gap-2 w-full sm:w-auto text-center">
              <div>
                <span className="text-[9px] text-slate-400 font-bold block">SÉRIES</span>
                <input
                  type="number"
                  value={item.sets}
                  onChange={(e) => handleUpdateExercise(idx, 'sets', Number(e.target.value))}
                  className="w-14 bg-slate-900 border border-white/10 rounded px-1 py-0.5 text-xs text-white text-center"
                />
              </div>

              <div>
                <span className="text-[9px] text-slate-400 font-bold block">REPS</span>
                <input
                  type="text"
                  value={item.reps}
                  onChange={(e) => handleUpdateExercise(idx, 'reps', e.target.value)}
                  className="w-14 bg-slate-900 border border-white/10 rounded px-1 py-0.5 text-xs text-white text-center"
                />
              </div>

              <div>
                <span className="text-[9px] text-slate-400 font-bold block">CARGA (KG)</span>
                <input
                  type="number"
                  value={item.weightKg}
                  onChange={(e) => handleUpdateExercise(idx, 'weightKg', Number(e.target.value))}
                  className="w-14 bg-slate-900 border border-white/10 rounded px-1 py-0.5 text-xs text-cyan-300 font-bold text-center"
                />
              </div>

              <div>
                <span className="text-[9px] text-slate-400 font-bold block">DESCANSO(S)</span>
                <input
                  type="number"
                  value={item.restSec}
                  onChange={(e) => handleUpdateExercise(idx, 'restSec', Number(e.target.value))}
                  className="w-14 bg-slate-900 border border-white/10 rounded px-1 py-0.5 text-xs text-purple-300 font-bold text-center"
                />
              </div>
            </div>

            <button
              onClick={() => handleRemoveExercise(idx)}
              className="p-2 text-rose-400 hover:bg-rose-500/20 rounded-lg transition"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Add Exercise Pick Selector */}
      <div className="pt-4 border-t border-white/10">
        <label className="block text-xs font-semibold text-slate-300 mb-2">+ Adicionar Exercício da Biblioteca:</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-44 overflow-y-auto pr-1">
          {exercisesDatabase.slice(0, 8).map((ex) => (
            <button
              key={ex.id}
              onClick={() => handleAddExercise(ex)}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-left text-xs font-medium text-slate-200 hover:border-cyan-400/40 hover:bg-white/10 flex items-center justify-between transition"
            >
              <span>{ex.name}</span>
              <Plus className="w-3.5 h-3.5 text-cyan-400" />
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};
