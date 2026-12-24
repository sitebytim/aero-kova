import { NextResponse } from "next/server";
import { publicCatalogue, type CatalogueItem } from "@/lib/catalogue";
import { getPool, query } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  if (getPool()) {
    try {
      const rows = await query<{
        slug: string; name: string; category: CatalogueItem["category"];
        subcategory: string | null; baubles: number; detail: string; image_alt: string;
        variants: { label: string; baubles: number }[] | null;
      }>(
        `SELECT i.slug, i.name, i.category, i.subcategory, i.baubles, i.detail, i.image_alt,
                COALESCE(json_agg(json_build_object('label', v.label, 'baubles', v.baubles)
                                  ORDER BY v.sort_order) FILTER (WHERE v.id IS NOT NULL), '[]') AS variants
           FROM catalogue_items i
           LEFT JOIN catalogue_variants v ON v.item_id = i.id
          WHERE i.active
          GROUP BY i.id
          ORDER BY i.category, i.name`,
      );
      if (rows.length > 0) {
        return NextResponse.json({
          items: publicCatalogue(rows.map((row) => ({
            slug: row.slug,
            name: row.name,
            category: row.category,
            subcategory: row.subcategory ?? undefined,
            baubles: row.baubles,
            detail: row.detail,
            imageAlt: row.image_alt,
            variants: row.variants?.length ? row.variants : undefined,
          }))),
        });
      }
    } catch {
      // Fall through to the public seed so the shop shell still renders locally.
    }
  }
  return NextResponse.json({ items: publicCatalogue() });
}
