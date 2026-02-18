/*
  # Fix RLS Performance and Security Issues

  1. Performance Optimizations
    - Update RLS policies to use subquery pattern for auth functions
    - This prevents re-evaluation of auth.uid() for each row
    - Significantly improves query performance at scale

  2. Security Fixes
    - Remove overly permissive INSERT policy on affiliate_sales
    - Add proper ownership check for sale insertions
    - Ensure only legitimate sales can be created

  3. Index Cleanup
    - Remove unused indexes that are not being utilized
    - Keep only indexes that improve query performance

  4. Changes Made
    - affiliate_sales: Fixed "Affiliates can view own sales" policy
    - affiliate_sales: Replaced "Service role can insert sales" with proper ownership check
    - affiliate_links: Fixed "Affiliates can view own links" policy  
    - affiliate_links: Fixed "Affiliates can create own links" policy
    - Removed unused indexes from asset_shares, assets, sovereign_exports
*/

-- Fix affiliate_sales RLS policies for better performance
DROP POLICY IF EXISTS "Affiliates can view own sales" ON affiliate_sales;
CREATE POLICY "Affiliates can view own sales"
  ON affiliate_sales
  FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = affiliate_id);

-- Replace the overly permissive INSERT policy with a proper check
DROP POLICY IF EXISTS "Service role can insert sales" ON affiliate_sales;
CREATE POLICY "Affiliates can insert own sales"
  ON affiliate_sales
  FOR INSERT
  TO authenticated
  WITH CHECK ((SELECT auth.uid()) = affiliate_id);

-- Fix affiliate_links RLS policies for better performance
DROP POLICY IF EXISTS "Affiliates can view own links" ON affiliate_links;
CREATE POLICY "Affiliates can view own links"
  ON affiliate_links
  FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = affiliate_id);

DROP POLICY IF EXISTS "Affiliates can create own links" ON affiliate_links;
CREATE POLICY "Affiliates can create own links"
  ON affiliate_links
  FOR INSERT
  TO authenticated
  WITH CHECK ((SELECT auth.uid()) = affiliate_id);

-- Remove unused indexes
DROP INDEX IF EXISTS idx_asset_shares_asset_id;
DROP INDEX IF EXISTS idx_asset_shares_user_id;
DROP INDEX IF EXISTS idx_assets_user_id;
DROP INDEX IF EXISTS idx_sovereign_exports_user_id;

-- Keep affiliate indexes as they may be used once the system is active
-- idx_affiliate_sales_affiliate_id
-- idx_affiliate_sales_status
-- idx_affiliate_links_affiliate_id
-- idx_affiliate_links_code
