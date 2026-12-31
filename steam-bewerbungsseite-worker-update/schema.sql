CREATE TABLE IF NOT EXISTS applications (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  profile TEXT,
  genres TEXT NOT NULL,
  library TEXT,
  frequency TEXT,
  teamplay TEXT,
  scenario TEXT,
  contribute TEXT,
  why TEXT NOT NULL,
  score INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS applications_created_at ON applications(created_at DESC);
