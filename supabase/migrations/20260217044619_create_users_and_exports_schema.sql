/*
  # Sovereign Marketing OS - Database Schema

  1. New Tables
    - `profiles`
      - `id` (uuid, references auth.users)
      - `email` (text)
      - `is_sovereign` (boolean) - Whether user has sovereign access
      - `stripe_customer_id` (text) - Stripe customer ID
      - `subscription_status` (text) - active, canceled, trialing
      - `total_exports` (integer) - Number of sovereign exports performed
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `sovereign_exports`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references profiles)
      - `deed_id` (text) - Legal deed identifier
      - `export_type` (text) - Type of export (full, module, custom)
      - `modules_included` (jsonb) - Array of included modules
      - `generated_at` (timestamptz)
      - `download_count` (integer) - Times user downloaded this export

  2. Security
    - Enable RLS on all tables
    - Users can read their own profile
    - Users can create/read their own exports
    - Only authenticated users can access data
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  is_sovereign boolean DEFAULT false,
  stripe_customer_id text,
  subscription_status text DEFAULT 'inactive',
  total_exports integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create sovereign_exports table
CREATE TABLE IF NOT EXISTS sovereign_exports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  deed_id text NOT NULL UNIQUE,
  export_type text DEFAULT 'full',
  modules_included jsonb DEFAULT '[]'::jsonb,
  generated_at timestamptz DEFAULT now(),
  download_count integer DEFAULT 0
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE sovereign_exports ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can read own profile"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Sovereign exports policies
CREATE POLICY "Users can read own exports"
  ON sovereign_exports
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create own exports"
  ON sovereign_exports
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own exports"
  ON sovereign_exports
  FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Function to automatically create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email)
  VALUES (new.id, new.email);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-update updated_at
DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();