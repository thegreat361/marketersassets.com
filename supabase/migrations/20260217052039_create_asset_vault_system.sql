/*
  # Asset Vault System - Database Schema

  1. New Tables
    - `assets`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references profiles)
      - `asset_id` (text) - Unique identifier like MA-VAULT-001
      - `asset_type` (text) - VSL Script, Landing Page, Ad Creative, etc.
      - `niche` (text) - SaaS, Real Estate, E-commerce, etc.
      - `performance_status` (text) - Verified conversion rate or status
      - `description` (text) - Asset description
      - `performance_data` (jsonb) - Conversion rates, metrics, etc.
      - `shared_count` (integer) - Number of times shared via WhatsApp
      - `verification_url` (text) - URL for verification
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `asset_shares`
      - `id` (uuid, primary key)
      - `asset_id` (uuid, references assets)
      - `user_id` (uuid, references profiles)
      - `shared_via` (text) - whatsapp, email, link
      - `shared_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Users can manage their own assets
    - Public read access to asset verification (for WhatsApp shares)
*/

-- Create assets table
CREATE TABLE IF NOT EXISTS assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  asset_id text NOT NULL UNIQUE,
  asset_type text NOT NULL,
  niche text NOT NULL,
  performance_status text DEFAULT 'In Progress',
  description text,
  performance_data jsonb DEFAULT '{}'::jsonb,
  shared_count integer DEFAULT 0,
  verification_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create asset_shares table
CREATE TABLE IF NOT EXISTS asset_shares (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  asset_id uuid REFERENCES assets(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  shared_via text DEFAULT 'whatsapp',
  shared_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE asset_shares ENABLE ROW LEVEL SECURITY;

-- Assets policies
CREATE POLICY "Users can read own assets"
  ON assets
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Public can read assets for verification"
  ON assets
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Users can create own assets"
  ON assets
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own assets"
  ON assets
  FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete own assets"
  ON assets
  FOR DELETE
  TO authenticated
  USING (user_id = auth.uid());

-- Asset shares policies
CREATE POLICY "Users can read own shares"
  ON asset_shares
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create own shares"
  ON asset_shares
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

-- Function to auto-update updated_at
CREATE OR REPLACE FUNCTION update_assets_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for assets
DROP TRIGGER IF EXISTS update_assets_updated_at_trigger ON assets;
CREATE TRIGGER update_assets_updated_at_trigger
  BEFORE UPDATE ON assets
  FOR EACH ROW
  EXECUTE FUNCTION update_assets_updated_at();

-- Function to increment share count
CREATE OR REPLACE FUNCTION increment_asset_share_count()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE assets
  SET shared_count = shared_count + 1
  WHERE id = NEW.asset_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to increment share count
DROP TRIGGER IF EXISTS increment_share_count_trigger ON asset_shares;
CREATE TRIGGER increment_share_count_trigger
  AFTER INSERT ON asset_shares
  FOR EACH ROW
  EXECUTE FUNCTION increment_asset_share_count();