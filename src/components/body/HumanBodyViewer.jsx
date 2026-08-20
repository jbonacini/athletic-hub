import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { vectorAnatomyPaths } from '../../data/muscleMapData';
import { exercisesDatabase, muscleGroupsList } from '../../data/exercisesData';
import { Sparkles, RefreshCw, Dumbbell, Info, User, ChevronRight } from 'lucide-react';

export const HumanBodyViewer = () => {
  const { userProfile, activeMuscleGroup, setActiveMuscleGroup, setSelectedExerciseModal } = useApp();

  const [gender, setGender] = useState(userProfile.gender || 'male'); // 'male' | 'female'
  const [view, setView] = useState('front'); // 'front' | 'back'
  const [hoveredMuscle, setHoveredMuscle] = useState(null);

  const currentAnatomy = vectorAnatomyPaths[gender]?.[view] || vectorAnatomyPaths.male.front;
  const selectedMuscleInfo = muscleGroupsList.find((m) => m.id === activeMuscleGroup) || muscleGroupsList[0];
  const matchingExercises = exercisesDatabase.filter((ex) => ex.muscleGroup === activeMuscleGroup);

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-300">
      
      {/* Header & Gender/View Controls */}
      <div className="glass-card p-6 border border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Dumbbell className="w-6 h-6 text-cyan-400" />
            <h2 className="text-xl font-extrabold text-white tracking-wide">MOTOR ANATÔMICO VETORIAL INTERATIVO</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Clique em qualquer região muscular do corpo vetorial para ver a ficha técnica e exercícios.
          </p>
        </div>

        {/* Toggles (Male/Female & Front/Back) */}
        <div className="flex items-center gap-3">
          <div className="flex items-center p-1 rounded-xl bg-white/5 border border-white/10">
            <button
              onClick={() => setGender('male')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                gender === 'male' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Masculino
            </button>
            <button
              onClick={() => setGender('female')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                gender === 'female' ? 'bg-purple-500/20 text-purple-300 border border-purple-400/40 shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Feminino
            </button>
          </div>

          <button
            onClick={() => setView(view === 'front' ? 'back' : 'front')}
            className="btn-ghost text-xs flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5 text-cyan-400" /> Vista: <strong className="text-white uppercase">{view === 'front' ? 'Frente' : 'Costas'}</strong>
          </button>
        </div>
      </div>

      {/* Main Grid: Pure Vector SVG Body (Left) & Exercises Panel (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Vector SVG Anatomical Display */}
        <div className="lg:col-span-5 glass-card p-6 flex flex-col items-center justify-center relative min-h-[480px] bg-gradient-to-b from-[#080d19] via-[#0b1428] to-[#060913] border border-white/15 overflow-hidden">
          
          {/* Ambient Glow Effects */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

          {/* Pure SVG Human Anatomy Illustration */}
          <div className="relative w-full max-w-[280px] h-[400px] flex items-center justify-center">
            <svg
              viewBox="0 0 200 420"
              className="w-full h-full drop-shadow-[0_0_20px_rgba(0,242,254,0.15)]"
            >
              <defs>
                <filter id="neonGlowCyan" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <filter id="neonGlowPink" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Grid Tech Accent Lines */}
              <circle cx="100" cy="48" r="28" fill="none" stroke="rgba(0, 242, 254, 0.15)" strokeDasharray="2,2" />
              <line x1="100" y1="10" x2="100" y2="410" stroke="rgba(255, 255, 255, 0.05)" strokeDasharray="3,3" />

              {/* Base Body Silhouette Outline */}
              <path
                d={currentAnatomy.bodyOutline}
                fill="rgba(15, 23, 42, 0.75)"
                stroke="rgba(255, 255, 255, 0.25)"
                strokeWidth="1.5"
              />

              {/* Render Interactive Muscle Vector Paths */}
              {currentAnatomy.muscles.map((muscle) => {
                const isSelected = activeMuscleGroup === muscle.id;
                const isHovered = hoveredMuscle === muscle.id;

                const getFillColor = () => {
                  if (isSelected) return 'rgba(255, 0, 128, 0.65)';
                  if (isHovered) return 'rgba(0, 242, 254, 0.55)';
                  return 'rgba(0, 242, 254, 0.15)';
                };

                const getStrokeColor = () => {
                  if (isSelected) return '#FF0080';
                  if (isHovered) return '#00F2FE';
                  return 'rgba(0, 242, 254, 0.4)';
                };

                const filterStyle = isSelected
                  ? 'url(#neonGlowPink)'
                  : isHovered
                  ? 'url(#neonGlowCyan)'
                  : undefined;

                return (
                  <g
                    key={muscle.id}
                    onClick={() => setActiveMuscleGroup(muscle.id)}
                    onMouseEnter={() => setHoveredMuscle(muscle.id)}
                    onMouseLeave={() => setHoveredMuscle(null)}
                    className="cursor-pointer transition-all duration-300"
                  >
                    {muscle.pathLeft && (
                      <path
                        d={muscle.pathLeft}
                        fill={getFillColor()}
                        stroke={getStrokeColor()}
                        strokeWidth={isSelected || isHovered ? "2" : "1"}
                        filter={filterStyle}
                      />
                    )}
                    {muscle.pathRight && (
                      <path
                        d={muscle.pathRight}
                        fill={getFillColor()}
                        stroke={getStrokeColor()}
                        strokeWidth={isSelected || isHovered ? "2" : "1"}
                        filter={filterStyle}
                      />
                    )}
                    {muscle.pathCenter && (
                      <path
                        d={muscle.pathCenter}
                        fill={getFillColor()}
                        stroke={getStrokeColor()}
                        strokeWidth={isSelected || isHovered ? "2" : "1"}
                        filter={filterStyle}
                      />
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Active Muscle Info Footer */}
          <div className="mt-3 text-center z-10">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">REGIÃO SELECIONADA</span>
            <h3 className="text-xl font-black text-cyan-400 uppercase tracking-wider">{selectedMuscleInfo.name}</h3>
          </div>

        </div>

        {/* Exercises Panel */}
        <div className="lg:col-span-7 glass-card p-6 border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-widest">EXERCÍCIOS CORRESPONDENTES</span>
              <h3 className="text-xl font-extrabold text-white">{selectedMuscleInfo.name}</h3>
            </div>

            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              {matchingExercises.length} Exercícios
            </span>
          </div>

          {/* Exercises Feed */}
          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
            {matchingExercises.length > 0 ? (
              matchingExercises.map((ex) => (
                <div
                  key={ex.id}
                  className="glass-panel p-4 rounded-2xl border border-white/10 hover:border-cyan-400/40 transition flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/[0.02]"
                >
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <img
                      src={ex.videoUrl}
                      alt={ex.name}
                      className="w-16 h-16 rounded-xl object-cover border border-white/15 shadow-md"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-white">{ex.name}</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">Equipamento: <span className="text-slate-200">{ex.equipment}</span></p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300">
                          {ex.difficulty}
                        </span>
                        <span className="text-[10px] font-medium text-slate-400">
                          {ex.defaultSets} séries x {ex.defaultReps} reps
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedExerciseModal(ex)}
                    className="btn-ghost text-xs py-2 px-3 w-full sm:w-auto justify-center"
                  >
                    <Info className="w-3.5 h-3.5 text-cyan-400" /> Abrir Ficha
                  </button>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-slate-400 text-xs">
                Nenhum exercício cadastrado para este grupo muscular.
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
