-- Aero & Kova Cloudflare D1 live slice, migration 0001.
-- Newsletter subscribers, gallery comments/reactions, admin queue.
-- Public brand data stays baubles-only: no supplier links, yen costs,
-- or administrator sourcing records ever enter these tables.

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'subscribed'
    CHECK (status IN ('subscribed', 'unsubscribed')),
  source TEXT NOT NULL DEFAULT 'zine',
  consent_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  unsubscribed_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_newsletter_status
  ON newsletter_subscribers (status, created_at);

CREATE TABLE IF NOT EXISTS gallery_comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  item_slug TEXT NOT NULL,
  display_name TEXT NOT NULL,
  body TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'approved', 'hidden')),
  ip_hash TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  moderated_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_comments_item_status
  ON gallery_comments (item_slug, status, created_at);
CREATE INDEX IF NOT EXISTS idx_comments_status_created
  ON gallery_comments (status, created_at);

CREATE TABLE IF NOT EXISTS gallery_reactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  item_slug TEXT NOT NULL,
  reaction TEXT NOT NULL
    CHECK (reaction IN ('heart', 'gem', 'star', 'wow')),
  ip_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (item_slug, reaction, ip_hash)
);
CREATE INDEX IF NOT EXISTS idx_reactions_item
  ON gallery_reactions (item_slug, reaction);

CREATE TABLE IF NOT EXISTS admin_queue (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  kind TEXT NOT NULL
    CHECK (kind IN ('newsletter', 'comment', 'reaction', 'interest')),
  ref_id INTEGER,
  summary TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open'
    CHECK (status IN ('open', 'done', 'dismissed')),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  resolved_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_admin_queue_status
  ON admin_queue (status, created_at);
