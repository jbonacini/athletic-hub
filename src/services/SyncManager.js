import { supabase, isSupabaseConfigured } from '../config/supabase';

export const SyncManager = {
  getOfflineQueue() {
    const saved = localStorage.getItem('athletic_hub_offline_queue');
    return saved ? JSON.parse(saved) : [];
  },

  enqueueOfflineActivity(activityObj) {
    const queue = this.getOfflineQueue();
    queue.push({
      id: 'offline_' + Date.now(),
      data: activityObj,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('athletic_hub_offline_queue', JSON.stringify(queue));
    console.log('Atividade salva na fila offline.');
  },

  async syncPendingData() {
    if (!navigator.onLine || !isSupabaseConfigured) return;

    const queue = this.getOfflineQueue();
    if (queue.length === 0) return;

    console.log(`Sincronizando ${queue.length} atividades salvas offline...`);

    const remainingQueue = [];
    for (const item of queue) {
      try {
        const { error } = await supabase.from('activities').insert([item.data]);
        if (error) remainingQueue.push(item);
      } catch (e) {
        remainingQueue.push(item);
      }
    }

    localStorage.setItem('athletic_hub_offline_queue', JSON.stringify(remainingQueue));
  }
};

// Listen to online event for automatic sync
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    SyncManager.syncPendingData();
  });
}
