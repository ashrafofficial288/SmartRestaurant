import assert from "node:assert/strict";
import { after, test } from "node:test";
import { prisma as db } from "../src/lib/prisma";

const run = Date.now().toString(36);
const make = (n: string) => db.restaurant.create({ data: { name: n, slug: `test-${n}-${run}` } });

after(async () => {
  const where = { restaurant: { slug: { endsWith: run } } };
  await db.menuItem.deleteMany({ where });
  await db.restaurant.deleteMany({ where: { slug: { endsWith: run } } });
  await db.$disconnect();
});

test("database rejects a menu item that uses another restaurant's category", async () => {
  const [a, b] = [await make("a"), await make("b")];
  const category = await db.category.create({ data: { restaurantId: a.id, name: "Rice" } });
  const item = { categoryId: category.id, name: "Biryani", price: 250 };
  await db.menuItem.create({ data: { ...item, restaurantId: a.id } });
  await assert.rejects(db.menuItem.create({ data: { ...item, restaurantId: b.id } }), { code: "P2003" });
});
