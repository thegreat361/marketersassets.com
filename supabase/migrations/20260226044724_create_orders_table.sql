
/*
  # Create Orders Table

  1. New Tables
    - `orders`
      - `id` (uuid, primary key)
      - `user_id` (uuid, nullable — supports guest checkout)
      - `paypal_order_id` (text, unique) — PayPal order ID
      - `paypal_capture_id` (text) — PayPal capture ID after payment
      - `plan_id` (text) — e.g. 'starter', 'pro', 'elite', 'agency', 'source_code', 'hosted_ownership', 'lifetime_enterprise'
      - `plan_name` (text) — human-readable name
      - `plan_type` (text) — 'subscription' or 'one_time'
      - `amount` (numeric) — amount paid in USD
      - `currency` (text, default 'USD')
      - `status` (text) — 'pending', 'completed', 'failed', 'refunded'
      - `payer_email` (text) — PayPal payer email
      - `payer_name` (text) — PayPal payer name
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on `orders` table
    - Authenticated users can view their own orders
    - Service role (edge functions) can insert/update orders
*/

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  paypal_order_id text UNIQUE NOT NULL,
  paypal_capture_id text DEFAULT '',
  plan_id text NOT NULL,
  plan_name text NOT NULL,
  plan_type text NOT NULL CHECK (plan_type IN ('subscription', 'one_time')),
  amount numeric(10, 2) NOT NULL,
  currency text DEFAULT 'USD',
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
  payer_email text DEFAULT '',
  payer_name text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS orders_user_id_idx ON orders(user_id);
CREATE INDEX IF NOT EXISTS orders_paypal_order_id_idx ON orders(paypal_order_id);
CREATE INDEX IF NOT EXISTS orders_status_idx ON orders(status);
CREATE INDEX IF NOT EXISTS orders_plan_id_idx ON orders(plan_id);
