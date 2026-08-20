export const muscleGroupsList = [
  { id: 'chest', name: 'Peitoral', icon: 'Shield', color: '#00F2FE' },
  { id: 'shoulders', name: 'Ombros (Deltoides)', icon: 'Zap', color: '#3B82F6' },
  { id: 'biceps', name: 'Bíceps', icon: 'Activity', color: '#8B5CF6' },
  { id: 'triceps', name: 'Tríceps', icon: 'Target', color: '#EC4899' },
  { id: 'forearms', name: 'Antebraços', icon: 'Feather', color: '#F59E0B' },
  { id: 'abs', name: 'Abdômen & Core', icon: 'CircleDot', color: '#10B981' },
  { id: 'lats', name: 'Costas (Dorsal)', icon: 'Layers', color: '#06B6D4' },
  { id: 'lower_back', name: 'Lombar', icon: 'Maximize2', color: '#6366F1' },
  { id: 'glutes', name: 'Glúteos', icon: 'Flame', color: '#F43F5E' },
  { id: 'quads', name: 'Quadríceps', icon: 'TrendingUp', color: '#00FF87' },
  { id: 'hamstrings', name: 'Posteriores de Coxa', icon: 'Compass', color: '#A855F7' },
  { id: 'calves', name: 'Panturrilhas', icon: 'ChevronUp', color: '#EAB308' },
];

