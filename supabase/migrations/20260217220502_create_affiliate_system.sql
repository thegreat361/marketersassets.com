/*
  # Create Affiliate Sales Tracking System

  1. New Tables
    - `affiliate_sales`
      - `id` (uuid, primary key)
      - `affiliate_id` (uuid, references profiles)
      - `customer_email` (text)
      - `plan_name` (text) - which plan was purchased
      - `sale_amount` (numeric) - sale price
      - `commission_amount` (numeric) - affiliate commission
      - `transaction_id` (text) - payment processor transaction ID
      - `status` (text) - pending, completed, refunded
      - `sale_date` (timestamptz)
      - `created_at` (timestamptz)

    - `affiliate_links`
      - `id` (uuid, primary key)
      - `affiliate_id` (uuid, references profiles)
      - `link_code` (text, unique)
      - `plan_id` (text) - which plan this link is for
      - `clicks` (integer)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Add policies for affiliates to view their own data
    - Add policies for system to create sales records

  3. Changes
    - Add `is_affiliate` and `affiliate_code` columns to profiles table
*/

-- Add affiliate fields to profiles
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'is_affiliate'
  ) THEN
    ALTER TABLE profiles ADD COLUMN is_affiliate boolean DEFAULT false;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'affiliate_code'
  ) THEN
    ALTER TABLE profiles ADD COLUMN affiliate_code text UNIQUE;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'total_commission'
  ) THEN
    ALTER TABLE profiles ADD COLUMN total_commission numeric DEFAULT 0;
  END IF;
END $$;

-- Create affiliate_sales table
CREATE TABLE IF NOT EXISTS affiliate_sales (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  affiliate_id uuid REFERENCES profiles(id) NOT NULL,
  customer_email text NOT NULL,
  plan_name text NOT NULL,
  sale_amount numeric NOT NULL,
  commission_amount numeric NOT NULL,
  transaction_id text,
  status text DEFAULT 'completed',
  sale_date timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE affiliate_sales ENABLE ROW LEVEL SECURITY;

-- Affiliates can view their own sales
DROP POLICY IF EXISTS "Affiliates can view own sales" ON affiliate_sales;
CREATE POLICY "Affiliates can view own sales"
  ON affiliate_sales
  FOR SELECT
  TO authenticated
  USING (auth.uid() = affiliate_id);

-- System can insert sales records (via edge function)
DROP POLICY IF EXISTS "Service role can insert sales" ON affiliate_sales;
CREATE POLICY "Service role can insert sales"
  ON affiliate_sales
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Create affiliate_links table
CREATE TABLE IF NOT EXISTS affiliate_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  affiliate_id uuid REFERENCES profiles(id) NOT NULL,
  link_code text UNIQUE NOT NULL,
  plan_id text NOT NULL,
  clicks integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE affiliate_links ENABLE ROW LEVEL SECURITY;

-- Affiliates can view their own links
DROP POLICY IF EXISTS "Affiliates can view own links" ON affiliate_links;
CREATE POLICY "Affiliates can view own links"
  ON affiliate_links
  FOR SELECT
  TO authenticated
  USING (auth.uid() = affiliate_id);

-- Affiliates can create their own links
DROP POLICY IF EXISTS "Affiliates can create own links" ON affiliate_links;
CREATE POLICY "Affiliates can create own links"
  ON affiliate_links
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = affiliate_id);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_affiliate_sales_affiliate_id ON affiliate_sales(affiliate_id);
CREATE INDEX IF NOT EXISTS idx_affiliate_sales_status ON affiliate_sales(status);
CREATE INDEX IF NOT EXISTS idx_affiliate_links_affiliate_id ON affiliate_links(affiliate_id);
CREATE INDEX IF NOT EXISTS idx_affiliate_links_code ON affiliate_links(link_code);
