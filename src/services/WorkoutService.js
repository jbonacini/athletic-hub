import { supabase, isSupabaseConfigured } from '../config/supabase';
import { initialUserWorkouts } from '../data/initialMockData';

export const WorkoutService = {
  async getUserWorkouts(userId) {
    if (isSupabaseConfigured && userId) {
      try {
        const { data, error } = await supabase
          .from('user_workouts')
          .select('*')
          .eq('user_id', userId);

        if (!error && data && data.length > 0) return data;
      } catch (e) {
        console.log('Usando fichas salvas localmente.');
      }
    }

    const saved = localStorage.getItem('athletic_hub_user_workouts');
    return saved ? JSON.parse(saved) : initialUserWorkouts;
  },

  async saveCustomWorkout(userId, workoutObj) {
    const newWk = {
      id: 'usr_wk_' + Date.now(),
      user_id: userId || 'usr_local_101',
      title: workoutObj.title || 'Novo Treino',
      sport_id: workoutObj.sportId || 'bodybuilding',
      exercises: workoutObj.exercises || [],
      created_at: new Date().toISOString()
    };

    const currentList = await this.getUserWorkouts(userId);
    const updated = [newWk, ...currentList];
    localStorage.setItem('athletic_hub_user_workouts', JSON.stringify(updated));

    if (isSupabaseConfigured && navigator.onLine) {
      try {
        await supabase.from('user_workouts').insert([newWk]);
      } catch (e) {
        console.error('Erro ao salvar treino no Supabase:', e);
      }
    }

    return newWk;
  },

  async logWorkoutSet(userId, workoutId, exerciseId, setNumber, reps, weightKg) {
    const setRecord = {
      id: 'set_' + Date.now(),
      user_id: userId || 'usr_local_101',
      workout_id: workoutId,
      exercise_id: exerciseId,
      set_number: setNumber,
      reps,
      weight_kg: weightKg,
      created_at: new Date().toISOString()
    };

    if (isSupabaseConfigured && navigator.onLine) {
      try {
        await supabase.from('workout_sets').insert([setRecord]);
      } catch (e) {
        console.error('Erro ao registrar série no Supabase:', e);
      }
    }

    return setRecord;
  }
};
