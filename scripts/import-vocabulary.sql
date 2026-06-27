-- Japanese Learning App - Vocabulary Database Migration
-- Import từ vocabulary table từ local PostgreSQL
-- Total: 3,505 words across N1-N5 levels

-- Create table
CREATE TABLE IF NOT EXISTS vocabulary (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  japanese TEXT NOT NULL UNIQUE,
  vietnamese TEXT NOT NULL,
  english TEXT DEFAULT '',
  level VARCHAR(2) NOT NULL CHECK (level IN ('N5', 'N4', 'N3', 'N2', 'N1')),
  source TEXT DEFAULT 'JLPT',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_vocabulary_level ON vocabulary(level);
CREATE INDEX IF NOT EXISTS idx_vocabulary_japanese ON vocabulary(japanese);

-- Enable RLS for public access
ALTER TABLE vocabulary ENABLE ROW LEVEL SECURITY;

-- Allow anonymous read access
CREATE POLICY "Allow anonymous read" ON vocabulary
  FOR SELECT USING (true);

-- Sample data (tùy theo bạn import toàn bộ từ local DB hoặc thêm từng batch)
-- COPY vocabulary (japanese, vietnamese, english, level, source) FROM STDIN;

-- Quick test - Thêm 1 từ để test
INSERT INTO vocabulary (japanese, vietnamese, english, level, source)
VALUES ('日本語', 'tiếng Nhật', 'Japanese language', 'N3', 'JLPT')
ON CONFLICT (japanese) DO NOTHING;
