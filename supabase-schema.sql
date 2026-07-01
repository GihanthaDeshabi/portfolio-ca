-- ============================================================
-- Life By Numbers — Supabase Schema
-- Run this in your Supabase SQL Editor (Dashboard → SQL Editor)
-- ============================================================

-- ── 1. Enable UUID extension ──────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ── 2. Tables ─────────────────────────────────────────────────

-- Reports
CREATE TABLE IF NOT EXISTS reports (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title       TEXT NOT NULL,
  subtitle    TEXT,
  description TEXT,
  file_url    TEXT NOT NULL,
  file_path   TEXT NOT NULL,
  file_type   TEXT NOT NULL CHECK (file_type IN ('pdf','xlsx')),
  published   BOOLEAN DEFAULT TRUE,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Contact submissions
CREATE TABLE IF NOT EXISTS contact_submissions (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name       TEXT NOT NULL,
  email      TEXT NOT NULL,
  subject    TEXT NOT NULL,
  message    TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Newsletter subscribers
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email      TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── 3. updated_at trigger ─────────────────────────────────────
CREATE OR REPLACE FUNCTION handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON reports
  FOR EACH ROW EXECUTE FUNCTION handle_updated_at();

-- ── 4. Row-Level Security ──────────────────────────────────────
ALTER TABLE reports                ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions    ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Reports: anyone can read published; only auth users can write
CREATE POLICY "Public can read published reports"
  ON reports FOR SELECT
  USING (published = TRUE);

CREATE POLICY "Admins can read all reports"
  ON reports FOR SELECT
  TO authenticated
  USING (TRUE);

CREATE POLICY "Admins can insert reports"
  ON reports FOR INSERT
  TO authenticated
  WITH CHECK (TRUE);

CREATE POLICY "Admins can update reports"
  ON reports FOR UPDATE
  TO authenticated
  USING (TRUE);

CREATE POLICY "Admins can delete reports"
  ON reports FOR DELETE
  TO authenticated
  USING (TRUE);

-- Contact: anyone can insert; only auth can read
CREATE POLICY "Anyone can submit contact form"
  ON contact_submissions FOR INSERT
  WITH CHECK (TRUE);

CREATE POLICY "Admins can read contact submissions"
  ON contact_submissions FOR SELECT
  TO authenticated
  USING (TRUE);

-- Newsletter: anyone can insert; only auth can read
CREATE POLICY "Anyone can subscribe"
  ON newsletter_subscribers FOR INSERT
  WITH CHECK (TRUE);

CREATE POLICY "Admins can read subscribers"
  ON newsletter_subscribers FOR SELECT
  TO authenticated
  USING (TRUE);

-- ── 5. Storage bucket ─────────────────────────────────────────
-- Run in Supabase Dashboard → Storage → New Bucket
-- Name: reports
-- Public: true

-- Storage policies (run after creating the bucket)
CREATE POLICY "Public can read reports files"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'reports');

CREATE POLICY "Admins can upload report files"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'reports');

CREATE POLICY "Admins can update report files"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'reports');

CREATE POLICY "Admins can delete report files"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'reports');
