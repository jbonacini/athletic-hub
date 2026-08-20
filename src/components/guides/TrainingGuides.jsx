import React, { useState } from 'react';
import { trainingGuidesDatabase, sportsList } from '../../data/guidesData';
import { BookOpen, CheckCircle, Clock, Calendar, Sparkles, ChevronRight, Award } from 'lucide-react';

export const TrainingGuides = () => {
  const [selectedSport, setSelectedSport] = useState('all');
  const [selectedGuide, setSelectedGuide] = useState(null);

  const filteredGuides = trainingGuidesDatabase.filter((guide) => {
    if (selectedSport !== 'all' && guide.sportId !== selectedSport) return false;
    return true;
  });

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="glass-card p-6 border border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-cyan-400" />
            <h2 className="text-xl font-extrabold text-white tracking-wide">BIBLIOTECA INTELIGENTE DE GUIAS DE TREINAMENTO</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">Programas completos estruturados por treinadores de elite.</p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSelectedSport('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition ${
              selectedSport === 'all'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            Todos os Esportes
          </button>
          {sportsList.slice(0, 4).map((s) => (
            <button
              key={s.id}
              onClick={() => setSelectedSport(s.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition ${
                selectedSport === s.id
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                  : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      {/* Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredGuides.map((guide) => (
          <div
            key={guide.id}
            className="glass-card p-6 border border-white/10 hover:border-cyan-400/40 transition flex flex-col justify-between space-y-4 bg-gradient-to-br from-[#0c1326] to-[#090e1a]"
          >
            <div className="relative h-44 rounded-2xl overflow-hidden border border-white/15">
              <img src={guide.coverImage} alt={guide.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090e1a] via-transparent to-transparent" />
              <span className="absolute top-3 left-3 text-[10px] font-extrabold px-3 py-1 rounded-full bg-cyan-500/30 text-cyan-200 border border-cyan-400/40">
                {guide.level}
              </span>
            </div>

            <div>
              <h3 className="text-lg font-extrabold text-white">{guide.title}</h3>
              <p className="text-xs text-slate-300 mt-1">{guide.subtitle}</p>
              <p className="text-xs text-slate-400 mt-2 line-clamp-2">{guide.description}</p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs text-slate-400">
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-cyan-400" /> {guide.duration}</span>
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-purple-400" /> {guide.sessionsPerWeek}x / semana</span>
              <button
                onClick={() => setSelectedGuide(guide)}
                className="text-cyan-400 font-bold hover:underline flex items-center gap-1"
              >
                Abrir Plano →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Guide Modal */}
      {selectedGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="glass-card max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 border border-white/20 shadow-2xl relative bg-[#090e1e]/95 rounded-3xl">
            <button
              onClick={() => setSelectedGuide(null)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white"
            >
              ✕
            </button>

            <h3 className="text-2xl font-black text-white">{selectedGuide.title}</h3>
            <p className="text-xs text-slate-300 mt-1">{selectedGuide.subtitle}</p>

            <div className="my-6 space-y-3">
              <h4 className="text-xs font-bold text-cyan-400 uppercase">OBJETIVOS DO PLANO:</h4>
              <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                {selectedGuide.objectives.map((obj, i) => (
                  <li key={i}>{obj}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold text-purple-400 uppercase">CRONOGRAMA SEMANAL DE EVOLUÇÃO:</h4>
              {selectedGuide.weeks.map((w, idx) => (
                <div key={idx} className="glass-panel p-3 rounded-xl border border-white/10 text-xs">
                  <span className="font-bold text-cyan-300">Semana {w.weekNum}: {w.focus}</span>
                  <p className="text-slate-300 mt-1">{w.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
