/*
  # Fix Security and Performance Issues

  1. Missing indexes on foreign keys
     - Add index on ai_leads.language_id
     - Add index on orders.user_id
     - Add index on subscriptions.user_id

  2. RLS policy optimization (auth initialization plan)
     - Replace auth.uid() with (select auth.uid()) in all affected policies
     - Tables: ai_appointments, ai_leads

  3. Drop unused indexes to reduce write overhead
     - affiliate_links_affiliate_id_idx
     - affiliate_sales_affiliate_id_idx
     - asset_shares_asset_id_idx, asset_shares_user_id_idx
     - assets_user_id_idx
     - sovereign_exports_user_id_idx
     - idx_ai_leads_user_id, idx_ai_leads_status, idx_ai_leads_created_at
     - idx_ai_appts_user_id, idx_ai_appts_lead_id, idx_ai_appts_appointment_time

  4. Enable RLS on public.languages table

  5. Fix mutable search_path on update_ai_leads_updated_at function
*/

-- =============================================
-- 1. Add missing foreign key indexes
-- =============================================
CREATE INDEX IF NOT EXISTS idx_ai_leads_language_id ON public.ai_leads(language_id);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON public.orders(user_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_user_id ON public.subscriptions(user_id);

-- =============================================
-- 2. Drop unused indexes
-- =============================================
DROP INDEX IF EXISTS public.affiliate_links_affiliate_id_idx;
DROP INDEX IF EXISTS public.affiliate_sales_affiliate_id_idx;
DROP INDEX IF EXISTS public.asset_shares_asset_id_idx;
DROP INDEX IF EXISTS public.asset_shares_user_id_idx;
DROP INDEX IF EXISTS public.assets_user_id_idx;
DROP INDEX IF EXISTS public.sovereign_exports_user_id_idx;
DROP INDEX IF EXISTS public.idx_ai_leads_user_id;
DROP INDEX IF EXISTS public.idx_ai_leads_status;
DROP INDEX IF EXISTS public.idx_ai_leads_created_at;
DROP INDEX IF EXISTS public.idx_ai_appts_user_id;
DROP INDEX IF EXISTS public.idx_ai_appts_lead_id;
DROP INDEX IF EXISTS public.idx_ai_appts_appointment_time;

-- =============================================
-- 3. Fix RLS policies on ai_leads (use select auth.uid())
-- =============================================
DROP POLICY IF EXISTS "Users can view own ai leads" ON public.ai_leads;
DROP POLICY IF EXISTS "Users can insert own ai leads" ON public.ai_leads;
DROP POLICY IF EXISTS "Users can update own ai leads" ON public.ai_leads;
DROP POLICY IF EXISTS "Users can delete own ai leads" ON public.ai_leads;

CREATE POLICY "Users can view own ai leads"
  ON public.ai_leads FOR SELECT
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

CREATE POLICY "Users can insert own ai leads"
  ON public.ai_leads FOR INSERT
  TO authenticated
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "Users can update own ai leads"
  ON public.ai_leads FOR UPDATE
  TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "Users can delete own ai leads"
  ON public.ai_leads FOR DELETE
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

-- =============================================
-- 4. Fix RLS policies on ai_appointments (use select auth.uid())
-- =============================================
DROP POLICY IF EXISTS "Users can view own appointments" ON public.ai_appointments;
DROP POLICY IF EXISTS "Users can insert own appointments" ON public.ai_appointments;
DROP POLICY IF EXISTS "Users can update own appointments" ON public.ai_appointments;
DROP POLICY IF EXISTS "Users can delete own appointments" ON public.ai_appointments;

CREATE POLICY "Users can view own appointments"
  ON public.ai_appointments FOR SELECT
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

CREATE POLICY "Users can insert own appointments"
  ON public.ai_appointments FOR INSERT
  TO authenticated
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "Users can update own appointments"
  ON public.ai_appointments FOR UPDATE
  TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "Users can delete own appointments"
  ON public.ai_appointments FOR DELETE
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

-- =============================================
-- 5. Enable RLS on public.languages
-- =============================================
ALTER TABLE public.languages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Languages are publicly readable"
  ON public.languages FOR SELECT
  TO authenticated
  USING (true);

-- =============================================
-- 6. Fix mutable search_path on update_ai_leads_updated_at
-- =============================================
ALTER FUNCTION public.update_ai_leads_updated_at() SET search_path = public;
