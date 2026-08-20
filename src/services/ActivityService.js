import { supabase, isSupabaseConfigured } from '../config/supabase';
import { initialActivities } from '../data/initialMockData';
import { SyncManager } from './SyncManager';

export const ActivityService = {
  async getActivities(userId) {
    if (isSupabaseConfigured && userId) {
      try {
        const { data, error } = await supabase
          .from('activities')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: false });

        if (!error && data && data.length > 0) return data;
      } catch (e) {
        console.log('Usando atividades armazenadas localmente.');
      }
    }

    const saved = localStorage.getItem('athletic_hub_activities');
    return saved ? JSON.parse(saved) : initialActivities;
  },

  async saveActivity(userId, activityObj) {
    const activityRecord = {
      id: 'act_' + Date.now(),
      user_id: userId || 'usr_local_101',
      title: activityObj.title || 'Atividade Esportiva',
      sport_id: activityObj.sportId || 'running',
      distance_km: Number(activityObj.distanceKm) || 0,
      duration_seconds: Number(activityObj.durationSeconds) || 0,
      pace_min_km: activityObj.paceMinKm || '0\'00"',
      speed_kmh: Number(activityObj.speedKmh) || 0,
      elevation_m: Number(activityObj.elevationM) || 0,
      calories: Number(activityObj.calories) || 0,
      total_volume_kg: Number(activityObj.totalVolumeKg) || 0,
      exercises_count: Number(activityObj.exercisesCount) || 0,
      date: 'Hoje, ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      routePolyline: activityObj.routePolyline || []
    };

    // Save locally
    const currentList = await this.getActivities(userId);
    const updated = [activityRecord, ...currentList];
    localStorage.setItem('athletic_hub_activities', JSON.stringify(updated));

    // Try Supabase or enqueue offline
    if (navigator.onLine && isSupabaseConfigured) {
      try {
        await supabase.from('activities').insert([activityRecord]);
      } catch (e) {
        SyncManager.enqueueOfflineActivity(activityRecord);
      }
    } else {
      SyncManager.enqueueOfflineActivity(activityRecord);
    }

    return activityRecord;
  }
};
