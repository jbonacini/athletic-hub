import { supabase, isSupabaseConfigured } from '../config/supabase';

export const AuthService = {
  async login(email, password) {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      return data.user;
    } else {
      // Fallback local session
      const mockUser = {
        id: 'usr_local_101',
        email,
        name: email.split('@')[0],
        isLoggedIn: true
      };
      localStorage.setItem('athletic_hub_auth', JSON.stringify(mockUser));
      return mockUser;
    }
  },

  async register(name, email, password) {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { name } }
      });
      if (error) throw error;
      return data.user;
    } else {
      const mockUser = {
        id: 'usr_local_101',
        email,
        name,
        isLoggedIn: true
      };
      localStorage.setItem('athletic_hub_auth', JSON.stringify(mockUser));
      return mockUser;
    }
  },

  async logout() {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem('athletic_hub_auth');
  },

  getCurrentUser() {
    const saved = localStorage.getItem('athletic_hub_auth');
    return saved ? JSON.parse(saved) : { isLoggedIn: false, email: null, name: '' };
  }
};
