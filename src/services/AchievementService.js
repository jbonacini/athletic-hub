import { achievementsList } from '../data/achievementsData';

export const AchievementService = {
  calculateAchievements(activities = [], userWorkouts = []) {
    const totalActivitiesCount = activities.length;
    const running5kCount = activities.filter((a) => a.sportId === 'running' && (a.distanceKm || 0) >= 5.0).length;
    const bodyWorkoutsCount = activities.filter((a) => a.sportId === 'bodybuilding').length;
    const totalKm = activities.reduce((acc, a) => acc + (a.distanceKm || 0), 0);

    return achievementsList.map((item) => {
      let currentCount = 0;
      let unlocked = false;

      if (item.id === 'first_step') {
        currentCount = totalActivitiesCount;
        unlocked = currentCount >= 1;
      } else if (item.id === 'run_5k_club') {
        currentCount = running5kCount;
        unlocked = currentCount >= 1;
      } else if (item.id === 'iron_lifter') {
        currentCount = bodyWorkoutsCount;
        unlocked = currentCount >= 5;
      } else if (item.id === 'km_100_club') {
        currentCount = Math.round(totalKm);
        unlocked = currentCount >= 100;
      } else if (item.id === 'streak_7_days') {
        currentCount = Math.min(7, totalActivitiesCount);
        unlocked = currentCount >= 7;
      } else {
        currentCount = item.currentCount || (item.unlocked ? item.requiredCount : 0);
        unlocked = item.unlocked;
      }

      const progress = Math.min(100, Math.round((currentCount / item.requiredCount) * 100));

      return {
        ...item,
        currentCount,
        progress,
        unlocked
      };
    });
  }
};
