CREATE TABLE shipsite_contact_messages (id TEXT PRIMARY KEY NOT NULL, message TEXT NOT NULL CHECK(length(message) BETWEEN 1 AND 4000), email TEXT CHECK(email IS NULL OR length(email) BETWEEN 1 AND 254), created_at INTEGER NOT NULL DEFAULT (unixepoch()));
CREATE INDEX idx_contact_created_at ON shipsite_contact_messages(created_at DESC);
CREATE TABLE contact_rate_windows (source_key TEXT PRIMARY KEY NOT NULL, attempts INTEGER NOT NULL CHECK(attempts BETWEEN 1 AND 5), expires_at INTEGER NOT NULL);
CREATE INDEX idx_contact_rate_expiry ON contact_rate_windows(expires_at);
