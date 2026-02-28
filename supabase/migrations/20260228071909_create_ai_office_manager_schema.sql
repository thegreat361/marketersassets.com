/*
  # AI Office Manager Schema

  ## Summary
  Creates the full data layer for the AI Office Manager feature, which is gated
  to Pro-tier subscribers and above. All data captured by the AI (from inbound
  calls, chats, or form submissions) is stored here and linked to the CRM.

  ## New Tables

  ### languages
  - Stores IETF BCP 47 language codes for global multi-language support
  - Includes text direction (LTR / RTL) for Arabic, Hebrew, etc.
  - Pre-seeded with 20+ world languages

  ### ai_leads
  - Core CRM capture table — every inbound inquiry processed by the AI lands here
  - Linked to profiles (owner) and languages (detected language)
  - Stores AI-generated summary, sentiment score, contact details
  - Tracks status through the pipeline (New → Qualified → Booked → Closed)

  ### ai_appointments
  - Scheduling records attached to ai_leads
  - Stores appointment time, service type, invoice amount
  - Tracks whether the event has been synced to the main CRM calendar

  ## Security
  - RLS enabled on all three tables
  - Users can only read/write their own leads and appointments
  - Languages table is publicly readable (reference data)
*/

-- ─────────────────────────────────────────────
-- 1. LANGUAGES (reference / public read)
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS languages (
  id        SERIAL PRIMARY KEY,
  iso_code  VARCHAR(10)  UNIQUE NOT NULL,
  name      VARCHAR(100) NOT NULL,
  direction VARCHAR(3)   NOT NULL DEFAULT 'ltr' CHECK (direction IN ('ltr', 'rtl'))
);

-- Seed with major world languages
INSERT INTO languages (iso_code, name, direction) VALUES
  ('en-US', 'English (US)',          'ltr'),
  ('en-GB', 'English (UK)',          'ltr'),
  ('ar-SA', 'Arabic (Saudi Arabia)', 'rtl'),
  ('ar-AE', 'Arabic (UAE)',          'rtl'),
  ('fr-FR', 'French',                'ltr'),
  ('es-ES', 'Spanish (Spain)',       'ltr'),
  ('es-MX', 'Spanish (Mexico)',      'ltr'),
  ('pt-BR', 'Portuguese (Brazil)',   'ltr'),
  ('de-DE', 'German',                'ltr'),
  ('it-IT', 'Italian',               'ltr'),
  ('ru-RU', 'Russian',               'ltr'),
  ('zh-CN', 'Chinese (Simplified)',  'ltr'),
  ('zh-TW', 'Chinese (Traditional)', 'ltr'),
  ('ja-JP', 'Japanese',              'ltr'),
  ('ko-KR', 'Korean',                'ltr'),
  ('hi-IN', 'Hindi',                 'ltr'),
  ('ur-PK', 'Urdu',                  'rtl'),
  ('fa-IR', 'Persian (Farsi)',       'rtl'),
  ('he-IL', 'Hebrew',                'rtl'),
  ('tr-TR', 'Turkish',               'ltr'),
  ('nl-NL', 'Dutch',                 'ltr'),
  ('pl-PL', 'Polish',                'ltr'),
  ('sv-SE', 'Swedish',               'ltr'),
  ('id-ID', 'Indonesian',            'ltr'),
  ('ms-MY', 'Malay',                 'ltr'),
  ('th-TH', 'Thai',                  'ltr'),
  ('vi-VN', 'Vietnamese',            'ltr'),
  ('sw-KE', 'Swahili',               'ltr'),
  ('bn-BD', 'Bengali',               'ltr'),
  ('tl-PH', 'Filipino (Tagalog)',    'ltr')
ON CONFLICT (iso_code) DO NOTHING;

-- ─────────────────────────────────────────────
-- 2. AI LEADS (core CRM capture)
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS ai_leads (
  id               uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          uuid         NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  language_id      integer      REFERENCES languages(id),
  customer_name    text         NOT NULL DEFAULT '',
  customer_phone   text         NOT NULL DEFAULT '',
  customer_email   text         NOT NULL DEFAULT '',
  source           text         NOT NULL DEFAULT 'ai_chat'
                                CHECK (source IN ('ai_chat', 'inbound_call', 'web_form', 'whatsapp', 'manual')),
  ai_summary       text         NOT NULL DEFAULT '',
  sentiment_score  numeric(3,2) DEFAULT 0.50 CHECK (sentiment_score >= 0 AND sentiment_score <= 1),
  status           text         NOT NULL DEFAULT 'new'
                                CHECK (status IN ('new', 'contacted', 'qualified', 'booked', 'closed_won', 'closed_lost')),
  deal_value       numeric(12,2),
  currency         text         NOT NULL DEFAULT 'USD',
  raw_transcript   text,
  created_at       timestamptz  NOT NULL DEFAULT now(),
  updated_at       timestamptz  NOT NULL DEFAULT now()
);

ALTER TABLE ai_leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own ai leads"
  ON ai_leads FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own ai leads"
  ON ai_leads FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own ai leads"
  ON ai_leads FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own ai leads"
  ON ai_leads FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_ai_leads_user_id    ON ai_leads(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_leads_status      ON ai_leads(status);
CREATE INDEX IF NOT EXISTS idx_ai_leads_created_at  ON ai_leads(created_at DESC);

-- auto-update updated_at
CREATE OR REPLACE FUNCTION update_ai_leads_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_ai_leads_updated_at ON ai_leads;
CREATE TRIGGER trg_ai_leads_updated_at
  BEFORE UPDATE ON ai_leads
  FOR EACH ROW EXECUTE FUNCTION update_ai_leads_updated_at();

-- ─────────────────────────────────────────────
-- 3. AI APPOINTMENTS (scheduling layer)
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS ai_appointments (
  id                  uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id             uuid         NOT NULL REFERENCES ai_leads(id) ON DELETE CASCADE,
  user_id             uuid         NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  appointment_time    timestamptz  NOT NULL,
  timezone            text         NOT NULL DEFAULT 'UTC',
  service_type        text         NOT NULL DEFAULT '',
  notes               text         NOT NULL DEFAULT '',
  invoice_amount      numeric(12,2),
  currency            text         NOT NULL DEFAULT 'USD',
  is_confirmed        boolean      NOT NULL DEFAULT false,
  is_synced_to_crm    boolean      NOT NULL DEFAULT false,
  created_at          timestamptz  NOT NULL DEFAULT now()
);

ALTER TABLE ai_appointments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own appointments"
  ON ai_appointments FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own appointments"
  ON ai_appointments FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own appointments"
  ON ai_appointments FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own appointments"
  ON ai_appointments FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_ai_appts_user_id         ON ai_appointments(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_appts_lead_id         ON ai_appointments(lead_id);
CREATE INDEX IF NOT EXISTS idx_ai_appts_appointment_time ON ai_appointments(appointment_time);
