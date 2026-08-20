export const sportsList = [
  { id: 'running', name: 'Corrida', icon: 'Footprints', badge: 'Popular', color: '#00F2FE' },
  { id: 'bodybuilding', name: 'Musculação', icon: 'Dumbbell', badge: 'Destaque', color: '#7928CA' },
  { id: 'cycling', name: 'Ciclismo', icon: 'Bike', badge: 'Novo', color: '#00FF87' },
  { id: 'hiking', name: 'Trilhas & Caminhada', icon: 'Compass', badge: 'Outdoor', color: '#F59E0B' },
  { id: 'swimming', name: 'Natação', icon: 'Waves', badge: 'Aquático', color: '#3B82F6' },
  { id: 'functional', name: 'Treino Funcional', icon: 'Zap', badge: 'HIIT', color: '#FF0080' },
  { id: 'stretching', name: 'Mobilidade & Alongamento', icon: 'HeartPulse', badge: 'Regenerativo', color: '#10B981' }
];

export const trainingGuidesDatabase = [
  {
    id: 'guide_run_5k',
    sportId: 'running',
    title: 'Projeto Meus Primeiros 5 KM',
    subtitle: 'Do zero aos 5 km contínuos em 6 semanas de treino progressivo.',
    level: 'Iniciante',
    duration: '6 Semanas',
    sessionsPerWeek: 3,
    coverImage: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=800&q=80',
    description: 'Um programa de corrida desenhado por treinadores de elite focado em intercalar caminhada e corrida para fortalecer articulações e construir base aeróbica sólida.',
    objectives: [
      'Construir resistência cardiorrespiratória sem lesões.',
      'Aprender a controlar o ritmo de respiração e cadência.',
      'Completar 5.000 metros de corrida ininterrupta.'
    ],
    weeks: [
      {
        weekNum: 1,
        focus: 'Adaptação Neuromuscular',
        summary: '3 min Caminhada rápida + 1 min Corrida leve (Repetir 6 vezes = 24 min total)'
      },
      {
        weekNum: 2,
        focus: 'Ganho de Volume',
        summary: '2 min Caminhada + 2 min Corrida leve (Repetir 6 vezes = 24 min total)'
      },
      {
        weekNum: 3,
        focus: 'Transição Aeróbica',
        summary: '1 min Caminhada + 3 min Corrida ritmo moderado (Repetir 6 vezes = 24 min)'
      },
      {
        weekNum: 4,
        focus: 'Sustentação de Ritmo',
        summary: 'Corrida contínua de 10 min + 2 min caminhada + 10 min corrida contínua'
      },
      {
        weekNum: 5,
        focus: 'Simulado Parcial',
        summary: 'Corrida contínua de 20 min sem parar'
      },
      {
        weekNum: 6,
        focus: 'Grande Dia (Prova 5K)',
        summary: 'Corrida 5K completa buscando ritmo constante de 6:00 min/km a 6:30 min/km'
      }
    ]
  },
  {
    id: 'guide_run_10k',
    sportId: 'running',
    title: 'Evolução 10 KM & Quebra de Recordes',
    subtitle: 'Construa volume semanal e velocidade com treinos intervalados (Fartlek).',
    level: 'Intermediário',
    duration: '8 Semanas',
    sessionsPerWeek: 4,
    coverImage: 'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?auto=format&fit=crop&w=800&q=80',
    description: 'Para quem já corre 5k e busca baixar o tempo e dominar a distância de 10.000 metros com eficiência energética.',
    objectives: [
      'Aumentar o VO2 máx através de tiros intervalados.',
      'Melhorar o limiar de lactato.',
      'Completar 10 km abaixo de 55 minutos.'
    ],
    weeks: [
      { weekNum: 1, focus: 'Base Volume', summary: 'Rodagem de 6 km a ritmo confortável + Treino de tiros 8x400m' },
      { weekNum: 4, focus: 'Limiar Anaeróbico', summary: 'Tempo run de 5 km em ritmo de prova + Longão de 8 km no domingo' },
      { weekNum: 8, focus: 'Desafio 10K', summary: 'Aquecimento 1.5 km + Prova 10K ritmada' }
    ]
  },
  {
    id: 'guide_hypertrophy_abc',
    sportId: 'bodybuilding',
    title: 'Divisão ABC Hipertrofia Estética',
    subtitle: 'Distribuição clássica Peito/Tríceps, Costas/Bíceps e Pernas com foco em densidade.',
    level: 'Intermediário',
    duration: '12 Semanas',
    sessionsPerWeek: 5,
    coverImage: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    description: 'O método definitivo para ganho de massa muscular magra, otimizando o tempo de recuperação celular e o estímulo de carga progressiva.',
    objectives: [
      'Hipertrofia miofibrilar e sarcoplasmática equilibrada.',
      'Progresso constante de carga nos grandes compostos (Agachamento, Supino, Remada).',
      'Definição muscular e vascularização.'
    ],
    weeks: [
      { weekNum: 1, focus: 'Acumulação de Volume', summary: 'Treino A (Peito/Ombro/Tríceps), Treino B (Costas/Bíceps/Lombar), Treino C (Pernas Completo)' },
      { weekNum: 6, focus: 'Sobrecarga Progressiva', summary: 'Aumento de 5% nas cargas com manutenção de 8 a 10 repetições' }
    ]
  },
  {
    id: 'guide_cycling_endurance',
    sportId: 'cycling',
    title: 'Ciclismo de Estrada & Endurance',
    subtitle: 'Ganho de cadência e potência em pedais longos de 50km a 100km.',
    level: 'Avançado',
    duration: '8 Semanas',
    sessionsPerWeek: 3,
    coverImage: 'https://images.unsplash.com/photo-1517649763962-0c6232660c04?auto=format&fit=crop&w=800&q=80',
    description: 'Desenvolva economia de pedalada, potência em subidas acentuadas e estratégia de hidratação e nutrição para longões de estrada.',
    objectives: [
      'Manter cadência constante acima de 85 RPM.',
      'Melhorar o ganho de elevação em aclives.',
      'Pedalar 80km+ mantendo velocidade média alta.'
    ],
    weeks: [
      { weekNum: 1, focus: 'Giro Rápido', summary: 'Pedal de 30km plano com foco em alta cadência (90 RPM)' },
      { weekNum: 4, focus: 'Montanha & Força', summary: 'Pedal 45km com 600m de ganho de elevação acumulado' }
    ]
  }
];
