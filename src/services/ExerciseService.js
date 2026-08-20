import { exercisesDatabase } from '../data/exercisesData';
import { supabase, isSupabaseConfigured } from '../config/supabase';

export const ExerciseService = {
  async searchExercises(query = '', filters = {}) {
    let list = [...exercisesDatabase];

    if (isSupabaseConfigured) {
      try {
        let req = supabase.from('exercises').select('*');
        if (filters.muscleGroup) req = req.eq('muscle_group_id', filters.muscleGroup);
        if (query) req = req.ilike('name', `%${query}%`);
        const { data, error } = await req;
        if (!error && data && data.length > 0) {
          return data;
        }
      } catch (e) {
        console.log('Usando base local de exercícios.');
      }
    }

    // Local Search & Filter logic
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (ex) =>
          ex.name.toLowerCase().includes(q) ||
          ex.muscleGroup.toLowerCase().includes(q) ||
          ex.equipment.toLowerCase().includes(q) ||
          ex.secondaryMuscles.some((m) => m.toLowerCase().includes(q))
      );
    }

    if (filters.muscleGroup) {
      list = list.filter((ex) => ex.muscleGroup === filters.muscleGroup);
    }

    if (filters.equipment) {
      list = list.filter((ex) => ex.equipment === filters.equipment);
    }

    if (filters.difficulty) {
      list = list.filter((ex) => ex.difficulty === filters.difficulty);
    }

    return list;
  },

  getExerciseById(id) {
    return exercisesDatabase.find((ex) => ex.id === id) || exercisesDatabase[0];
  }
};
