import React from 'react';
import { useApp } from '../../context/AppContext';
import { LayoutDashboard, Dumbbell, MapPin, TrendingUp, Plus } from 'lucide-react';

export const BottomNav = () => {
  const { activeTab, setActiveTab, setIsQuickActionOpen } = useApp();

  const navItems = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'workouts', label: 'Treinos', icon: Dumbbell },
    { id: 'orb_action', label: 'Nova Atividade', isOrb: true },
    { id: 'map', label: 'GPS', icon: MapPin },
    { id: 'evolution', label: 'Evolução', icon: TrendingUp },
  ];

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-lg">
      <div className="glass-card px-4 py-2 flex items-center justify-around rounded-full border border-white/15 shadow-2xl bg-[#090d1a]/85 backdrop-blur-2xl">
        {navItems.map((item) => {
          if (item.isOrb) {
            return (
              <button
                key={item.id}
                onClick={() => setIsQuickActionOpen(true)}
                title="Nova Atividade (+)"
                className="glowing-orb-btn -mt-6 group shadow-lg"
              >
                <Plus className="w-6 h-6 text-white group-hover:rotate-90 transition-transform duration-300" />
              </button>
            );
          }

          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all ${
                isActive
                  ? 'text-cyan-400 font-bold scale-105'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'drop-shadow-[0_0_8px_rgba(0,242,254,0.8)]' : ''}`} />
              <span className="text-[10px] font-semibold tracking-wide">{item.label}</span>
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f2fe]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
