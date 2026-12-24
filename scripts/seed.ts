import { Pool } from "pg";
import { CATALOGUE_SEED } from "../src/lib/catalogue";

/**
 * Seeds public catalogue fields only.
 * Administrator sourcing records are imported separately in a private
 * environment and are intentionally absent from this repository.
 */
async function main() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  try {
    for (const item of CATALOGUE_SEED) {
      const { rows } = await pool.query<{ id: string }>(
        `INSERT INTO catalogue_items (slug, name, category, subcategory, baubles, detail, image_alt)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         ON CONFLICT (slug) DO UPDATE SET
           name = EXCLUDED.name, category = EXCLUDED.category,
           subcategory = EXCLUDED.subcategory, baubles = EXCLUDED.baubles,
           detail = EXCLUDED.detail, image_alt = EXCLUDED.image_alt,
           active = true, updated_at = now()
         RETURNING id`,
        [item.slug, item.name, item.category, item.subcategory ?? null, item.baubles, item.detail, item.imageAlt],
      );
      const itemId = rows[0].id;
      await pool.query("DELETE FROM catalogue_variants WHERE item_id = $1", [itemId]);
      for (const [index, variant] of (item.variants ?? []).entries()) {
        await pool.query(
          "INSERT INTO catalogue_variants (item_id, label, baubles, sort_order) VALUES ($1, $2, $3, $4)",
          [itemId, variant.label, variant.baubles, index],
        );
      }
    }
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
