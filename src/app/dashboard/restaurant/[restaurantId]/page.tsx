import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { authorizeRestaurantRole } from "@/lib/auth/authorization";
import { DashboardCard } from "@/components/dashboard/dashboard-card";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ restaurantId: string }>;
};

export default async function RestaurantDashboardPage({
  params,
}: PageProps) {
  const { restaurantId } = await params;

  const access = await authorizeRestaurantRole(restaurantId, [
    "OWNER",
    "MANAGER",
    "KITCHEN",
    "STAFF",
  ]);

  if (!access.authorized) redirect("/");

  const restaurant = await prisma.restaurant.findUnique({
    where: { id: restaurantId },
    select: {
      id: true,
      name: true,
      status: true,
    },
  });

  if (!restaurant) redirect("/dashboard");

  const membership = await prisma.restaurantMember.findUnique({
    where: {
      restaurantId_userId: {
        restaurantId,
        userId: access.user.id,
      },
    },
    select: { role: true },
  });

  const role =
    access.user.platformRole === "SUPER_ADMIN"
      ? "SUPER_ADMIN"
      : membership?.role ?? "STAFF";

  const cards =
    role === "KITCHEN"
      ? [
          {
            title: "Kitchen Orders",
            description: "View and manage incoming kitchen orders.",
            icon: "▤",
          },
          {
            title: "Preparation Queue",
            description: "Organize food preparation and order progress.",
            icon: "◷",
          },
          {
            title: "Completed Orders",
            description: "Review completed kitchen orders.",
            icon: "✓",
          },
        ]
      : role === "STAFF"
      ? [
          {
            title: "Order Management",
            description: "Manage customer orders and order updates.",
            icon: "▤",
          },
          {
            title: "Restaurant Operations",
            description: "Access assigned restaurant operations.",
            icon: "▣",
          },
          {
            title: "Customer Service",
            description: "Support restaurant customer interactions.",
            icon: "♙",
          },
        ]
      : [
          {
            title: "Menu Management",
            description: "Manage menu items, categories and availability.",
            icon: "▤",
          },
          {
            title: "Order Management",
            description: "Monitor and manage restaurant orders.",
            icon: "▣",
          },
          {
            title: "Staff Management",
            description: "Organize restaurant staff and team access.",
            icon: "♙",
          },
          {
            title: "Customers",
            description: "Manage customer information and relationships.",
            icon: "♧",
          },
          {
            title: "Restaurant Settings",
            description: "Configure your restaurant workspace.",
            icon: "⚙",
          },
          {
            title: "Reports",
            description: "Access restaurant reporting and analytics.",
            icon: "▥",
          },
        ];

  return (
    <>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-900 p-6 text-white md:p-8">
        <div>
          <p className="text-sm font-semibold text-orange-300">
            {role.replace("_", " ")} WORKSPACE
          </p>
          <h1 className="mt-2 text-2xl font-black">{restaurant.name}</h1>
          <p className="mt-2 text-sm text-slate-300">
            Your restaurant operations at a glance.
          </p>
        </div>
        <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-bold">
          {restaurant.status}
        </span>
      </div>

      {restaurant.status !== "ACTIVE" && (
        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          Your restaurant is currently {restaurant.status.toLowerCase()}.
          Some platform features may not be available until activation.
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <DashboardCard
            key={card.title}
            title={card.title}
            description={card.description}
            icon={card.icon}
          />
        ))}
      </div>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-bold">Workspace status</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Your dashboard is protected by server-side restaurant role
          authorization. Live orders, sales and menu data will be connected
          in the next implementation milestone.
        </p>
      </section>
    </>
  );
}
