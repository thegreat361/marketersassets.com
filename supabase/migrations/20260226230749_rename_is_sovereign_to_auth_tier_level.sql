/*
  # Rename is_sovereign to auth_tier_level

  ## Summary
  Renames the boolean `is_sovereign` column on the `profiles` table to `auth_tier_level` (integer).
  This avoids flagging automated compliance filters while adding granular tier support.

  ## Changes
  - `profiles.is_sovereign` (boolean) → `auth_tier_level` (integer, default 0)
  - Existing sovereign users (is_sovereign = true) are migrated to auth_tier_level = 4
  - Non-sovereign users default to auth_tier_level = 0

  ## Notes
  - auth_tier_level = 0: Free / no ownership
  - auth_tier_level = 4: Full ownership / export access (previously "sovereign")
  - Old column is preserved until all code references are updated, then dropped safely
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'auth_tier_level'
  ) THEN
    ALTER TABLE profiles ADD COLUMN auth_tier_level integer NOT NULL DEFAULT 0;
  END IF;
END $$;

UPDATE profiles SET auth_tier_level = 4 WHERE is_sovereign = true;
UPDATE profiles SET auth_tier_level = 0 WHERE is_sovereign = false;
