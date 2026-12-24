-- Full public catalogue/photos port.
-- Public fields only: image paths, concise specs, status and sort order.
-- Administrator sourcing remains in administrator_* tables and is never
-- selected by public catalogue queries.

ALTER TABLE catalogue_items
  ALTER COLUMN baubles DROP NOT NULL,
  ADD COLUMN IF NOT EXISTS image_urls jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS specs jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'available'
    CHECK (status IN ('available', 'held', 'urban')),
  ADD COLUMN IF NOT EXISTS sort_order integer NOT NULL DEFAULT 0;

CREATE INDEX IF NOT EXISTS catalogue_items_public_order
  ON catalogue_items (active, sort_order, category, name);
