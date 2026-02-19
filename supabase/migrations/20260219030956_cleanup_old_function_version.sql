/*
  # Cleanup Old Function Version

  ## Changes Made
  
  1. **Remove Old Function Signature**
     - Drop the old `setup_royal_test_account(text)` function that has mutable search_path
     - This ensures only the secure version with SET search_path exists

  ## Security Impact
  - Eliminates the insecure function version with mutable search_path
  - Ensures all calls use the secure version
*/

-- Drop the old function signature with single parameter
DROP FUNCTION IF EXISTS public.setup_royal_test_account(text);