export const exercisesDatabase = [
  // PEITORAL
  {
    id: 'chest_1',
    name: 'Supino Reto com Barra',
    muscleGroup: 'chest',
    secondaryMuscles: ['Deltoide Anterior', 'Tríceps'],
    equipment: 'Barra e Banco Reto',
    difficulty: 'Intermediário',
    defaultSets: 4,
    defaultReps: '8 - 12',
    defaultRest: 90,
    videoUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    imageStart: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
    imageEnd: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    executionSteps: [
      'Deite-se no banco reto com os pés firmes no chão.',
      'Segure a barra com uma pegada um pouco mais larga que a largura dos ombros.',
      'Desça a barra de forma controlada até tocar suavemente a parte média do tórax.',
      'Empurre a barra verticalmente até a extensão quase completa dos cotovelos.'
    ],
    commonErrors: [
      'Bater a barra no peito com impacto.',
      'Levantar o quadril do banco durante a carga.',
      'Abrir excessivamente os cotovelos em ângulo de 90 graus.'
    ],
    safetyTips: [
      'Mantenha as escápulas retraídas e presas ao banco durante todo o movimento.',
      'Use um ajudante (spotter) para séries com cargas elevadas.'
    ]
  },
  {
    id: 'chest_2',
    name: 'Supino Inclinado com Halteres',
    muscleGroup: 'chest',
    secondaryMuscles: ['Deltoide Anterior', 'Tríceps Superior'],
    equipment: 'Halteres e Banco Inclinado 30°',
    difficulty: 'Intermediário',
    defaultSets: 4,
    defaultReps: '10 - 12',
    defaultRest: 60,
    videoUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80',
    executionSteps: [
      'Ajuste o banco em uma inclinação de 30° a 45°.',
      'Com um halter em cada mão, apoie-os sobre as coxas e deite-se.',
      'Empurre os halteres para cima alinhados com o peitoral superior.',
      'Desça suavemente até sentir o alongamento muscular no peito.'
    ],
    commonErrors: [
      'Inclinar o banco excessivamente (acima de 45° virando exercício de ombro).',
      'Descer os halteres muito rápido sem controle excêntrico.'
    ],
    safetyTips: ['Mantenha os pulsos firmes e neutros sem dobrar para trás.']
  },
  {
    id: 'chest_3',
    name: 'Crucifixo no Cabo (Crossover)',
    muscleGroup: 'chest',
    secondaryMuscles: ['Deltoide Anterior'],
    equipment: 'Polia Dupla',
    difficulty: 'Iniciante',
    defaultSets: 3,
    defaultReps: '12 - 15',
    defaultRest: 60,
    videoUrl: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80',
    executionSteps: [
      'Posicione-se no centro da polia com um pé à frente para estabilidade.',
      'Com os cotovelos levemente flexionados, traga as pegadas à frente do corpo.',
      'Cruze levemente as mãos ao final para contração máxima.',
      'Retorne devagar sentindo a abertura do tórax.'
    ],
    commonErrors: ['Flexionar e estender os cotovelos durante o movimento transformando em supino.'],
    safetyTips: ['Mantenha o ângulo do cotovelo constante do início ao fim.']
  },
  {
    id: 'chest_4',
    name: 'Flexão de Braços Clássica',
    muscleGroup: 'chest',
    secondaryMuscles: ['Tríceps', 'Core', 'Deltoides'],
    equipment: 'Peso Corporal',
    difficulty: 'Iniciante',
    defaultSets: 3,
    defaultReps: '15 - 20',
    defaultRest: 45,
    videoUrl: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=800&q=80',
    executionSteps: [
      'Apoie as mãos no solo um pouco além da largura dos ombros.',
      'Mantenha o corpo retilínio da cabeça aos calcanhares.',
      'Flexione os braços até o peito quase tocar o chão.',
      'Empurre o solo de volta à posição inicial.'
    ],
    commonErrors: ['Deixar o quadril selar/cair', 'Olhar para frente forçando a cervical.'],
    safetyTips: ['Contraia o abdômen e glúteos para manter a coluna neutra.']
  },

  // OMBROS
  {
    id: 'shoulders_1',
    name: 'Desenvolvimento com Halteres',
    muscleGroup: 'shoulders',
    secondaryMuscles: ['Tríceps', 'Parte Superior do Peitoral'],
    equipment: 'Halteres e Banco 90°',
    difficulty: 'Intermediário',
    defaultSets: 4,
    defaultReps: '8 - 12',
    defaultRest: 75,
    videoUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
    executionSteps: [
      'Sente-se com as costas apoiadas e eleve os halteres à altura das orelhas.',
      'Empurre os pesot verticalmente até estender os braços acima da cabeça.',
      'Desça até os halteres ficarem alinhados com o queixo.'
    ],
    commonErrors: ['Arquear excessivamente a lombar', 'Bater os halteres no topo.'],
    safetyTips: ['Mantenha a lombar firme e apoiada no encosto.']
  },
  {
    id: 'shoulders_2',
    name: 'Elevação Lateral com Halteres',
    muscleGroup: 'shoulders',
    secondaryMuscles: ['Trapézio'],
    equipment: 'Halteres',
    difficulty: 'Iniciante',
    defaultSets: 4,
    defaultReps: '12 - 15',
    defaultRest: 45,
    videoUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800&q=80',
    executionSteps: [
      'Em pé, com cotovelos levemente flexionados, eleve os halteres lateralmente.',
      'Suba os braços até a altura dos ombros.',
      'Retorne de maneira bem controlada resistindo à gravidade.'
    ],
    commonErrors: ['Usar impulso do corpo (balanço)', 'Subir os halteres acima da linha dos ombros.'],
    safetyTips: ['Imagine despejar água de uma jarra no ponto mais alto para focar na cabeça lateral do deltoide.']
  },

  // BÍCEPS
  {
    id: 'biceps_1',
    name: 'Rosca Direta com Barra W',
    muscleGroup: 'biceps',
    secondaryMuscles: ['Antebraço'],
    equipment: 'Barra W e Anilhas',
    difficulty: 'Iniciante',
    defaultSets: 4,
    defaultReps: '10 - 12',
    defaultRest: 60,
    videoUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
    executionSteps: [
      'Segure a barra W na curva anatômica com as palmas voltadas para cima.',
      'Mantenha os cotovelos fixos ao lado do tronco.',
      'Flexione os braços trazendo a barra em direção aos ombros.',
      'Desça estendendo completamente o bíceps.'
    ],
    commonErrors: ['Mover os cotovelos para frente', 'Balançar o tronco para subir a carga.'],
    safetyTips: ['Mantenha os ombros abaixados e os cotovelos travados na lateral.']
  },
  {
    id: 'biceps_2',
    name: 'Rosca Martelo com Halteres',
    muscleGroup: 'biceps',
    secondaryMuscles: ['Braquiorradial', 'Braquial'],
    equipment: 'Halteres',
    difficulty: 'Iniciante',
    defaultSets: 3,
    defaultReps: '10 - 12',
    defaultRest: 60,
    videoUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    executionSteps: [
      'Segure os halteres com as palmas voltadas uma para a outra (pegada neutra).',
      'Eleve o halter flexionando o cotovelo sem girar o pulso.',
      'Contrai na parte alta e retorne pausadamente.'
    ],
    commonErrors: ['Girar o pulso durante o trajeto.'],
    safetyTips: ['Excelente exercício para desenvolver densidade do antebraço e bíceps.']
  },

  // TRÍCEPS
  {
    id: 'triceps_1',
    name: 'Tríceps Pulley com Corda',
    muscleGroup: 'triceps',
    secondaryMuscles: ['Antebraço'],
    equipment: 'Polia Alta e Corda',
    difficulty: 'Iniciante',
    defaultSets: 4,
    defaultReps: '12 - 15',
    defaultRest: 45,
    videoUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80',
    executionSteps: [
      'Segure as pontas da corda na polia alta com joelhos levemente flexionados.',
      'Mantenha cotovelos junto às costas.',
      'Empurre a corda para baixo afastando as pontas no final do movimento.',
      'Retorne até formar um ângulo de 90° nos cotovelos.'
    ],
    commonErrors: ['Abrir os cotovelos para os lados', 'Usar impulso do ombro.'],
    safetyTips: ['Foque em espremer a porção posterior do braço embaixo.']
  },
  {
    id: 'triceps_2',
    name: 'Tríceps Testa com Barra W',
    muscleGroup: 'triceps',
    secondaryMuscles: ['Antebraço'],
    equipment: 'Barra W e Banco Reto',
    difficulty: 'Intermediário',
    defaultSets: 3,
    defaultReps: '10 - 12',
    defaultRest: 60,
    videoUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    executionSteps: [
      'Deitado no banco, eleve a barra W com braços estendidos.',
      'Flexione apenas os cotovelos baixando a barra em direção à testa.',
      'Empurre de volta estendendo os cotovelos sem movê-los de lugar.'
    ],
    commonErrors: ['Abrir demais os cotovelos', 'Deixar a barra descer rápido demais.'],
    safetyTips: ['Controle total da descida para evitar lesões nos cotovelos.']
  },

  // ABDÔMEN
  {
    id: 'abs_1',
    name: 'Abdominal Infra na Barra Fixa',
    muscleGroup: 'abs',
    secondaryMuscles: ['Flexores de Quadril'],
    equipment: 'Barra Fixa',
    difficulty: 'Avançado',
    defaultSets: 3,
    defaultReps: '12 - 15',
    defaultRest: 60,
    videoUrl: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=800&q=80',
    executionSteps: [
      'Pendure-se na barra fixa com pegada firme.',
      'Mantenha as pernas juntas e eleve os joelhos ou pernas estendidas em direção ao tórax.',
      'Enrole a pélvis para ativar a porção inferior do abdômen.',
      'Desça de forma controlada sem balançar o corpo.'
    ],
    commonErrors: ['Usar o balanço das pernas (inércia)', 'Não enrolar o quadril.'],
    safetyTips: ['Evite hiperextender a lombar no ponto mais baixo.']
  },
  {
    id: 'abs_2',
    name: 'Prancha Isométrica',
    muscleGroup: 'abs',
    secondaryMuscles: ['Lombar', 'Ombros', 'Glúteos'],
    equipment: 'Colchonete / Peso Corporal',
    difficulty: 'Iniciante',
    defaultSets: 4,
    defaultReps: '45 - 60 seg',
    defaultRest: 45,
    videoUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80',
    executionSteps: [
      'Apoie os antebraços e pontas dos pés no solo.',
      'Alinhe a cabeça, tronco e pernas em uma linha reta.',
      'Sustente a posição contraindo abdômen e glúteos firmemente.'
    ],
    commonErrors: ['Deixar o quadril cair', 'Elevar demais o bumbum.'],
    safetyTips: ['Respire ritmadamente sem prender o ar.']
  },

  // COSTAS / DORSAL
  {
    id: 'lats_1',
    name: 'Puxada Alta pela Frente',
    muscleGroup: 'lats',
    secondaryMuscles: ['Bíceps', 'Deltoide Posterior', 'Trapézio'],
    equipment: 'Pulley com Barra Larga',
    difficulty: 'Iniciante',
    defaultSets: 4,
    defaultReps: '10 - 12',
    defaultRest: 60,
    videoUrl: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80',
    executionSteps: [
      'Ajuste o apoio de coxas no equipamento e segure a barra amplamente.',
      'Puxe a barra em direção ao peitoral superior estufando o tórax.',
      'Aproxime as escápulas atrás das costas.',
      'Retorne estendendo totalmente os braços para alongar a dorsal.'
    ],
    commonErrors: ['Puxar atrás do pescoço', 'Inclinar o corpo muito para trás.'],
    safetyTips: ['Mantenha o peito aberto e pense em puxar pelos cotovelos.']
  },
  {
    id: 'lats_2',
    name: 'Remada Curvada com Barra',
    muscleGroup: 'lats',
    secondaryMuscles: ['Lombar', 'Trapézio', 'Bíceps'],
    equipment: 'Barra e Anilhas',
    difficulty: 'Intermediário',
    defaultSets: 4,
    defaultReps: '8 - 10',
    defaultRest: 90,
    videoUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    executionSteps: [
      'Segure a barra com pegada pronada ou supinada.',
      'Flexione levemente os joelhos e incline o tronco à frente mantendo a coluna ereta.',
      'Puxe a barra em direção ao umbigo espremendo a musculatura das costas.',
      'Desça a carga com controle.'
    ],
    commonErrors: ['Curvar a coluna vertebral (arredondar a lombar)', 'Usar impulso da perna.'],
    safetyTips: ['Mantenha o abdômen super contraído para proteger a coluna.']
  },

  // QUADRÍCEPS
  {
    id: 'quads_1',
    name: 'Agachamento Livre com Barra',
    muscleGroup: 'quads',
    secondaryMuscles: ['Glúteos', 'Isquiotibiais', 'Lombar', 'Core'],
    equipment: 'Barra, Anilhas e Rack',
    difficulty: 'Avançado',
    defaultSets: 4,
    defaultReps: '6 - 10',
    defaultRest: 120,
    videoUrl: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&q=80',
    executionSteps: [
      'Apoie a barra sobre o trapézio e retire do suporte.',
      'Posicione os pés na largura dos ombros com pontas levemente para fora.',
      'Flexione joelhos e quadril descendo até os joelhos formarem 90° ou mais.',
      'Empurre o chão com os calcanhares para retornar à posição inicial.'
    ],
    commonErrors: ['Valgo dinâmico (joelhos projetados para dentro)', 'Tirar o calcanhar do chão.'],
    safetyTips: ['Nunca alinhe os joelhos para dentro ao subir. Mantenha-os na direção das pontas dos pés.']
  },
  {
    id: 'quads_2',
    name: 'Leg Press 45°',
    muscleGroup: 'quads',
    secondaryMuscles: ['Glúteos', 'Panturrilhas'],
    equipment: 'Aparelho Leg Press 45°',
    difficulty: 'Intermediário',
    defaultSets: 4,
    defaultReps: '10 - 12',
    defaultRest: 90,
    videoUrl: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80',
    executionSteps: [
      'Apoie as costas e quadril firmemente no encosto.',
      'Posicione os pés na plataforma na largura do quadril.',
      'Destrave a segurança e destrave os joelhos trazendo a carga até formar 90°.',
      'Empurre a plataforma sem travar rigidamente os joelhos no topo.'
    ],
    commonErrors: ['Tirar o quadril do encosto no ponto mais baixo', 'Hiperestender os joelhos.'],
    safetyTips: ['Evite estender totalmente o joelho para preservar a articulação.']
  },

  // ISQUIOTIBIAIS (POSTERIORES)
  {
    id: 'hamstrings_1',
    name: 'Stiff com Halteres ou Barra',
    muscleGroup: 'hamstrings',
    secondaryMuscles: ['Glúteos', 'Lombar'],
    equipment: 'Halteres ou Barra',
    difficulty: 'Intermediário',
    defaultSets: 4,
    defaultReps: '10 - 12',
    defaultRest: 75,
    videoUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    executionSteps: [
      'Em pé, pés na largura do quadril e joelhos levemente destravados.',
      'Projete o quadril para trás deslizando os pesot rente às pernas.',
      'Sinta o intenso alongamento no posterior da coxa.',
      'Retorne projetando o quadril à frente e contraindo glúteos e posteriores.'
    ],
    commonErrors: ['Dobrar excessivamente os joelhos virando agachamento', 'Arredondar as costas.'],
    safetyTips: ['Mantenha a coluna completamente ereta durante todo o trajeto.']
  },

  // GLÚTEOS
  {
    id: 'glutes_1',
    name: 'Elevação Pélvica com Barra',
    muscleGroup: 'glutes',
    secondaryMuscles: ['Isquiotibiais', 'Core'],
    equipment: 'Banco, Barra e Protetor',
    difficulty: 'Intermediário',
    defaultSets: 4,
    defaultReps: '10 - 12',
    defaultRest: 90,
    videoUrl: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&q=80',
    executionSteps: [
      'Apoie as escápulas na borda de um banco firme.',
      'Posicione a barra acolchoada exatamente sobre a prega do quadril.',
      'Empurre os calcanhares contra o solo e eleve o quadril até alinhar tronco e coxas.',
      'Contraia os glúteos no topo por 1 segundo antes de descer.'
    ],
    commonErrors: ['Arquear a lombar no topo', 'Fazer amplitude incompleta.'],
    safetyTips: ['Olhe sempre para a frente (queixo próximo ao peito) para proteger a lombar.']
  },

  // PANTURRILHAS
  {
    id: 'calves_1',
    name: 'Gêmeos em Pé na Máquina / Degrau',
    muscleGroup: 'calves',
    secondaryMuscles: [],
    equipment: 'Máquina de Panturrilha em Pé ou Degrau com Halter',
    difficulty: 'Iniciante',
    defaultSets: 4,
    defaultReps: '15 - 20',
    defaultRest: 45,
    videoUrl: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80',
    executionSteps: [
      'Apoie a meia ponta dos pés na borda da plataforma.',
      'Desça o calcanhar ao máximo sentindo o alongamento do gastrocnêmio.',
      'Eleve-se na ponta dos pés o máximo possível mantendo a extensão por 1s.',
      'Retorne pausadamente.'
    ],
    commonErrors: ['Fazer repetições rápidas e sem amplitude', 'Flexionar os joelhos.'],
    safetyTips: ['Mantenha os joelhos estendidos porém destravados.']
  }
];
