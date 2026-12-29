import { prisma as db } from "../src/lib/prisma";


const plans = [
  { code: "starter", name: "Starter", priceMonthly: 499, maxTables: 10, maxMenuItems: 30, maxStaff: 2 },
  { code: "standard", name: "Standard", priceMonthly: 999, maxTables: 30, maxMenuItems: 100, maxStaff: 5, qrOrdering: true },
  { code: "premium", name: "Premium", priceMonthly: 1999, maxTables: null, maxMenuItems: null, maxStaff: null, qrOrdering: true, advancedAnalytics: true, customDomain: true },
];
const templates = [
  { code: "modern", name: "Modern Restaurant", config: { accent: "#0f766e" } },
  { code: "fast-food", name: "Fast Food", config: { accent: "#dc2626" } },
  { code: "cafe-bakery", name: "Cafe and Bakery", config: { accent: "#92400e" } },
];

async function main() {
  // Empty update: re-seeding never overwrites edits made by the Super Admin.
  for (const p of plans) await db.plan.upsert({ where: { code: p.code }, update: {}, create: p });
  for (const t of templates) await db.template.upsert({ where: { code: t.code }, update: {}, create: t });
}

main().finally(() => db.$disconnect());
