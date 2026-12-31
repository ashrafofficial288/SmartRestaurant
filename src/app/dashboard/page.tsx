import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) redirect("/login");

  if (user.platformRole === "SUPER_ADMIN") {
    redirect("/dashboard/platform");
  }

  const memberships = await prisma.restaurantMember.findMany({
    where: { userId: user.id },
    select: {
      restaurantId: true,
    },
    orderBy: { id: "asc" },
  });

  if (memberships.length > 0) {
    redirect(`/dashboard/restaurant/${memberships[0].restaurantId}`);
  }

  return (
    <section className="rounded-2xl border border-orange-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-bold text-orange-600">
        WELCOME TO SMART RESTAURANT
      </p>
      <h1 className="mt-3 text-2xl font-black">No restaurant workspace yet</h1>
      <p className="mt-3 text-sm leading-6 text-slate-500">
        Your account does not currently have a restaurant membership.
        Register a restaurant or contact your platform administrator.
      </p>
    </section>
  );
}
