/*
  # Habit Tracker Database Schema

  1. New Tables
    - `users`
      - `id` (uuid, primary key) - unique user identifier
      - `name` (text) - user full name
      - `email` (text, unique) - user email address
      - `password` (text) - hashed password
      - `created_at` (timestamptz) - account creation timestamp
    
    - `habits`
      - `id` (uuid, primary key) - unique habit identifier
      - `user_id` (uuid, foreign key) - references users table
      - `title` (text) - habit name
      - `description` (text) - habit description
      - `frequency` (text) - either 'daily' or 'weekly'
      - `tags` (text array) - optional tags for filtering
      - `reminder_time` (time) - optional reminder time
      - `created_at` (timestamptz) - habit creation timestamp
    
    - `tracking_logs`
      - `id` (uuid, primary key) - unique log identifier
      - `habit_id` (uuid, foreign key) - references habits table
      - `completed_date` (date) - date when habit was completed
      - `created_at` (timestamptz) - log creation timestamp
    
  2. Security
    - Enable RLS on all tables
    - Users can only access their own data
    - Habits are linked to users
    - Tracking logs are linked to habits

  3. Important Notes
    - Unique constraint on tracking_logs to prevent duplicate entries per day
    - Cascade delete: deleting a habit removes all its tracking logs
    - Indexes added for performance on foreign keys and date queries
*/

-- users table banao
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  password text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- habits table banao
CREATE TABLE IF NOT EXISTS habits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text DEFAULT '',
  frequency text NOT NULL CHECK (frequency IN ('daily', 'weekly')),
  tags text[] DEFAULT '{}',
  reminder_time time,
  created_at timestamptz DEFAULT now()
);

-- tracking_logs table banao
CREATE TABLE IF NOT EXISTS tracking_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  habit_id uuid NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
  completed_date date NOT NULL DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(habit_id, completed_date)
);

-- indexes banao for better performance
CREATE INDEX IF NOT EXISTS idx_habits_user_id ON habits(user_id);
CREATE INDEX IF NOT EXISTS idx_tracking_logs_habit_id ON tracking_logs(habit_id);
CREATE INDEX IF NOT EXISTS idx_tracking_logs_completed_date ON tracking_logs(completed_date);

-- RLS enable karo
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE habits ENABLE ROW LEVEL SECURITY;
ALTER TABLE tracking_logs ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can read own data"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own data"
  ON users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Habits policies
CREATE POLICY "Users can view own habits"
  ON habits FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create own habits"
  ON habits FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own habits"
  ON habits FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete own habits"
  ON habits FOR DELETE
  TO authenticated
  USING (user_id = auth.uid());

-- Tracking logs policies
CREATE POLICY "Users can view own tracking logs"
  ON tracking_logs FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM habits
      WHERE habits.id = tracking_logs.habit_id
      AND habits.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create own tracking logs"
  ON tracking_logs FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM habits
      WHERE habits.id = tracking_logs.habit_id
      AND habits.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own tracking logs"
  ON tracking_logs FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM habits
      WHERE habits.id = tracking_logs.habit_id
      AND habits.user_id = auth.uid()
    )
  );