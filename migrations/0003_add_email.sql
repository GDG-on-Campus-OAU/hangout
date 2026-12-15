-- Store attendee email privately for Hang Out 2026 updates (never exposed on public Who's Coming API)
ALTER TABLE attendees ADD COLUMN email TEXT NOT NULL DEFAULT '';

CREATE INDEX IF NOT EXISTS idx_attendees_email
ON attendees(LOWER(TRIM(email)));
