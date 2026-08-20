import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Sparkles, X, Mail, Lock, User, KeyRound } from 'lucide-react';

export const AuthModal = () => {
  const { isAuthModalOpen, closeAuthModal, authMode, login, register } = useAuth();
  const [mode, setMode] = useState(authMode || 'login');
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'login') {
      login(email || 'atleta@athletichub.io', password);
    } else if (mode === 'register') {
      register(name || 'Novo Atleta', email || 'atleta@athletichub.io', password);
    } else {
      closeAuthModal();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="glass-card max-w-md w-full p-6 sm:p-8 border border-white/20 shadow-2xl relative bg-[#090e1e]/95 rounded-3xl">
        
        {/* Close Button */}
        <button
          onClick={closeAuthModal}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-400 to-purple-600 p-[1px] mx-auto mb-3">
            <div className="w-full h-full bg-[#090e1a] rounded-[15px] flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-cyan-400" />
            </div>
          </div>
          <h3 className="text-xl font-extrabold text-white">
            {mode === 'login' && 'Entrar no ATHLETIC HUB'}
            {mode === 'register' && 'Criar Conta de Atleta'}
            {mode === 'forgot' && 'Recuperar Senha'}
          </h3>
          <p className="text-xs text-slate-400 mt-1">Acesse sua plataforma de performance esportiva.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Nome Completo</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="Seu nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="glass-input pl-10"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">E-mail</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                placeholder="atleta@dominio.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="glass-input pl-10"
              />
            </div>
          </div>

          {mode !== 'forgot' && (
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Senha</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="glass-input pl-10"
                />
              </div>
            </div>
          )}

          {mode === 'login' && (
            <div className="text-right">
              <button
                type="button"
                onClick={() => setMode('forgot')}
                className="text-[11px] text-cyan-400 hover:underline font-semibold"
              >
                Esqueceu a senha?
              </button>
            </div>
          )}

          <button type="submit" className="w-full btn-primary py-3 rounded-xl mt-2">
            {mode === 'login' && 'Entrar na Plataforma'}
            {mode === 'register' && 'Criar Minha Conta'}
            {mode === 'forgot' && 'Enviar Instruções'}
          </button>
        </form>

        {/* Switch mode footer */}
        <div className="text-center mt-6 pt-4 border-t border-white/10 text-xs text-slate-400">
          {mode === 'login' && (
            <p>
              Não tem uma conta?{' '}
              <button onClick={() => setMode('register')} className="text-cyan-400 font-bold hover:underline">
                Cadastre-se grátis
              </button>
            </p>
          )}
          {mode === 'register' && (
            <p>
              Já possui conta?{' '}
              <button onClick={() => setMode('login')} className="text-cyan-400 font-bold hover:underline">
                Faça login
              </button>
            </p>
          )}
          {mode === 'forgot' && (
            <button onClick={() => setMode('login')} className="text-cyan-400 font-bold hover:underline">
              Voltar para o Login
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
