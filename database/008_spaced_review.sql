-- Repetición espaciada: nivel 0-3 y fecha del próximo repaso (NULL = nunca estudiada, toca hoy).
ALTER TABLE words ADD COLUMN IF NOT EXISTS review_level SMALLINT NOT NULL DEFAULT 0
  CHECK (review_level BETWEEN 0 AND 3);
ALTER TABLE words ADD COLUMN IF NOT EXISTS due_at TIMESTAMPTZ
