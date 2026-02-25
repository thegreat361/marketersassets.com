/*
  # Create House Vetting Submissions Table

  ## Summary
  Creates a table to store UAE Family Office vetting form submissions from the
  /alignment-review page. Each submission is automatically scored and tiered
  using the qualification scorecard logic.

  ## New Tables
  - `vetting_submissions`
    - `id` (uuid, primary key) — unique identifier
    - `house_name` (text) — name of the family office or holding group
    - `emirate` (text) — home emirate (Abu Dhabi, Dubai, etc.)
    - `entities` (text) — number of entities under the house
    - `sectors` (text[]) — array of sectors the house operates in
    - `sovereignty_status` (text) — how they feel about data sovereignty
    - `intended_use` (text) — how they intend to use the platform
    - `timeline` (text) — deployment timeline preference
    - `score` (integer) — qualification score 0–10
    - `tier` (text) — tier label (Alpha, High, Medium, Low)
    - `score_breakdown` (jsonb) — detailed scoring breakdown
    - `submitted_at` (timestamptz) — submission timestamp
    - `ip_hint` (text, nullable) — optional metadata

  ## Security
  - RLS enabled — anonymous users can INSERT only
  - No SELECT policy for public — submissions are read-only via service role
*/

CREATE TABLE IF NOT EXISTS vetting_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  house_name text NOT NULL DEFAULT '',
  emirate text NOT NULL DEFAULT '',
  entities text NOT NULL DEFAULT '',
  sectors text[] NOT NULL DEFAULT '{}',
  sovereignty_status text NOT NULL DEFAULT '',
  intended_use text NOT NULL DEFAULT '',
  timeline text NOT NULL DEFAULT '',
  score integer NOT NULL DEFAULT 0,
  tier text NOT NULL DEFAULT '',
  score_breakdown jsonb NOT NULL DEFAULT '{}',
  submitted_at timestamptz NOT NULL DEFAULT now(),
  ip_hint text
);

ALTER TABLE vetting_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a vetting form"
  ON vetting_submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
