-- ===================================================
-- ATHLETIC HUB - SUPABASE POSTGRESQL DATABASE SCHEMA
-- ===================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES
CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    avatar_url TEXT,
    dob DATE,
    gender TEXT CHECK (gender IN ('male', 'female')),
    height_cm NUMERIC(5,2),
    weight_kg NUMERIC(5,2),
    experience_level TEXT CHECK (experience_level IN ('Iniciante', 'Intermediário', 'Avançado')),
    main_goal TEXT,
    weekly_frequency INT DEFAULT 4,
    location TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. USER PREFERENCES
CREATE TABLE IF NOT EXISTS user_preferences (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    preferred_sports TEXT[] DEFAULT ARRAY['running', 'bodybuilding'],
    theme_mode TEXT DEFAULT 'dark',
    unit_system TEXT DEFAULT 'metric',
    gps_auto_pause BOOLEAN DEFAULT true,
    notifications_enabled BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. SPORTS
CREATE TABLE IF NOT EXISTS sports (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    icon TEXT NOT NULL,
    badge TEXT,
    color TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. MUSCLE GROUPS
CREATE TABLE IF NOT EXISTS muscle_groups (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    label TEXT NOT NULL,
    color TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. EXERCISES
CREATE TABLE IF NOT EXISTS exercises (
    id TEXT PRIMARY KEY,
    muscle_group_id TEXT REFERENCES muscle_groups(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    secondary_muscles TEXT[],
    equipment TEXT NOT NULL,
    difficulty TEXT NOT NULL,
    default_sets INT DEFAULT 4,
    default_reps TEXT DEFAULT '10',
    default_rest_sec INT DEFAULT 60,
    video_url TEXT,
    image_start TEXT,
    image_end TEXT,
    execution_steps TEXT[],
    common_errors TEXT[],
    safety_tips TEXT[],
    source TEXT DEFAULT 'Free Exercise DB',
    license TEXT DEFAULT 'MIT Open Source',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. EXERCISE MEDIA
CREATE TABLE IF NOT EXISTS exercise_media (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    exercise_id TEXT REFERENCES exercises(id) ON DELETE CASCADE,
    media_type TEXT CHECK (media_type IN ('video', 'gif', 'image')),
    url TEXT NOT NULL,
    source TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. TRAINING PROGRAMS (Guias de Treino)
CREATE TABLE IF NOT EXISTS training_programs (
    id TEXT PRIMARY KEY,
    sport_id TEXT REFERENCES sports(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    subtitle TEXT,
    level TEXT NOT NULL,
    duration TEXT NOT NULL,
    sessions_per_week INT DEFAULT 3,
    cover_image TEXT,
    description TEXT,
    objectives TEXT[],
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. TRAINING SESSIONS
CREATE TABLE IF NOT EXISTS training_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    program_id TEXT REFERENCES training_programs(id) ON DELETE CASCADE,
    week_num INT NOT NULL,
    focus TEXT NOT NULL,
    summary TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. TRAINING EXERCISES
CREATE TABLE IF NOT EXISTS training_exercises (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID REFERENCES training_sessions(id) ON DELETE CASCADE,
    exercise_id TEXT REFERENCES exercises(id) ON DELETE CASCADE,
    sets INT NOT NULL,
    reps TEXT NOT NULL,
    rest_sec INT DEFAULT 60
);

-- 10. USER TRAINING PLANS
CREATE TABLE IF NOT EXISTS user_training_plans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    program_id TEXT REFERENCES training_programs(id) ON DELETE CASCADE,
    start_date DATE DEFAULT CURRENT_DATE,
    status TEXT DEFAULT 'active',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. USER WORKOUTS (Fichas Personalizadas)
CREATE TABLE IF NOT EXISTS user_workouts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    sport_id TEXT REFERENCES sports(id) ON DELETE CASCADE,
    exercises JSONB NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. WORKOUT SETS (Registro Real por Série)
CREATE TABLE IF NOT EXISTS workout_sets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    workout_id UUID REFERENCES user_workouts(id) ON DELETE CASCADE,
    exercise_id TEXT REFERENCES exercises(id) ON DELETE CASCADE,
    set_number INT NOT NULL,
    reps INT NOT NULL,
    weight_kg NUMERIC(6,2) NOT NULL,
    rest_sec INT DEFAULT 60,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. ACTIVITIES (Corridas, Caminhadas, Musculação)
CREATE TABLE IF NOT EXISTS activities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    sport_id TEXT REFERENCES sports(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    distance_km NUMERIC(8,3) DEFAULT 0,
    duration_seconds INT NOT NULL,
    pace_min_km TEXT,
    speed_kmh NUMERIC(5,2),
    elevation_m INT DEFAULT 0,
    calories INT DEFAULT 0,
    total_volume_kg NUMERIC(10,2) DEFAULT 0,
    exercises_count INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. ROUTES (GeoJSON / Polyline)
CREATE TABLE IF NOT EXISTS routes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    activity_id UUID UNIQUE REFERENCES activities(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    geojson JSONB NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 15. ACTIVITY POINTS (Pontos Brutos GPS)
CREATE TABLE IF NOT EXISTS activity_points (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    activity_id UUID REFERENCES activities(id) ON DELETE CASCADE,
    latitude NUMERIC(10,8) NOT NULL,
    longitude NUMERIC(11,8) NOT NULL,
    altitude NUMERIC(7,2),
    speed NUMERIC(5,2),
    accuracy NUMERIC(5,2),
    timestamp TIMESTAMPTZ DEFAULT NOW()
);

-- 16. PERSONAL RECORDS
CREATE TABLE IF NOT EXISTS personal_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    exercise_id TEXT REFERENCES exercises(id) ON DELETE SET NULL,
    sport_id TEXT REFERENCES sports(id) ON DELETE CASCADE,
    record_type TEXT NOT NULL, -- 'max_weight', 'best_5k_pace', 'longest_run'
    record_value NUMERIC(10,2) NOT NULL,
    formatted_value TEXT NOT NULL,
    achieved_at TIMESTAMPTZ DEFAULT NOW()
);

-- 17. GOALS
CREATE TABLE IF NOT EXISTS goals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    target_value NUMERIC(10,2) NOT NULL,
    current_value NUMERIC(10,2) DEFAULT 0,
    unit TEXT NOT NULL,
    deadline DATE,
    status TEXT DEFAULT 'in_progress',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 18. ACHIEVEMENTS
CREATE TABLE IF NOT EXISTS achievements (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL,
    icon TEXT NOT NULL,
    required_count INT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 19. USER ACHIEVEMENTS
CREATE TABLE IF NOT EXISTS user_achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    achievement_id TEXT REFERENCES achievements(id) ON DELETE CASCADE,
    progress INT DEFAULT 0,
    unlocked BOOLEAN DEFAULT false,
    unlocked_at TIMESTAMPTZ,
    UNIQUE(user_id, achievement_id)
);

-- 20. FAVORITES
CREATE TABLE IF NOT EXISTS favorites (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    exercise_id TEXT REFERENCES exercises(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, exercise_id)
);

-- 21. TRAINING HISTORY
CREATE TABLE IF NOT EXISTS training_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    activity_id UUID REFERENCES activities(id) ON DELETE CASCADE,
    date DATE DEFAULT CURRENT_DATE,
    summary JSONB NOT NULL
);

-- 22. NOTIFICATIONS
CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    read BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- INDEXES FOR HIGH PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_activities_user_date ON activities(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_workout_sets_user_ex ON workout_sets(user_id, exercise_id);
CREATE INDEX IF NOT EXISTS idx_user_workouts_user ON user_workouts(user_id);
CREATE INDEX IF NOT EXISTS idx_routes_activity ON routes(activity_id);
CREATE INDEX IF NOT EXISTS idx_activity_points_act ON activity_points(activity_id, timestamp);

-- ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_workouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE workout_sets ENABLE ROW LEVEL SECURITY;
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE routes ENABLE ROW LEVEL SECURITY;
ALTER TABLE personal_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;

-- Allow users to read and update only their own profile
CREATE POLICY "Users can manage own profile" ON profiles
    FOR ALL USING (auth.uid() = id);

CREATE POLICY "Users can manage own preferences" ON user_preferences
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own workouts" ON user_workouts
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own workout sets" ON workout_sets
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own activities" ON activities
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own routes" ON routes
    FOR ALL USING (auth.uid() = user_id);
