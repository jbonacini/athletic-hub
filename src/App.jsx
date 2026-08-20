import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { AppProvider, useApp } from './context/AppContext';
import { DeviceProvider } from './context/DeviceContext';
import { MobileFrameSimulator } from './components/mobile/MobileFrameSimulator';
import { PwaInstallModal } from './components/mobile/PwaInstallModal';

import { Header } from './components/navbar/Header';
import { BottomNav } from './components/navbar/BottomNav';
import { Toast } from './components/common/Toast';
import { OnboardingModal } from './components/onboarding/OnboardingModal';
import { AuthModal } from './components/auth/AuthModal';
import { ExerciseDetailModal } from './components/body/ExerciseDetailModal';
import { QuickActionModal } from './components/dashboard/QuickActionModal';

import { DashboardHome } from './components/dashboard/DashboardHome';
import { WorkoutsMainView } from './components/workouts/WorkoutsMainView';
import { GpsMapTracker } from './components/map/GpsMapTracker';
import { EvolutionStats } from './components/evolution/EvolutionStats';
import { TrainingGuides } from './components/guides/TrainingGuides';
import { AchievementsGrid } from './components/achievements/AchievementsGrid';
import { UserProfile } from './components/profile/UserProfile';

const AppContent = () => {
  const { activeTab, isQuickActionOpen, setIsQuickActionOpen } = useApp();

  return (
    <MobileFrameSimulator>
      <div className="min-h-screen bg-[#060913] text-slate-100 flex flex-col font-['Outfit']">
        <Header />
        <Toast />

        {/* Main Viewport Container */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 pt-6">
          {activeTab === 'dashboard' && <DashboardHome />}
          {activeTab === 'workouts' && <WorkoutsMainView />}
          {activeTab === 'map' && <GpsMapTracker />}
          {activeTab === 'evolution' && <EvolutionStats />}
          {activeTab === 'guides' && <TrainingGuides />}
          {activeTab === 'achievements' && <AchievementsGrid />}
          {activeTab === 'profile' && <UserProfile />}
        </main>

        {/* Floating Bottom Nav & Modals */}
        <BottomNav />
        <OnboardingModal />
        <AuthModal />
        <ExerciseDetailModal />
        <PwaInstallModal />
        <QuickActionModal isOpen={isQuickActionOpen} onClose={() => setIsQuickActionOpen(false)} />
      </div>
    </MobileFrameSimulator>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <DeviceProvider>
          <AppContent />
        </DeviceProvider>
      </AppProvider>
    </AuthProvider>
  );
}
