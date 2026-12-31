import { z } from "zod";
import { hashPassword } from "../src/lib/auth/password";
import { prisma } from "../src/lib/prisma";

async function main() {
  const email = z.email().parse(process.env.ADMIN_EMAIL?.trim().toLowerCase());
  const passwordHash = await hashPassword(z.string().min(12).parse(process.env.ADMIN_PASSWORD));
  await prisma.user.create({ data: { email, passwordHash, name: "Super Admin", platformRole: "SUPER_ADMIN" } });
  console.log(`Super Admin created: ${email}`);
}

main()
  .catch((e) => { console.error(e.code === "P2002" ? "That email already has an account." : e.message); process.exitCode = 1; })
  .finally(() => prisma.$disconnect());
