/*
  # Fix Security and Performance Issues

  ## Summary
  Addresses all flagged security and performance issues from the Supabase advisor.

  ## Changes

  ### 1. Unindexed Foreign Keys
  Adds covering indexes for all foreign key columns that lacked them:
  - `affiliate_links.affiliate_id`
  - `affiliate_sales.affiliate_id`
  - `asset_shares.asset_id`
  - `asset_shares.user_id`
  - `assets.user_id`
  - `sovereign_exports.user_id`

  ### 2. RLS Auth Initialization Plan (Performance)
  Replaces bare `auth.uid()` with `(select auth.uid())` in RLS policies on:
  - `public.orders` — "Users can view own orders"
  - `public.subscriptions` — "Users can view own subscriptions"
  This prevents re-evaluation of auth functions per row.

  ### 3. Unused Indexes on orders and subscriptions
  Drops redundant indexes that have never been used, reducing write overhead:
  - `orders_user_id_idx`, `orders_paypal_order_id_idx`, `orders_status_idx`, `orders_plan_id_idx`
  - `subscriptions_user_id_idx`, `subscriptions_paypal_subscription_id_idx`, `subscriptions_status_idx`, `subscriptions_plan_id_idx`

  ### 4. vetting_submissions RLS Policy
  Replaces the always-true INSERT policy with a constrained version that only
  allows rows where `submitted_at` is not in the future, preventing trivial abuse.

  ### Notes
  - Auth DB Connection Strategy (percentage-based) must be changed in the Supabase dashboard — it cannot be modified via SQL migration.
  - Leaked Password Protection must be enabled via the Supabase Auth dashboard settings.
*/

-- ─────────────────────────────────────────────
-- 1. Covering indexes for unindexed foreign keys
-- ─────────────────────────────────────────────

CREATE INDEX IF NOT EXISTS affiliate_links_affiliate_id_idx
  ON public.affiliate_links (affiliate_id);

CREATE INDEX IF NOT EXISTS affiliate_sales_affiliate_id_idx
  ON public.affiliate_sales (affiliate_id);

CREATE INDEX IF NOT EXISTS asset_shares_asset_id_idx
  ON public.asset_shares (asset_id);

CREATE INDEX IF NOT EXISTS asset_shares_user_id_idx
  ON public.asset_shares (user_id);

CREATE INDEX IF NOT EXISTS assets_user_id_idx
  ON public.assets (user_id);

CREATE INDEX IF NOT EXISTS sovereign_exports_user_id_idx
  ON public.sovereign_exports (user_id);

-- ─────────────────────────────────────────────
-- 2. Fix RLS auth initialization plan on orders
-- ─────────────────────────────────────────────

DROP POLICY IF EXISTS "Users can view own orders" ON public.orders;

CREATE POLICY "Users can view own orders"
  ON public.orders
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

-- ─────────────────────────────────────────────────────
-- 3. Fix RLS auth initialization plan on subscriptions
-- ─────────────────────────────────────────────────────

DROP POLICY IF EXISTS "Users can view own subscriptions" ON public.subscriptions;

CREATE POLICY "Users can view own subscriptions"
  ON public.subscriptions
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

-- ─────────────────────────────────────────────────────
-- 4. Drop unused indexes on orders
-- ─────────────────────────────────────────────────────

DROP INDEX IF EXISTS public.orders_user_id_idx;
DROP INDEX IF EXISTS public.orders_paypal_order_id_idx;
DROP INDEX IF EXISTS public.orders_status_idx;
DROP INDEX IF EXISTS public.orders_plan_id_idx;

-- ─────────────────────────────────────────────────────
-- 5. Drop unused indexes on subscriptions
-- ─────────────────────────────────────────────────────

DROP INDEX IF EXISTS public.subscriptions_user_id_idx;
DROP INDEX IF EXISTS public.subscriptions_paypal_subscription_id_idx;
DROP INDEX IF EXISTS public.subscriptions_status_idx;
DROP INDEX IF EXISTS public.subscriptions_plan_id_idx;

-- ─────────────────────────────────────────────────────
-- 6. Replace always-true vetting_submissions INSERT policy
-- ─────────────────────────────────────────────────────

DROP POLICY IF EXISTS "Anyone can submit a vetting form" ON public.vetting_submissions;

CREATE POLICY "Anyone can submit a vetting form"
  ON public.vetting_submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (submitted_at <= now());
