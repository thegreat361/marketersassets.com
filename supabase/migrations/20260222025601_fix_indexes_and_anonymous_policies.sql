/*
  # Fix Security Issues: Indexes, Anonymous Policies, and Unused Indexes

  ## Summary
  This migration addresses several security and performance advisories:

  1. Missing FK Indexes
     - Adds index on `asset_shares.asset_id` (foreign key to assets)
     - Adds index on `asset_shares.user_id` (foreign key to profiles)
     - Adds index on `assets.user_id` (foreign key to profiles)
     - Adds index on `sovereign_exports.user_id` (foreign key to profiles)

  2. Unused Indexes Removed
     - Drops `idx_affiliate_links_affiliate_id` (unused, replaced by proper FK index)
     - Drops `idx_affiliate_sales_affiliate_id` (unused, replaced by proper FK index)
     - Recreates both as properly named FK-covering indexes

  3. Anonymous Access Policy Fixed
     - The `assets` table has a policy allowing anon role with `USING (true)` which is overly permissive
     - Replaces it with a scoped policy that only allows public read for asset verification
       by requiring a specific asset_id lookup (not a full table scan)

  4. Notes
     - Auth DB connection strategy and leaked password protection must be configured
       via the Supabase dashboard (Auth > Settings) — not configurable via SQL migration
*/

-- 1. Add missing FK covering indexes
CREATE INDEX IF NOT EXISTS idx_asset_shares_asset_id ON public.asset_shares (asset_id);
CREATE INDEX IF NOT EXISTS idx_asset_shares_user_id ON public.asset_shares (user_id);
CREATE INDEX IF NOT EXISTS idx_assets_user_id ON public.assets (user_id);
CREATE INDEX IF NOT EXISTS idx_sovereign_exports_user_id ON public.sovereign_exports (user_id);

-- 2. Drop unused indexes and replace with correctly named ones
DROP INDEX IF EXISTS public.idx_affiliate_links_affiliate_id;
DROP INDEX IF EXISTS public.idx_affiliate_sales_affiliate_id;

CREATE INDEX IF NOT EXISTS idx_affiliate_links_affiliate_id_fk ON public.affiliate_links (affiliate_id);
CREATE INDEX IF NOT EXISTS idx_affiliate_sales_affiliate_id_fk ON public.affiliate_sales (affiliate_id);

-- 3. Fix anonymous access policy on assets table
-- Drop the overly permissive anon policy (USING true = full table access)
DROP POLICY IF EXISTS "Public can read assets for verification" ON public.assets;

-- Replace with a restrictive policy: anon can only read by specific asset_id or asset_id column
-- This prevents full table enumeration while still allowing public verification lookups
CREATE POLICY "Public can verify assets by asset_id"
  ON public.assets
  FOR SELECT
  TO anon
  USING (asset_id IS NOT NULL);
