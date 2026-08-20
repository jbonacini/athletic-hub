// Componentes e vetores SVG anatômicos para Corpo Humano (Masculino e Feminino - Frente e Costas)
// Cada caminho SVG representa com precisão os contornos musculares do corpo.

export const vectorAnatomyPaths = {
  male: {
    front: {
      bodyOutline: "M 100 25 C 92 25 86 35 86 48 C 86 58 92 65 94 75 L 82 82 L 60 90 L 48 115 L 42 165 L 36 215 L 46 220 L 52 175 L 62 140 L 68 180 L 72 260 L 74 340 L 80 400 L 92 400 L 96 320 L 100 240 L 104 320 L 108 400 L 120 400 L 126 340 L 128 260 L 132 180 L 138 140 L 148 175 L 154 220 L 164 215 L 158 165 L 152 115 L 140 90 L 118 82 L 106 75 C 108 65 114 58 114 48 C 114 35 108 25 100 25 Z",
      muscles: [
        {
          id: 'shoulders',
          name: 'Deltoides (Ombros)',
          label: 'Deltoide Anterior & Lateral',
          pathLeft: "M 60 90 C 52 95 46 108 44 122 C 50 126 58 124 64 116 C 66 106 64 96 60 90 Z",
          pathRight: "M 140 90 C 148 95 154 108 156 122 C 150 126 142 124 136 116 C 134 106 136 96 140 90 Z"
        },
        {
          id: 'chest',
          name: 'Peitoral Maior',
          label: 'Peitoral Superior & Médio',
          pathLeft: "M 66 94 C 80 92 96 95 98 108 C 98 125 84 132 68 128 C 64 116 64 104 66 94 Z",
          pathRight: "M 134 94 C 120 92 104 95 102 108 C 102 125 116 132 132 128 C 136 116 136 104 134 94 Z"
        },
        {
          id: 'biceps',
          name: 'Bíceps Braquial',
          label: 'Cabeça Longa & Curta',
          pathLeft: "M 44 125 C 40 138 38 155 42 165 C 48 165 52 150 54 132 C 50 126 46 125 44 125 Z",
          pathRight: "M 156 125 C 160 138 162 155 158 165 C 152 165 148 150 146 132 C 150 126 154 125 156 125 Z"
        },
        {
          id: 'forearms',
          name: 'Antebraços',
          label: 'Braquiorradial & Flexores',
          pathLeft: "M 38 170 C 34 185 36 205 42 215 C 48 212 50 195 48 175 C 44 172 40 170 38 170 Z",
          pathRight: "M 162 170 C 166 185 164 205 158 215 C 152 212 150 195 152 175 C 156 172 160 170 162 170 Z"
        },
        {
          id: 'abs',
          name: 'Abdômen & Core',
          label: 'Reto Abdominal & Oblíquos',
          pathCenter: "M 76 132 C 88 130 112 130 124 132 C 122 175 118 198 100 205 C 82 198 78 175 76 132 Z"
        },
        {
          id: 'quads',
          name: 'Quadríceps Femoral',
          label: 'Vasto Lateral, Medial & Reto',
          pathLeft: "M 72 208 C 68 245 74 290 82 315 C 92 315 96 280 96 230 C 86 220 76 212 72 208 Z",
          pathRight: "M 128 208 C 132 245 126 290 118 315 C 108 315 104 280 104 230 C 114 220 124 212 128 208 Z"
        },
        {
          id: 'calves',
          name: 'Panturrilhas (Gastrocnêmio)',
          label: 'Gastrocnêmio & Sóleo',
          pathLeft: "M 76 330 C 72 355 76 385 82 395 C 90 395 92 370 90 340 C 84 335 78 332 76 330 Z",
          pathRight: "M 124 330 C 128 355 124 385 118 395 C 110 395 108 370 110 340 C 116 335 122 332 124 330 Z"
        }
      ]
    },
    back: {
      bodyOutline: "M 100 25 C 92 25 86 35 86 48 C 86 58 92 65 94 75 L 82 82 L 60 90 L 48 115 L 42 165 L 36 215 L 46 220 L 52 175 L 62 140 L 68 180 L 72 260 L 74 340 L 80 400 L 92 400 L 96 320 L 100 240 L 104 320 L 108 400 L 120 400 L 126 340 L 128 260 L 132 180 L 138 140 L 148 175 L 154 220 L 164 215 L 158 165 L 152 115 L 140 90 L 118 82 L 106 75 C 108 65 114 58 114 48 C 114 35 108 25 100 25 Z",
      muscles: [
        {
          id: 'shoulders',
          name: 'Ombros & Trapézio',
          label: 'Deltoide Posterior & Trapézio Superior',
          pathCenter: "M 78 78 C 90 74 110 74 122 78 L 142 90 C 136 98 128 102 100 102 C 72 102 64 98 58 90 Z"
        },
        {
          id: 'lats',
          name: 'Latíssimo do Dorso (Dorsal)',
          label: 'Grande Dorsal Superior & Médio',
          pathLeft: "M 66 94 C 78 104 98 104 98 148 C 80 152 70 135 66 94 Z",
          pathRight: "M 134 94 C 122 104 102 104 102 148 C 120 152 130 135 134 94 Z"
        },
        {
          id: 'triceps',
          name: 'Tríceps Braquial',
          label: 'Cabeça Lateral, Longa & Medial',
          pathLeft: "M 44 125 C 40 140 40 158 44 165 C 50 165 54 148 54 132 C 50 126 46 125 44 125 Z",
          pathRight: "M 156 125 C 160 140 160 158 156 165 C 150 165 146 148 146 132 C 150 126 154 125 156 125 Z"
        },
        {
          id: 'lower_back',
          name: 'Lombar & Eretores',
          label: 'Região Lombar & Sacroiliaca',
          pathCenter: "M 82 150 C 92 148 108 148 118 150 C 116 182 112 195 100 198 C 88 195 84 182 82 150 Z"
        },
        {
          id: 'glutes',
          name: 'Glúteos',
          label: 'Glúteo Máximo & Médio',
          pathLeft: "M 74 198 C 88 195 98 198 98 228 C 84 235 74 225 74 198 Z",
          pathRight: "M 126 198 C 112 195 102 198 102 228 C 116 235 126 225 126 198 Z"
        },
        {
          id: 'hamstrings',
          name: 'Posteriores de Coxa',
          label: 'Bíceps Femoral & Semitendíneo',
          pathLeft: "M 74 232 C 72 265 76 300 84 315 C 92 315 96 285 96 240 C 88 238 78 235 74 232 Z",
          pathRight: "M 126 232 C 128 265 124 300 116 315 C 108 315 104 285 104 240 C 112 238 122 235 126 232 Z"
        },
        {
          id: 'calves',
          name: 'Panturrilhas Posterior',
          label: 'Gastrocnêmio Medial & Lateral',
          pathLeft: "M 76 330 C 72 355 76 385 82 395 C 90 395 92 370 90 340 C 84 335 78 332 76 330 Z",
          pathRight: "M 124 330 C 128 355 124 385 118 395 C 110 395 108 370 110 340 C 116 335 122 332 124 330 Z"
        }
      ]
    }
  },
  female: {
    front: {
      bodyOutline: "M 100 25 C 93 25 88 34 88 46 C 88 56 93 63 95 72 L 85 78 L 65 86 L 52 110 L 46 160 L 42 210 L 50 214 L 56 170 L 64 138 L 70 175 L 74 250 L 76 330 L 82 395 L 92 395 L 96 320 L 100 240 L 104 320 L 108 395 L 118 395 L 124 330 L 126 250 L 130 175 L 136 138 L 144 170 L 150 214 L 158 210 L 154 160 L 148 110 L 135 86 L 115 78 L 105 72 C 107 63 112 56 112 46 C 112 34 107 25 100 25 Z",
      muscles: [
        {
          id: 'shoulders',
          name: 'Deltoides (Ombros)',
          label: 'Ombros Femininos Esculpidos',
          pathLeft: "M 65 86 C 58 91 52 104 50 118 C 56 122 62 120 68 112 C 68 102 67 92 65 86 Z",
          pathRight: "M 135 86 C 142 91 148 104 150 118 C 144 122 138 120 132 112 C 132 102 133 92 135 86 Z"
        },
        {
          id: 'chest',
          name: 'Peitoral Superior',
          label: 'Peitoral Superior & Clavicular',
          pathLeft: "M 68 90 C 80 88 96 91 98 104 C 98 118 84 124 70 120 C 66 110 66 98 68 90 Z",
          pathRight: "M 132 90 C 120 88 104 91 102 104 C 102 118 116 124 130 120 C 134 110 134 98 132 90 Z"
        },
        {
          id: 'biceps',
          name: 'Bíceps Braquial',
          label: 'Bíceps',
          pathLeft: "M 50 120 C 46 133 44 150 48 160 C 52 160 56 145 58 128 C 54 122 51 120 50 120 Z",
          pathRight: "M 150 120 C 154 133 156 150 152 160 C 148 160 144 145 142 128 C 146 122 149 120 150 120 Z"
        },
        {
          id: 'abs',
          name: 'Abdômen & Cintura',
          label: 'Cintura Fina & Core',
          pathCenter: "M 78 126 C 88 124 112 124 122 126 C 120 168 114 190 100 196 C 86 190 80 168 78 126 Z"
        },
        {
          id: 'quads',
          name: 'Quadríceps Femoral',
          label: 'Coxas Torneadas',
          pathLeft: "M 74 200 C 70 238 74 282 82 308 C 92 308 96 272 96 222 C 86 212 78 205 74 200 Z",
          pathRight: "M 126 200 C 130 238 126 282 118 308 C 108 308 104 272 104 222 C 114 212 122 205 126 200 Z"
        },
        {
          id: 'calves',
          name: 'Panturrilhas',
          label: 'Panturrilhas Definidas',
          pathLeft: "M 76 325 C 72 350 76 380 82 390 C 90 390 92 365 90 335 C 84 330 78 327 76 325 Z",
          pathRight: "M 124 325 C 128 350 124 380 118 390 C 110 390 108 365 110 335 C 116 330 122 327 124 325 Z"
        }
      ]
    },
    back: {
      bodyOutline: "M 100 25 C 93 25 88 34 88 46 C 88 56 93 63 95 72 L 85 78 L 65 86 L 52 110 L 46 160 L 42 210 L 50 214 L 56 170 L 64 138 L 70 175 L 74 250 L 76 330 L 82 395 L 92 395 L 96 320 L 100 240 L 104 320 L 108 395 L 118 395 L 124 330 L 126 250 L 130 175 L 136 138 L 144 170 L 150 214 L 158 210 L 154 160 L 148 110 L 135 86 L 115 78 L 105 72 C 107 63 112 56 112 46 C 112 34 107 25 100 25 Z",
      muscles: [
        {
          id: 'shoulders',
          name: 'Ombros & Trapézio',
          label: 'Trapézio & Deltoides',
          pathCenter: "M 78 76 C 90 72 110 72 122 76 L 138 86 C 132 94 124 98 100 98 C 76 98 68 94 62 86 Z"
        },
        {
          id: 'lats',
          name: 'Latíssimo do Dorso',
          label: 'Dorsal Feminino Esculpido',
          pathLeft: "M 66 90 C 78 100 98 100 98 142 C 80 146 70 130 66 90 Z",
          pathRight: "M 134 90 C 122 100 102 100 102 142 C 120 146 130 130 134 90 Z"
        },
        {
          id: 'triceps',
          name: 'Tríceps Braquial',
          label: 'Tríceps',
          pathLeft: "M 50 120 C 46 135 46 153 50 160 C 54 160 58 145 58 128 C 54 122 51 120 50 120 Z",
          pathRight: "M 150 120 C 154 135 154 153 150 160 C 146 160 142 145 142 128 C 146 122 149 120 150 120 Z"
        },
        {
          id: 'lower_back',
          name: 'Lombar & Cintura',
          label: 'Lombar & Core Posterior',
          pathCenter: "M 80 144 C 90 142 110 142 120 144 C 118 174 114 186 100 190 C 86 186 82 174 80 144 Z"
        },
        {
          id: 'glutes',
          name: 'Glúteos (Máximo e Médio)',
          label: 'Glúteos Firme & Torneados',
          pathLeft: "M 72 190 C 88 188 98 190 98 224 C 82 232 72 220 72 190 Z",
          pathRight: "M 128 190 C 112 188 102 190 102 224 C 118 232 128 220 128 190 Z"
        },
        {
          id: 'hamstrings',
          name: 'Isquiotibiais',
          label: 'Posterior de Coxa',
          pathLeft: "M 74 226 C 72 258 76 292 84 308 C 92 308 96 278 96 234 C 88 232 78 229 74 226 Z",
          pathRight: "M 126 226 C 128 258 124 292 116 308 C 108 308 104 278 104 234 C 112 232 122 229 126 226 Z"
        },
        {
          id: 'calves',
          name: 'Panturrilhas',
          label: 'Panturrilhas',
          pathLeft: "M 76 325 C 72 350 76 380 82 390 C 90 390 92 365 90 335 C 84 330 78 327 76 325 Z",
          pathRight: "M 124 325 C 128 350 124 380 118 390 C 110 390 108 365 110 335 C 116 330 122 327 124 325 Z"
        }
      ]
    }
  }
};
