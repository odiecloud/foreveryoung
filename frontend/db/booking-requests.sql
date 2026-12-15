CREATE TABLE IF NOT EXISTS booking_requests (
  id TEXT PRIMARY KEY NOT NULL,
  category TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  destination TEXT NOT NULL,
  departure TEXT,
  travelers INTEGER NOT NULL CHECK (travelers BETWEEN 1 AND 500),
  days INTEGER CHECK (days BETWEEN 1 AND 365),
  notes TEXT NOT NULL,
  tour TEXT NOT NULL,
  fingerprint TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'quoted', 'confirmed', 'closed')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS booking_requests_status_created_at
ON booking_requests (status, created_at);
