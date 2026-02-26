
/*
  # Create Subscriptions Table

  1. New Tables
    - `subscriptions`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `paypal_subscription_id` (text, unique) — PayPal subscription ID (I-XXXXXXXXXX)
      - `paypal_plan_id` (text) — PayPal billing plan ID
      - `plan_id` (text) — internal plan key: starter, pro, elite, agency
      - `plan_name` (text) — human-readable name
      - `amount` (numeric) — monthly amount in USD
      - `currency` (text, default USD)
      - `status` (text) — active, cancelled, suspended, expired, pending
      - `payer_email` (text)
      - `payer_name` (text)
      - `next_billing_time` (timestamptz) — when next payment is due
      - `started_at` (timestamptz)
      - `cancelled_at` (timestamptz, nullable)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS
    - Authenticated users can view their own subscriptions
    - Service role manages inserts/updates via edge functions
*/

CREATE TABLE IF NOT EXISTS subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  paypal_subscription_id text UNIQUE NOT NULL,
  paypal_plan_id text NOT NULL DEFAULT '',
  plan_id text NOT NULL,
  plan_name text NOT NULL,
  amount numeric(10, 2) NOT NULL,
  currency text DEFAULT 'USD',
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'cancelled', 'suspended', 'expired')),
  payer_email text DEFAULT '',
  payer_name text DEFAULT '',
  next_billing_time timestamptz,
  started_at timestamptz,
  cancelled_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own subscriptions"
  ON subscriptions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS subscriptions_user_id_idx ON subscriptions(user_id);
CREATE INDEX IF NOT EXISTS subscriptions_paypal_subscription_id_idx ON subscriptions(paypal_subscription_id);
CREATE INDEX IF NOT EXISTS subscriptions_status_idx ON subscriptions(status);
CREATE INDEX IF NOT EXISTS subscriptions_plan_id_idx ON subscriptions(plan_id);
