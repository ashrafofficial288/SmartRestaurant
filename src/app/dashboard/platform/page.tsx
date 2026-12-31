import { redirect } from "next/navigation";
import { authorizePlatformRole } from "@/lib/auth/authorization";
import { DashboardCard } from "@/components/dashboard/dashboard-card";

export const dynamic = "force-dynamic";

export default async function PlatformDashboardPage() {
  const access = await authorizePlatformRole(["SUPER_ADMIN"]);

  if (!access.authorized) redirect("/");

  return (
    <>
      <div className="mb-7 rounded-2xl bg-slate-900 p-6 text-white md:p-8">
        <p className="text-sm font-semibold text-orange-300">SUPER ADMIN</p>
        <h1 className="mt-2 text-2xl font-black">
          Platform Control Center
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
          Manage restaurants, platform users, subscription plans and
          platform operations from one central workspace.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardCard
          title="Restaurants"
          description="Review restaurant registrations and workspace status."
          icon="▣"
        />
        <DashboardCard
          title="Platform Users"
          description="Manage platform accounts and administrator access."
          icon="♙"
        />
        <DashboardCard
          title="Subscriptions"
          description="Monitor restaurant subscription records."
          icon="◇"
        />
        <DashboardCard
          title="Plans"
          description="Manage subscription plans and packages."
          icon="▤"
        />
      </div>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-bold">Platform administration</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Your administrator dashboard is protected by server-side
          authorization. Live platform statistics and management actions
          will be connected in the next milestone.
        </p>
      </section>
    </>
  );
}
