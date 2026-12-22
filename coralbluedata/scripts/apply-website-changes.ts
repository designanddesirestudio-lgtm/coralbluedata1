/**
 * One-off, reversible content changes requested in the "Website Changes - CBD"
 * doc. Touches only specific rows; leaves all other content untouched.
 *   1. Unpublish 4 services -> removes them from the Services dropdown, footer,
 *      solutions overview and their /solutions/<slug> detail pages.
 *   2. Footer "Services" column mirrors the kept services
 *      (Data Cleansing, Data Verification, Data Enrichment, Data Appending);
 *      drops the stray "Data Licensing & API" and the whole footer_solutions menu.
 * Footer "Solutions" COLUMN itself is removed in code (SiteFooter.tsx).
 */
import { existsSync } from "node:fs";
if (existsSync(".env.local")) process.loadEnvFile(".env.local");

const { db } = await import("@/db");
const schema = await import("@/db/schema");
const { and, eq, inArray } = await import("drizzle-orm");

const UNPUBLISH = [
  "b2b-contact-company-data",
  "technology-install-base-data",
  "healthcare-data",
  "data-licensing-api",
];

// 1. Unpublish the four services (reversible: set back to 'published').
const upd = await db
  .update(schema.services)
  .set({ status: "draft" })
  .where(inArray(schema.services.slug, UNPUBLISH))
  .returning({ slug: schema.services.slug, status: schema.services.status });
console.log("Unpublished services:", upd);

// 2a. Remove the footer_solutions menu entirely (column gone from the UI).
await db.delete(schema.navItems).where(eq(schema.navItems.menu, "footer_solutions"));
console.log("Deleted footer_solutions nav items.");

// 2b. Footer Services should list exactly the kept services, in order.
const KEPT = [
  { label: "Data Cleansing", href: "/solutions/data-cleansing" },
  { label: "Data Verification", href: "/solutions/data-verification" },
  { label: "Data Enrichment", href: "/solutions/data-enrichment" },
  { label: "Data Appending", href: "/solutions/data-appending" },
];
await db.delete(schema.navItems).where(eq(schema.navItems.menu, "footer_services"));
for (const [i, n] of KEPT.entries()) {
  await db.insert(schema.navItems).values({
    id: crypto.randomUUID(),
    menu: "footer_services",
    label: n.label,
    href: n.href,
    order: i,
    isVisible: true,
  });
}
console.log("Rebuilt footer_services:", KEPT.map((k) => k.label).join(", "));

process.exit(0);
