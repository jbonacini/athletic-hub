import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { User, Save, Sparkles, Scale, HeartPulse, Trophy, RefreshCcw } from 'lucide-react';

export const UserProfile = () => {
  const { userProfile, updateProfile, setOnboardingCompleted } = useApp();

  const [formData, setFormData] = useState({ ...userProfile });

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(formData);
  };

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-300 max-w-4xl mx-auto">
      
      {/* Profile Banner */}
      <div className="glass-card p-6 sm:p-8 border border-white/10 flex flex-col sm:flex-row items-center gap-6 bg-gradient-to-r from-slate-900 via-[#0a1329] to-purple-950/40">
        <img
          src={formData.avatar}
          alt={formData.name}
          className="w-24 h-24 rounded-full object-cover ring-4 ring-cyan-400/40 shadow-2xl"
        />

        <div className="text-center sm:text-left flex-1">
          <h2 className="text-2xl font-extrabold text-white">{formData.name}</h2>
          <p className="text-xs text-cyan-400 font-semibold mt-1">{formData.mainGoal}</p>
          
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-3">
            <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-white/10 text-slate-200 border border-white/10">
              {formData.height} cm • {formData.weight} kg
            </span>
            <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
              {formData.experienceLevel}
            </span>
          </div>
        </div>

        <button onClick={() => setOnboardingCompleted(false)} className="btn-ghost text-xs">
          <RefreshCcw className="w-3.5 h-3.5" /> Refazer Configuração
        </button>
      </div>

      {/* Edit Profile Form */}
      <form onSubmit={handleSave} className="glass-card p-6 border border-white/10 space-y-6">
        <h3 className="text-lg font-bold text-white border-b border-white/10 pb-3 flex items-center gap-2">
          <User className="w-5 h-5 text-cyan-400" /> EDITAR DADOS BIOMÉTRICOS & METAS
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Nome Completo</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="glass-input"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Data de Nascimento</label>
            <input
              type="date"
              value={formData.dob}
              onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
              className="glass-input"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Altura (cm)</label>
            <input
              type="number"
              value={formData.height}
              onChange={(e) => setFormData({ ...formData, height: Number(e.target.value) })}
              className="glass-input"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Peso (kg)</label>
            <input
              type="number"
              value={formData.weight}
              onChange={(e) => setFormData({ ...formData, weight: Number(e.target.value) })}
              className="glass-input"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Objetivo Principal</label>
          <input
            type="text"
            value={formData.mainGoal}
            onChange={(e) => setFormData({ ...formData, mainGoal: e.target.value })}
            className="glass-input"
          />
        </div>

        <button type="submit" className="w-full btn-primary py-3 rounded-xl">
          <Save className="w-4 h-4" /> Salvar Alterações no Perfil
        </button>
      </form>

    </div>
  );
};
