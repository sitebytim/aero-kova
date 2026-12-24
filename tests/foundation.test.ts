import assert from "node:assert/strict";
import test from "node:test";
import { CATALOGUE_SEED, publicCatalogue, toPublicCatalogueItem } from "../src/lib/catalogue";
import { fundraisingState } from "../src/lib/fundraising";
import { canAccessAdmin, canAccessMemberArea, publicMemberView } from "../src/lib/authz";

test("public catalogue strips administrator and yen fields", () => {
  const dirty = {
    ...CATALOGUE_SEED[0],
    costYen: 123456,
    purchaseUrl: "https://supplier.example/item",
    supplierName: "Secret Supplier",
    productCode: "SECRET-1",
    stockNote: "internal",
  };
  const clean = toPublicCatalogueItem(dirty);
  const serialized = JSON.stringify(clean);
  assert.equal(serialized.includes("123456"), false);
  assert.equal(serialized.includes("supplier.example"), false);
  assert.equal(serialized.includes("Secret Supplier"), false);
  assert.equal(serialized.includes("SECRET-1"), false);
  assert.deepEqual(Object.keys(clean).sort(), ["baubles", "category", "detail", "imageAlt", "images", "name", "slug", "sortOrder", "specs", "status", "subcategory", "variants"]);
});

test("seed catalogue is baubles-only in public form", () => {
  for (const item of publicCatalogue()) {
    assert.equal(item.baubles === null || typeof item.baubles === "number", true);
    assert.equal("costYen" in item, false);
    assert.equal("purchaseUrl" in item, false);
  }
});

test("fundraising stages start locked at zero", () => {
  const state = fundraisingState(0);
  assert.equal(state.currentStage, 0);
  assert.equal(state.nextStage?.targetYen, 50_000);
  assert.equal(state.paidBookingsAllowed, false);
  assert.equal(fundraisingState(50_000).currentStage, 1);
  assert.equal(fundraisingState(5_000_000).nextStage, null);
});

test("auth boundaries separate signed-out, member, and administrator", () => {
  assert.equal(canAccessMemberArea(null), false);
  assert.equal(canAccessAdmin(null), false);
  const member = { id: "1", name: "Member", role: "member" as const };
  const founder = { id: "2", name: "Founder", role: "founder" as const };
  assert.equal(canAccessMemberArea(member), true);
  assert.equal(canAccessAdmin(member), false);
  assert.equal(canAccessAdmin(founder), true);
  assert.deepEqual(publicMemberView(founder), { id: "2", name: "Founder", isFounder: true });
});
