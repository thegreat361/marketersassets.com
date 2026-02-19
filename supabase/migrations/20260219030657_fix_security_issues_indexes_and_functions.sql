/*
  # Fix Security Issues - Indexes and Functions

  ## Changes Made
  
  1. **Add Missing Indexes for Foreign Keys**
     - Add index on `asset_shares.asset_id` for optimal JOIN performance
     - Add index on `asset_shares.user_id` for optimal JOIN performance
     - Add index on `assets.user_id` for optimal JOIN performance
     - Add index on `sovereign_exports.user_id` for optimal JOIN performance

  2. **Remove Unused Indexes**
     - Drop `idx_affiliate_sales_affiliate_id` (unused index)
     - Drop `idx_affiliate_sales_status` (unused index)
     - Drop `idx_affiliate_links_affiliate_id` (unused index)
     - Drop `idx_affiliate_links_code` (unused index)

  3. **Fix Function Security**
     - Update `setup_royal_test_account` function with immutable search_path
     - This prevents search_path injection attacks

  ## Security Impact
  - Improved query performance on foreign key relationships
  - Reduced database bloat from unused indexes
  - Hardened function security against search_path manipulation
*/

-- Add missing indexes for foreign keys to improve query performance
CREATE INDEX IF NOT EXISTS idx_asset_shares_asset_id ON public.asset_shares(asset_id);
CREATE INDEX IF NOT EXISTS idx_asset_shares_user_id ON public.asset_shares(user_id);
CREATE INDEX IF NOT EXISTS idx_assets_user_id ON public.assets(user_id);
CREATE INDEX IF NOT EXISTS idx_sovereign_exports_user_id ON public.sovereign_exports(user_id);

-- Drop unused indexes to reduce database bloat
DROP INDEX IF EXISTS idx_affiliate_sales_affiliate_id;
DROP INDEX IF EXISTS idx_affiliate_sales_status;
DROP INDEX IF EXISTS idx_affiliate_links_affiliate_id;
DROP INDEX IF EXISTS idx_affiliate_links_code;

-- Fix function search_path security issue by recreating with SET search_path
DROP FUNCTION IF EXISTS public.setup_royal_test_account(text, text, text);

CREATE OR REPLACE FUNCTION public.setup_royal_test_account(
  royal_email text,
  royal_password text,
  royal_name text
)
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  new_user_id uuid;
  result json;
BEGIN
  -- Create auth user
  INSERT INTO auth.users (
    instance_id,
    id,
    aud,
    role,
    email,
    encrypted_password,
    email_confirmed_at,
    raw_app_meta_data,
    raw_user_meta_data,
    created_at,
    updated_at,
    confirmation_token,
    recovery_token,
    email_change_token_new,
    email_change
  )
  VALUES (
    '00000000-0000-0000-0000-000000000000',
    gen_random_uuid(),
    'authenticated',
    'authenticated',
    royal_email,
    crypt(royal_password, gen_salt('bf')),
    now(),
    '{"provider":"email","providers":["email"]}',
    jsonb_build_object('full_name', royal_name),
    now(),
    now(),
    '',
    '',
    '',
    ''
  )
  RETURNING id INTO new_user_id;

  -- Create profile
  INSERT INTO public.users (id, email, full_name, role, created_at)
  VALUES (new_user_id, royal_email, royal_name, 'sovereign', now());

  result := json_build_object(
    'success', true,
    'user_id', new_user_id,
    'email', royal_email,
    'message', 'Royal test account created successfully'
  );

  RETURN result;

EXCEPTION
  WHEN unique_violation THEN
    RETURN json_build_object(
      'success', false,
      'message', 'User already exists with this email'
    );
  WHEN OTHERS THEN
    RETURN json_build_object(
      'success', false,
      'message', SQLERRM
    );
END;
$$;