import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { useAuth } from './AuthContext';
import { ProfileService } from '../services/ProfileService';
import { ActivityService } from '../services/ActivityService';
import { WorkoutService } from '../services/WorkoutService';
import { AchievementService } from '../services/AchievementService';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const { user } = useAuth();

  // Onboarding Status
  const [onboardingCompleted, setOnboardingCompleted] = useState(() => {
    const saved = localStorage.getItem('athletic_hub_onboarded');
    return saved ? JSON.parse(saved) : true;
  });

  // User Profile
  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('athletic_hub_profile');
    return saved ? JSON.parse(saved) : {
      name: user.name || 'Atleta',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      dob: '1995-04-12',
      gender: 'male',
      height: 178,
      weight: 74,
      experienceLevel: 'Intermediário',
      preferredSports: ['running', 'bodybuilding'],
      mainGoal: 'Melhorar saúde e desempenho esportivo',
      weeklyFrequency: 4,
      location: 'São Paulo, SP'
    };
  });

  // Navigation Tabs
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeSport, setActiveSport] = useState('bodybuilding');
  const [subTabBodybuilding, setSubTabBodybuilding] = useState('body');

  // Muscle & Exercise Selection State
  const [activeMuscleGroup, setActiveMuscleGroup] = useState('chest');
  const [selectedExerciseModal, setSelectedExerciseModal] = useState(null);

  // Active Workout Session
  const [activeWorkoutSession, setActiveWorkoutSession] = useState(null);

  // Quick Action Modal ("+" button)
  const [isQuickActionOpen, setIsQuickActionOpen] = useState(false);

  // Dynamic Activities & Workouts
  const [activities, setActivities] = useState([]);
  const [userWorkouts, setUserWorkouts] = useState([]);
  const [achievements, setAchievements] = useState([]);

  // Toast Notifications
  const [notification, setNotification] = useState(null);

  // Load User Data via Services on Mount / User change
  useEffect(() => {
    async function loadData() {
      const prof = await ProfileService.getProfile(user?.id);
      if (prof) setUserProfile(prof);

      const acts = await ActivityService.getActivities(user?.id);
      setActivities(acts || []);

      const wks = await WorkoutService.getUserWorkouts(user?.id);
      setUserWorkouts(wks || []);
    }
    loadData();
  }, [user]);

  // Recalculate Achievements dynamically based on Real Activity log
  useEffect(() => {
    const computed = AchievementService.calculateAchievements(activities, userWorkouts);
    setAchievements(computed);
  }, [activities, userWorkouts]);

  const showToast = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.log('Confetti effect');
    }
  };

  // Update Profile via ProfileService
  const updateProfile = async (updatedFields) => {
    const updated = await ProfileService.updateProfile(user?.id, updatedFields);
    setUserProfile(updated);
    showToast('Perfil atualizado com sucesso!', 'success');
  };

  // Complete Onboarding
  const completeOnboardingData = async (data) => {
    const updated = await ProfileService.updateProfile(user?.id, data);
    setUserProfile(updated);
    setOnboardingCompleted(true);
    triggerConfetti();
    showToast('🚀 Bem-vindo ao ATHLETIC HUB! Seu plano personalizado foi criado.', 'success');
  };

  // Add Real Activity via ActivityService
  const addActivity = async (newAct) => {
    const savedRecord = await ActivityService.saveActivity(user?.id, newAct);
    setActivities((prev) => [savedRecord, ...prev]);
    triggerConfetti();
    showToast(`🏆 Atividade "${savedRecord.title}" salva com sucesso!`, 'success');
  };

  // Save Custom Workout Ficha via WorkoutService
  const saveCustomWorkout = async (workoutData) => {
    const newWk = await WorkoutService.saveCustomWorkout(user?.id, workoutData);
    setUserWorkouts((prev) => [newWk, ...prev]);
    showToast(`Ficha de treino "${workoutData.title}" salva!`, 'success');
  };

  // Start Active Workout Session
  const startWorkoutSession = (workoutObj) => {
    setActiveWorkoutSession({
      workoutId: workoutObj.id,
      title: workoutObj.title,
      exercises: (workoutObj.exercises || []).map((ex) => ({
        ...ex,
        setsDone: 0,
        totalSets: Number(ex.sets) || 4,
        completed: false
      })),
      currentExerciseIndex: 0,
      startTime: Date.now(),
      elapsedSeconds: 0
    });
    setActiveTab('workouts');
    setSubTabBodybuilding('my_workouts');
    showToast(`⚡ Sessão de treino "${workoutObj.title}" iniciada!`, 'info');
  };

  const endWorkoutSession = async (finalStats) => {
    if (!activeWorkoutSession) return;
    const duration = Math.round((Date.now() - activeWorkoutSession.startTime) / 1000);
    
    await addActivity({
      sportId: 'bodybuilding',
      title: activeWorkoutSession.title,
      durationSeconds: duration,
      exercisesCount: activeWorkoutSession.exercises.length,
      totalVolumeKg: finalStats?.totalVolume || 3200,
      calories: Math.round(duration * 0.12)
    });

    setActiveWorkoutSession(null);
  };

  return (
    <AppContext.Provider
      value={{
        onboardingCompleted,
        setOnboardingCompleted,
        completeOnboardingData,
        userProfile,
        updateProfile,
        activeTab,
        setActiveTab,
        activeSport,
        setActiveSport,
        subTabBodybuilding,
        setSubTabBodybuilding,
        activeMuscleGroup,
        setActiveMuscleGroup,
        selectedExerciseModal,
        setSelectedExerciseModal,
        activeWorkoutSession,
        setActiveWorkoutSession,
        startWorkoutSession,
        endWorkoutSession,
        isQuickActionOpen,
        setIsQuickActionOpen,
        activities,
        addActivity,
        userWorkouts,
        saveCustomWorkout,
        achievements,
        notification,
        showToast,
        triggerConfetti
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
