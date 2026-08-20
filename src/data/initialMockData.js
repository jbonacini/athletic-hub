export const initialUserProfile = {
  name: 'Alex Runner',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  dob: '1995-04-12',
  gender: 'male', // 'male' | 'female'
  height: 178, // cm
  weight: 74, // kg
  experienceLevel: 'Intermediário', // 'Iniciante' | 'Intermediário' | 'Avançado'
  preferredSports: ['running', 'bodybuilding', 'cycling'],
  mainGoal: 'Melhorar saúde e desempenho esportivo',
  weeklyFrequency: 4, // dias por semana
  location: 'São Paulo, SP'
};

export const initialActivities = [
  {
    id: 'act_101',
    sportId: 'running',
    title: 'Corrida Noturna no Parque',
    date: 'Hoje, 18:30',
    distanceKm: 6.42,
    durationSeconds: 2135, // 35:35
    paceMinKm: '5\'32"',
    speedKmh: 10.8,
    elevationM: 45,
    calories: 482,
    routePolyline: [
      [-23.5874, -46.6576],
      [-23.5890, -46.6590],
      [-23.5920, -46.6610],
      [-23.5940, -46.6580],
      [-23.5910, -46.6540],
      [-23.5874, -46.6576]
    ],
    records: ['Melhor 5K do mês']
  },
  {
    id: 'act_102',
    sportId: 'bodybuilding',
    title: 'Treino A - Peitoral, Deltoides & Tríceps',
    date: 'Ontem, 07:15',
    durationSeconds: 3300, // 55 min
    exercisesCount: 5,
    totalVolumeKg: 4850,
    calories: 360,
    exercisesCompleted: [
      { name: 'Supino Reto com Barra', sets: 4, reps: '10', maxWeight: 80 },
      { name: 'Supino Inclinado Halteres', sets: 4, reps: '12', maxWeight: 26 },
      { name: 'Desenvolvimento Halteres', sets: 3, reps: '10', maxWeight: 20 },
      { name: 'Elevação Lateral', sets: 4, reps: '15', maxWeight: 12 },
      { name: 'Tríceps Pulley Corda', sets: 4, reps: '12', maxWeight: 35 }
    ]
  },
  {
    id: 'act_103',
    sportId: 'cycling',
    title: 'Pedal de Treino na Ciclovia',
    date: '18 Ago, 06:30',
    distanceKm: 21.34,
    durationSeconds: 4207, // 1h 10m
    speedKmh: 18.3,
    elevationM: 110,
    calories: 620,
    routePolyline: [
      [-23.5617, -46.6560],
      [-23.5680, -46.6620],
      [-23.5750, -46.6710],
      [-23.5820, -46.6800],
      [-23.5617, -46.6560]
    ]
  }
];

export const initialScheduledWorkouts = [
  {
    id: 'sch_1',
    sportId: 'bodybuilding',
    title: 'Treino B - Dorsal, Bíceps & Lombar',
    date: 'Amanhã, 07:00',
    durationEst: '50 min',
    targetMuscles: ['Dorsal', 'Bíceps', 'Lombar'],
    exercises: [
      { exerciseId: 'lats_1', name: 'Puxada Alta pela Frente', sets: 4, reps: '10-12', weightKg: 60, restSec: 60 },
      { exerciseId: 'lats_2', name: 'Remada Curvada com Barra', sets: 4, reps: '8-10', weightKg: 50, restSec: 90 },
      { exerciseId: 'biceps_1', name: 'Rosca Direta Barra W', sets: 4, reps: '10', weightKg: 28, restSec: 60 },
      { exerciseId: 'biceps_2', name: 'Rosca Martelo', sets: 3, reps: '12', weightKg: 14, restSec: 60 }
    ]
  },
  {
    id: 'sch_2',
    sportId: 'running',
    title: 'Rodagem Regenerativa 5 KM',
    date: 'Sexta-feira, 18:00',
    durationEst: '30 min',
    targetDistanceKm: 5.0,
    targetPace: '5\'45" /km'
  }
];

export const initialUserWorkouts = [
  {
    id: 'usr_wk_1',
    title: 'Treino A - Peitoral Brutal & Tríceps',
    sportId: 'bodybuilding',
    createdAt: '2026-08-10',
    exercises: [
      { exerciseId: 'chest_1', name: 'Supino Reto com Barra', sets: 4, reps: '10', weightKg: 80, restSec: 90 },
      { exerciseId: 'chest_2', name: 'Supino Inclinado com Halteres', sets: 4, reps: '12', weightKg: 26, restSec: 60 },
      { exerciseId: 'chest_3', name: 'Crucifixo no Cabo (Crossover)', sets: 3, reps: '15', weightKg: 20, restSec: 45 },
      { exerciseId: 'triceps_1', name: 'Tríceps Pulley com Corda', sets: 4, reps: '12', weightKg: 35, restSec: 45 }
    ]
  },
  {
    id: 'usr_wk_2',
    title: 'Treino C - Leg Day Completo',
    sportId: 'bodybuilding',
    createdAt: '2026-08-12',
    exercises: [
      { exerciseId: 'quads_1', name: 'Agachamento Livre com Barra', sets: 4, reps: '8', weightKg: 100, restSec: 120 },
      { exerciseId: 'quads_2', name: 'Leg Press 45°', sets: 4, reps: '12', weightKg: 220, restSec: 90 },
      { exerciseId: 'hamstrings_1', name: 'Stiff com Halteres ou Barra', sets: 4, reps: '10', weightKg: 30, restSec: 75 },
      { exerciseId: 'glutes_1', name: 'Elevação Pélvica com Barra', sets: 4, reps: '12', weightKg: 90, restSec: 90 },
      { exerciseId: 'calves_1', name: 'Gêmeos em Pé na Máquina', sets: 4, reps: '20', weightKg: 60, restSec: 45 }
    ]
  }
];
