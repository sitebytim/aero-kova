import { NextResponse } from "next/server";
import {
  publicCatalogue,
  type CatalogueImage,
  type CatalogueItem,
  type CatalogueStatus,
} from "@/lib/catalogue";
import { getPool, query } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  if (getPool()) {
    try {
      const rows = await query<{
        slug: string;
        name: string;
        category: CatalogueItem["category"];
        subcategory: string | null;
        baubles: number | null;
        detail: string;
        image_alt: string;
        image_urls: CatalogueImage[] | null;
        specs: string[] | null;
        status: CatalogueStatus;
        sort_order: number;
        variants: { label: string; baubles: number }[] | null;
      }>(
        `SELECT i.slug, i.name, i.category, i.subcategory, i.baubles, i.detail,
                i.image_alt, i.image_urls, i.specs, i.status, i.sort_order,
                COALESCE(json_agg(json_build_object('label', v.label, 'baubles', v.baubles)
                                  ORDER BY v.sort_order) FILTER (WHERE v.id IS NOT NULL), '[]') AS variants
           FROM catalogue_items i
           LEFT JOIN catalogue_variants v ON v.item_id = i.id
          WHERE i.active
          GROUP BY i.id
          ORDER BY i.sort_order, i.category, i.name`,
      );
      if (rows.length > 0) {
        return NextResponse.json({
          items: publicCatalogue(
            rows.map((row) => ({
              slug: row.slug,
              name: row.name,
              category: row.category,
              subcategory: row.subcategory ?? undefined,
              baubles: row.baubles,
              detail: row.detail,
              specs: row.specs ?? [],
              variants: row.variants ?? [],
              status: row.status,
              images: row.image_urls ?? [],
              imageAlt: row.image_alt,
              sortOrder: row.sort_order,
            })),
          ),
        });
      }
    } catch {
      // Fall through to the public seed so the shop shell still renders locally.
    }
  }
  return NextResponse.json({ items: publicCatalogue() });
}
