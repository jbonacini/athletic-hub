import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, Footprints, Dumbbell, Bike, Compass, Zap, Plus, Play, Sparkles } from 'lucide-react';

export const QuickActionModal = ({ isOpen, onClose }) => {
  const { setActiveTab, setActiveSport, setSubTabBodybuilding } = useApp();

  if (!isOpen) return null;

  const handleSelect = (sportId, actionType) => {
    onClose();
    if (['running', 'walking', 'cycling', 'hiking'].includes(sportId)) {
      setActiveSport(sportId);
      setActiveTab('map');
    } else if (sportId === 'bodybuilding') {
      setActiveSport('bodybuilding');
      setActiveTab('workouts');
      if (actionType === 'custom') setSubTabBodybuilding('create');
      else setSubTabBodybuilding('my_workouts');
    }
  };

  const activityOptions = [
    { id: 'running', name: 'Corrida', desc: 'Rastreamento GPS com ritmo e distância ao vivo', icon: Footprints, color: 'from-cyan-400 to-blue-500' },
    { id: 'walking', name: 'Caminhada', desc: 'Controle de percurso e queima de calorias', icon: Compass, color: 'from-emerald-400 to-teal-500' },
    { id: 'cycling', name: 'Ciclismo', desc: 'Velocidade, ganho de elevação e rota', icon: Bike, color: 'from-purple-500 to-pink-500' },
    { id: 'hiking', name: 'Trilha & Outdoor', desc: 'Mapa de altimetria e percurso na natureza', icon: Compass, color: 'from-amber-400 to-orange-500' },
    { id: 'bodybuilding', name: 'Musculação', desc: 'Execução de fichas com registro de cargas', icon: Dumbbell, color: 'from-indigo-500 to-purple-600' },
    { id: 'custom', name: 'Treino Personalizado', desc: 'Criar uma nova ficha do seu jeito', icon: Plus, color: 'from-pink-500 to-rose-600' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in">
      <div className="glass-card max-w-lg w-full p-6 sm:p-8 border border-cyan-500/40 shadow-2xl relative bg-[#090e1e]/95 rounded-3xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-400">NOVA ATIVIDADE</span>
        </div>

        <h3 className="text-2xl font-black text-white font-['Outfit']">O que você vai treinar agora?</h3>
        <p className="text-xs text-slate-400 mt-1 mb-6">Escolha a modalidade para iniciar o monitoramento ao vivo.</p>

        {/* Options Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {activityOptions.map((opt) => {
            const Icon = opt.icon;

            return (
              <button
                key={opt.id}
                onClick={() => handleSelect(opt.id, opt.id === 'custom' ? 'custom' : 'standard')}
                className="glass-panel p-4 rounded-2xl border border-white/10 hover:border-cyan-400/50 transition-all text-left flex items-start gap-3.5 bg-white/[0.02] hover:bg-white/[0.06] group"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${opt.color} p-[1px] shrink-0 shadow-md`}>
                  <div className="w-full h-full bg-[#090e1a] rounded-[11px] flex items-center justify-center text-white">
                    <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition">{opt.name}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">{opt.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
};
