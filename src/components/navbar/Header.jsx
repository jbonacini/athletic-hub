import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { useDevice } from '../../context/DeviceContext';
import { Sparkles, Search, Bell, Dumbbell, Footprints, Bike, User, LogOut, Smartphone, Monitor, Download } from 'lucide-react';
import { sportsList } from '../../data/guidesData';

export const Header = () => {
  const { userProfile, setActiveTab, activeSport, setActiveSport, setOnboardingCompleted } = useApp();
  const { user, logout, openAuthModal } = useAuth();
  const { deviceMode, setDeviceMode, setIsPwaModalOpen } = useDevice();

  const [searchQuery, setSearchQuery] = useState('');
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full px-4 py-3 bg-opacity-80 backdrop-blur-xl border-b border-white/10 bg-[#060913]/70">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Brand / Logo */}
        <div 
          onClick={() => setActiveTab('dashboard')} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-400 via-blue-600 to-purple-600 p-[1px] shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#090e1a] rounded-[11px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-wider text-white flex items-center gap-1.5 font-['Outfit']">
              ATHLETIC<span className="text-gradient-cyan">HUB</span>
            </h1>
            <p className="text-[10px] text-cyan-400/80 tracking-widest font-semibold uppercase">PRO PERFORMANCE</p>
          </div>
        </div>

        {/* DEVICE MODE TOGGLE (Desktop Web / Android / iPhone) */}
        <div className="flex items-center p-1 rounded-full bg-white/5 border border-white/10 shadow-inner">
          <button
            onClick={() => setDeviceMode('desktop')}
            className={`px-3 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 transition ${
              deviceMode === 'desktop'
                ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Versão Web Desktop"
          >
            <Monitor className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Web</span>
          </button>

          <button
            onClick={() => setDeviceMode('android')}
            className={`px-3 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 transition ${
              deviceMode === 'android'
                ? 'bg-gradient-to-r from-emerald-400 to-teal-500 text-black shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Versão Android App"
          >
            <Smartphone className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Android</span>
          </button>

          <button
            onClick={() => setDeviceMode('ios')}
            className={`px-3 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 transition ${
              deviceMode === 'ios'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Versão iOS iPhone"
          >
            <Smartphone className="w-3.5 h-3.5" /> <span className="hidden sm:inline">iOS</span>
          </button>
        </div>

        {/* Download App Button */}
        <button
          onClick={() => setIsPwaModalOpen(true)}
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 text-xs font-bold hover:bg-cyan-500/30 transition"
        >
          <Download className="w-3.5 h-3.5 text-cyan-400" /> Baixar App
        </button>

        {/* Right Actions: Notifications & User Profile */}
        <div className="flex items-center gap-3">
          
          <button className="relative p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/15 text-slate-300 transition">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cyan-400" />
          </button>

          {/* User Profile Pill & Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2.5 p-1.5 pr-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/15 transition cursor-pointer"
            >
              <img
                src={userProfile.avatar}
                alt={userProfile.name}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-cyan-400/40"
              />
              <div className="text-left hidden sm:block">
                <p className="text-xs font-bold text-white leading-tight">{userProfile.name}</p>
                <p className="text-[10px] text-cyan-400 font-medium">{userProfile.location || 'São Paulo, SP'}</p>
              </div>
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-56 glass-card p-2 shadow-2xl border border-white/15 z-50">
                <div className="p-2 border-b border-white/10">
                  <p className="text-xs font-bold text-white">{userProfile.name}</p>
                  <p className="text-[10px] text-slate-400">{user.email || 'alex.runner@athletichub.io'}</p>
                </div>

                <button
                  onClick={() => {
                    setActiveTab('profile');
                    setShowProfileMenu(false);
                  }}
                  className="w-full text-left px-3 py-2 text-xs text-slate-200 hover:bg-white/10 rounded-lg flex items-center gap-2 transition"
                >
                  <User className="w-3.5 h-3.5 text-cyan-400" /> Meu Perfil
                </button>

                <button
                  onClick={() => {
                    setOnboardingCompleted(false);
                    setShowProfileMenu(false);
                  }}
                  className="w-full text-left px-3 py-2 text-xs text-slate-200 hover:bg-white/10 rounded-lg flex items-center gap-2 transition"
                >
                  <Sparkles className="w-3.5 h-3.5 text-purple-400" /> Refazer Onboarding
                </button>

                <button
                  onClick={() => {
                    logout();
                    openAuthModal('login');
                    setShowProfileMenu(false);
                  }}
                  className="w-full text-left px-3 py-2 text-xs text-rose-400 hover:bg-rose-500/20 rounded-lg flex items-center gap-2 transition mt-1"
                >
                  <LogOut className="w-3.5 h-3.5" /> Sair da Conta
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </header>
  );
};
