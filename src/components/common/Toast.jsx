import React from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, CheckCircle2, AlertCircle, Info } from 'lucide-react';

export const Toast = () => {
  const { notification } = useApp();

  if (!notification) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
    error: <AlertCircle className="w-5 h-5 text-rose-400" />,
    info: <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
  };

  return (
    <div className="fixed top-20 right-4 z-50 animate-in fade-in slide-in-from-top-4 duration-300 max-w-sm">
      <div className="glass-card p-4 flex items-center gap-3 border border-cyan-500/30 shadow-2xl shadow-cyan-500/10 bg-[#090e1e]/90">
        {icons[notification.type] || icons.info}
        <p className="text-xs font-semibold text-slate-100">{notification.message}</p>
      </div>
    </div>
  );
};
