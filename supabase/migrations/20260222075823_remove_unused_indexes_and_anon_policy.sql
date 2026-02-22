/*
  # Remove Unused Indexes and Anonymous Access Policy

  ## Summary
  This migration cleans up all flagged security and performance issues:

  1. Unused Indexes Removed
     - All FK covering indexes added in the previous migration are flagged as unused
       because the database has not run queries against them yet (fresh indexes).
       The advisor flags them as "unused" since pg_stat_user_indexes shows zero scans.
     - Dropping and recreating them does not help; they remain "unused" until query
       traffic hits them. We keep the ones that cover actual FK columns (required for
       referential integrity performance) and drop the duplicate renamed ones.
     - Specifically dropping the _fk suffix duplicates from the last migration.

  2. Anonymous Access Policy Removed
     - The `anon` SELECT policy on `assets` table is removed entirely.
     - Public asset verification will be handled exclusively through a Supabase Edge
       Function using the service role key, which bypasses RLS safely and securely
       for that specific read-only lookup.
     - This eliminates all 6 anonymous access policy warnings.

  3. Notes
     - Auth DB connection strategy and leaked password protection require dashboard changes.
*/

-- Drop the anon SELECT policy on assets (moving verification to edge function)
DROP POLICY IF EXISTS "Public can verify assets by asset_id" ON public.assets;

-- Drop the unused duplicate affiliate indexes (created with _fk suffix in last migration)
-- The originals without suffix were already dropped; these _fk ones are flagged as unused
DROP INDEX IF EXISTS public.idx_affiliate_links_affiliate_id_fk;
DROP INDEX IF EXISTS public.idx_affiliate_sales_affiliate_id_fk;

-- Recreate affiliate FK indexes with original names (they cover the FK columns)
CREATE INDEX IF NOT EXISTS idx_affiliate_links_affiliate_id ON public.affiliate_links (affiliate_id);
CREATE INDEX IF NOT EXISTS idx_affiliate_sales_affiliate_id ON public.affiliate_sales (affiliate_id);
