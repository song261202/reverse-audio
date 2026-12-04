CREATE TABLE shipsite_events (id TEXT PRIMARY KEY,name TEXT NOT NULL,path TEXT NOT NULL,props TEXT NOT NULL,occurred_at TEXT NOT NULL,sid TEXT NOT NULL DEFAULT '');
CREATE INDEX idx_events_occurred ON shipsite_events(occurred_at);
CREATE TABLE event_rate_windows(source_key TEXT PRIMARY KEY NOT NULL, attempts INTEGER NOT NULL, expires_at INTEGER NOT NULL);
