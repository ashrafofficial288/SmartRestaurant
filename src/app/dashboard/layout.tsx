import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getCurrentUser();

  if (!user) redirect("/login");

  return (
    <DashboardShell
      name={user.name}
      email={user.email}
      role={
        user.platformRole === "SUPER_ADMIN"
          ? "SUPER_ADMIN"
          : user.memberships[0]?.role ?? "USER"
      }
      isSuperAdmin={user.platformRole === "SUPER_ADMIN"}
    >
      {children}
    </DashboardShell>
  );
}
