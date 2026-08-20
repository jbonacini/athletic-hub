import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, ArrowRight, ArrowLeft, Check, User, Dumbbell, Target, Calendar, Activity } from 'lucide-react';
import { sportsList } from '../../data/guidesData';

export const OnboardingModal = () => {
  const { onboardingCompleted, completeOnboardingData } = useApp();
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    name: 'Alex Runner',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    dob: '1995-04-12',
    gender: 'male',
    height: 178,
    weight: 74,
    experienceLevel: 'Intermediário',
    preferredSports: ['running', 'bodybuilding'],
    mainGoal: 'Melhorar desempenho esportivo',
    weeklyFrequency: 4
  });

  if (onboardingCompleted) return null;

  const totalSteps = 4;

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
    else completeOnboardingData(formData);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const goalsOptions = [
    'Melhorar condicionamento',
    'Ganhar força & hipertrofia',
    'Melhorar resistência aeróbica',
    'Aumentar desempenho esportivo',
    'Criar rotina de exercícios',
    'Preparar-se para uma prova (5k / 10k / Maratona)',
    'Melhorar saúde e qualidade de vida'
  ];

  const avatarsList = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="glass-card max-w-xl w-full p-6 sm:p-8 border border-white/20 shadow-2xl relative bg-[#090e1e]/95 rounded-3xl overflow-hidden">
        
        {/* Ambient Top Glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 rounded-full bg-purple-500/20 blur-3xl" />

        {/* Header Progress */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
            <h2 className="text-lg font-bold text-white tracking-wide">CONFIGURAÇÃO INICIAL</h2>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
            Passo {step} de {totalSteps}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-white/10 h-1.5 rounded-full mb-8 overflow-hidden">
          <div
            className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 h-full transition-all duration-300"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>

        {/* STEP 1: Dados Pessoais & Foto */}
        {step === 1 && (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
            <div>
              <h3 className="text-xl font-extrabold text-white">Quem é o atleta? 🏃‍♂️</h3>
              <p className="text-xs text-slate-400">Personalize sua conta para gerar recomendações sob medida.</p>
            </div>

            {/* Avatar Select */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">Escolha seu Avatar:</label>
              <div className="flex gap-3">
                {avatarsList.map((imgUrl, i) => (
                  <img
                    key={i}
                    src={imgUrl}
                    alt="avatar"
                    onClick={() => setFormData({ ...formData, avatar: imgUrl })}
                    className={`w-14 h-14 rounded-full object-cover cursor-pointer border-2 transition-all ${
                      formData.avatar === imgUrl ? 'border-cyan-400 scale-110 shadow-lg shadow-cyan-500/40' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Input Name & DOB */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Nome Completo</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="glass-input"
                  placeholder="Seu nome"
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
            </div>

            {/* Sexo (Masculino / Feminino) */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">Representação Anatômica Preferida:</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, gender: 'male' })}
                  className={`p-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-2 ${
                    formData.gender === 'male'
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-400 shadow-md shadow-cyan-500/20'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <User className="w-4 h-4" /> Corpo Masculino
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, gender: 'female' })}
                  className={`p-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-2 ${
                    formData.gender === 'female'
                      ? 'bg-purple-500/20 border-purple-400 text-purple-400 shadow-md shadow-purple-500/20'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <User className="w-4 h-4" /> Corpo Feminino
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Biometria & Nível */}
        {step === 2 && (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
            <div>
              <h3 className="text-xl font-extrabold text-white">Sua Biometria & Nível ⚖️</h3>
              <p className="text-xs text-slate-400">Usado para calcular estimativa de calorias e cargas recomendadas.</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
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
              <label className="block text-xs font-semibold text-slate-300 mb-2">Nível de Experiência Esportiva:</label>
              <div className="grid grid-cols-3 gap-3">
                {['Iniciante', 'Intermediário', 'Avançado'].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setFormData({ ...formData, experienceLevel: lvl })}
                    className={`p-3 rounded-xl border text-xs font-bold transition ${
                      formData.experienceLevel === lvl
                        ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black border-cyan-400 shadow-md shadow-cyan-500/30'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Modalidades Esportivas */}
        {step === 3 && (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
            <div>
              <h3 className="text-xl font-extrabold text-white">Suas Modalidades 🚴‍♀️🏋️‍♂️</h3>
              <p className="text-xs text-slate-400">Selecione quais esportes você pratica ou deseja iniciar.</p>
            </div>

            <div className="grid grid-cols-2 gap-3 max-h-56 overflow-y-auto pr-1">
              {sportsList.map((sport) => {
                const isSelected = formData.preferredSports.includes(sport.id);
                return (
                  <button
                    key={sport.id}
                    type="button"
                    onClick={() => {
                      const exists = formData.preferredSports.includes(sport.id);
                      const updated = exists
                        ? formData.preferredSports.filter((s) => s !== sport.id)
                        : [...formData.preferredSports, sport.id];
                      setFormData({ ...formData, preferredSports: updated });
                    }}
                    className={`p-3 rounded-xl border text-left text-xs font-bold flex items-center justify-between transition ${
                      isSelected
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-sm shadow-cyan-500/20'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span>{sport.name}</span>
                    {isSelected && <Check className="w-4 h-4 text-cyan-400" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 4: Meta Principal & Frequência */}
        {step === 4 && (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
            <div>
              <h3 className="text-xl font-extrabold text-white">Objetivo & Frequência 🎯</h3>
              <p className="text-xs text-slate-400">Qual é a sua grande meta atual?</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">Objetivo Principal:</label>
              <div className="space-y-2">
                {goalsOptions.map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => setFormData({ ...formData, mainGoal: goal })}
                    className={`w-full p-2.5 rounded-xl border text-left text-xs font-semibold flex items-center justify-between transition ${
                      formData.mainGoal === goal
                        ? 'bg-gradient-to-r from-purple-600/30 to-pink-600/30 border-purple-400 text-white shadow-sm'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span>{goal}</span>
                    {formData.mainGoal === goal && <Check className="w-4 h-4 text-purple-400" />}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                Frequência de Treino Semanal: <span className="text-cyan-400 font-bold">{formData.weeklyFrequency} dias / semana</span>
              </label>
              <input
                type="range"
                min="1"
                max="7"
                value={formData.weeklyFrequency}
                onChange={(e) => setFormData({ ...formData, weeklyFrequency: Number(e.target.value) })}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>
          </div>
        )}

        {/* Footer Navigation Controls */}
        <div className="flex items-center justify-between mt-8 pt-4 border-t border-white/10">
          <button
            onClick={handleBack}
            disabled={step === 1}
            className={`btn-ghost ${step === 1 ? 'opacity-40 cursor-not-allowed' : ''}`}
          >
            <ArrowLeft className="w-4 h-4" /> Voltar
          </button>

          <button onClick={handleNext} className="btn-primary">
            {step === totalSteps ? 'Finalizar & Abrir Hub' : 'Próximo'} <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
