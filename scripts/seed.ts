import { Pool } from "pg";
import { CATALOGUE_SEED } from "../src/lib/catalogue";

/**
 * Seeds public catalogue fields only.
 * Administrator sourcing records are imported separately in a private
 * environment and are intentionally absent from this repository.
 * Items removed from the public seed are deactivated, so earlier
 * representative rows (for example catalog-v2 pieces) do not linger.
 */
async function main() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  try {
    for (const item of CATALOGUE_SEED) {
      const { rows } = await pool.query<{ id: string }>(
        `INSERT INTO catalogue_items
           (slug, name, category, subcategory, baubles, detail, image_url, image_alt,
            image_urls, specs, status, sort_order)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10::jsonb, $11, $12)
         ON CONFLICT (slug) DO UPDATE SET
           name = EXCLUDED.name, category = EXCLUDED.category,
           subcategory = EXCLUDED.subcategory, baubles = EXCLUDED.baubles,
           detail = EXCLUDED.detail, image_url = EXCLUDED.image_url,
           image_alt = EXCLUDED.image_alt, image_urls = EXCLUDED.image_urls,
           specs = EXCLUDED.specs, status = EXCLUDED.status,
           sort_order = EXCLUDED.sort_order, active = true, updated_at = now()
         RETURNING id`,
        [
          item.slug,
          item.name,
          item.category,
          item.subcategory ?? null,
          item.baubles,
          item.detail,
          item.images[0]?.src ?? null,
          item.imageAlt,
          JSON.stringify(item.images),
          JSON.stringify(item.specs),
          item.status,
          item.sortOrder,
        ],
      );
      const itemId = rows[0].id;
      await pool.query("DELETE FROM catalogue_variants WHERE item_id = $1", [itemId]);
      for (const [index, variant] of item.variants.entries()) {
        await pool.query(
          "INSERT INTO catalogue_variants (item_id, label, baubles, sort_order) VALUES ($1, $2, $3, $4)",
          [itemId, variant.label, variant.baubles, index],
        );
      }
    }
    await pool.query(
      "UPDATE catalogue_items SET active = false, updated_at = now() WHERE slug <> ALL($1::text[])",
      [CATALOGUE_SEED.map((item) => item.slug)],
    );
    await pool.query("INSERT INTO fundraising (id, raised_yen) VALUES (1, 0) ON CONFLICT (id) DO NOTHING");
    console.log(`Seeded ${CATALOGUE_SEED.length} public catalogue items.`);
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
