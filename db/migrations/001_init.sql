-- Aero & Kova standalone foundation schema.
-- Administrator sourcing fields live only in administrator_* tables and must
-- never be selected by public catalogue/member queries.

CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS citext;

CREATE TABLE IF NOT EXISTS members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email citext,
  password_hash text,
  role text NOT NULL DEFAULT 'member' CHECK (role IN ('member', 'administrator', 'founder')),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'closed')),
  dues_pathway text,
  bio text,
  interests text,
  portfolio_url text,
  threads_handle text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS members_email_unique ON members (lower(email)) WHERE email IS NOT NULL;

CREATE TABLE IF NOT EXISTS member_identities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id uuid NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  provider text NOT NULL,
  provider_subject text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (provider, provider_subject)
);

CREATE TABLE IF NOT EXISTS member_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id uuid NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  token_hash text NOT NULL UNIQUE,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS catalogue_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  category text NOT NULL CHECK (category IN ('Apple', 'Jewelry', 'Stream Gear', 'Urban Merch')),
  subcategory text,
  baubles integer NOT NULL CHECK (baubles >= 0),
  detail text NOT NULL DEFAULT '',
  image_url text,
  image_alt text NOT NULL DEFAULT '',
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS catalogue_variants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  item_id uuid NOT NULL REFERENCES catalogue_items(id) ON DELETE CASCADE,
  label text NOT NULL,
  baubles integer NOT NULL CHECK (baubles >= 0),
  sort_order integer NOT NULL DEFAULT 0,
  UNIQUE (item_id, label)
);

CREATE TABLE IF NOT EXISTS contributions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id uuid REFERENCES members(id) ON DELETE SET NULL,
  money_pot text NOT NULL CHECK (money_pot IN ('member_item_pledges', 'aero_fundraising_ladder', 'support_reserve', 'operating_margin')),
  amount_yen integer NOT NULL CHECK (amount_yen >= 0),
  note text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bauble_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id uuid NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  kind text NOT NULL CHECK (kind IN ('earned', 'pledge_reward', 'redeemed', 'adjustment')),
  baubles integer NOT NULL,
  reason text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS redemptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id uuid NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  item_id uuid REFERENCES catalogue_items(id) ON DELETE SET NULL,
  variant_id uuid REFERENCES catalogue_variants(id) ON DELETE SET NULL,
  baubles integer NOT NULL CHECK (baubles >= 0),
  status text NOT NULL DEFAULT 'requested' CHECK (status IN ('requested', 'funded', 'ordered', 'fulfilled', 'cancelled')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS fundraising (
  id integer PRIMARY KEY CHECK (id = 1),
  raised_yen integer NOT NULL DEFAULT 0 CHECK (raised_yen >= 0),
  updated_at timestamptz NOT NULL DEFAULT now()
);
INSERT INTO fundraising (id, raised_yen) VALUES (1, 0) ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS vitrine_interests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id uuid NOT NULL UNIQUE REFERENCES members(id) ON DELETE CASCADE,
  preferred_role text NOT NULL CHECK (preferred_role IN ('kova_host', 'aero_host', 'either')),
  availability text,
  skills_languages text,
  certification_status text NOT NULL DEFAULT 'interested'
    CHECK (certification_status IN ('interested', 'certification_pending', 'certified', 'dispatch_ready')),
  note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Administrator-only. Never expose through public API responses.
CREATE TABLE IF NOT EXISTS administrator_sourcing_hubs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  url text NOT NULL,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS administrator_b2b_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  item_id uuid REFERENCES catalogue_items(id) ON DELETE SET NULL,
  supplier_name text,
  purchase_url text,
  product_code text,
  cost_yen integer CHECK (cost_yen IS NULL OR cost_yen >= 0),
  stock_note text,
  trade_notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
