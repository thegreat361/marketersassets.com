/*
  # Fix Affiliate Indexes and Cleanup Unused Indexes

  ## Changes Made
  
  1. **Add Missing Indexes for Affiliate Foreign Keys**
     - Add index on `affiliate_links.affiliate_id` for optimal JOIN performance
     - Add index on `affiliate_sales.affiliate_id` for optimal JOIN performance

  2. **Remove Unused Indexes**
     - Drop `idx_asset_shares_asset_id` (not being used)
     - Drop `idx_asset_shares_user_id` (not being used)
     - Drop `idx_assets_user_id` (not being used)
     - Drop `idx_sovereign_exports_user_id` (not being used)

  ## Performance Impact
  - Improved query performance on affiliate relationships
  - Reduced database bloat by removing indexes that aren't being utilized
  - Better resource utilization

  ## Notes
  - The indexes on asset_shares, assets, and sovereign_exports were created but
    not actually being used by query planner, indicating current queries don't
    benefit from them. They can be re-added if query patterns change.
*/

-- Add missing indexes for affiliate foreign keys
CREATE INDEX IF NOT EXISTS idx_affiliate_links_affiliate_id ON public.affiliate_links(affiliate_id);
CREATE INDEX IF NOT EXISTS idx_affiliate_sales_affiliate_id ON public.affiliate_sales(affiliate_id);

-- Drop unused indexes that aren't being utilized by queries
DROP INDEX IF EXISTS idx_asset_shares_asset_id;
DROP INDEX IF EXISTS idx_asset_shares_user_id;
DROP INDEX IF EXISTS idx_assets_user_id;
DROP INDEX IF EXISTS idx_sovereign_exports_user_id;