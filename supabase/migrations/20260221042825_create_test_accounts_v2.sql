
/*
  # Create Test Accounts v2

  Inserts 5 sovereign + affiliate test accounts into auth.users.
  A trigger (on_auth_user_created) auto-creates the profile row.
  We then UPDATE those profiles to set sovereign/affiliate flags.

  All accounts bypass email confirmation via email_confirmed_at = now().
*/

DO $$
DECLARE
  uid1 uuid := gen_random_uuid();
  uid2 uuid := gen_random_uuid();
  uid3 uuid := gen_random_uuid();
  uid4 uuid := gen_random_uuid();
  uid5 uuid := gen_random_uuid();
BEGIN
  INSERT INTO auth.users (
    id, instance_id, email, encrypted_password, email_confirmed_at,
    raw_app_meta_data, raw_user_meta_data,
    aud, role, created_at, updated_at,
    confirmation_token, recovery_token, email_change_token_new, email_change
  ) VALUES
  (
    uid1, '00000000-0000-0000-0000-000000000000',
    'test.king1@royalalliance.ae',
    crypt('RoyalK1ng!2026$Dubai#Secure', gen_salt('bf')),
    now(), '{"provider":"email","providers":["email"]}', '{}',
    'authenticated', 'authenticated', now(), now(), '', '', '', ''
  ),
  (
    uid2, '00000000-0000-0000-0000-000000000000',
    'test.king2@royalalliance.ae',
    crypt('Emirates$Royal!2K26#Elite', gen_salt('bf')),
    now(), '{"provider":"email","providers":["email"]}', '{}',
    'authenticated', 'authenticated', now(), now(), '', '', '', ''
  ),
  (
    uid3, '00000000-0000-0000-0000-000000000000',
    'test.king3@royalalliance.ae',
    crypt('Sovereign#UAE!26$Power', gen_salt('bf')),
    now(), '{"provider":"email","providers":["email"]}', '{}',
    'authenticated', 'authenticated', now(), now(), '', '', '', ''
  ),
  (
    uid4, '00000000-0000-0000-0000-000000000000',
    'test.king4@royalalliance.ae',
    crypt('FamilyOffice!Dubai$2026', gen_salt('bf')),
    now(), '{"provider":"email","providers":["email"]}', '{}',
    'authenticated', 'authenticated', now(), now(), '', '', '', ''
  ),
  (
    uid5, '00000000-0000-0000-0000-000000000000',
    'test.king5@royalalliance.ae',
    crypt('Principal!Elite#2026$UAE', gen_salt('bf')),
    now(), '{"provider":"email","providers":["email"]}', '{}',
    'authenticated', 'authenticated', now(), now(), '', '', '', ''
  );

  UPDATE public.profiles SET
    is_sovereign = true,
    is_affiliate = true,
    subscription_status = 'active',
    affiliate_code = 'KING1UAE'
  WHERE id = uid1;

  UPDATE public.profiles SET
    is_sovereign = true,
    is_affiliate = true,
    subscription_status = 'active',
    affiliate_code = 'KING2UAE'
  WHERE id = uid2;

  UPDATE public.profiles SET
    is_sovereign = true,
    is_affiliate = true,
    subscription_status = 'active',
    affiliate_code = 'KING3UAE'
  WHERE id = uid3;

  UPDATE public.profiles SET
    is_sovereign = true,
    is_affiliate = true,
    subscription_status = 'active',
    affiliate_code = 'KING4UAE'
  WHERE id = uid4;

  UPDATE public.profiles SET
    is_sovereign = true,
    is_affiliate = true,
    subscription_status = 'active',
    affiliate_code = 'KING5UAE'
  WHERE id = uid5;
END $$;
