import { supabase, isSupabaseConfigured } from '../config/supabase';
import { initialUserProfile } from '../data/initialMockData';

export const ProfileService = {
  async getProfile(userId) {
    if (isSupabaseConfigured && userId) {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (!error && data) return data;
    }

    const saved = localStorage.getItem('athletic_hub_profile');
    return saved ? JSON.parse(saved) : initialUserProfile;
  },

  async updateProfile(userId, profileData) {
    if (isSupabaseConfigured && userId) {
      const { data, error } = await supabase
        .from('profiles')
        .upsert({ id: userId, ...profileData, updated_at: new Date().toISOString() });

      if (error) console.error('Erro ao atualizar perfil no Supabase:', error);
    }

    localStorage.setItem('athletic_hub_profile', JSON.stringify(profileData));
    return profileData;
  }
};
