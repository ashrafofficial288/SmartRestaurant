import type { ReactNode } from "react";
import Link from "next/link";
import { LogoutButton } from "./logout-button";

type DashboardShellProps = {
  children: ReactNode;
  name?: string;
  email?: string;
  role: string;
  isSuperAdmin?: boolean;
};

export function DashboardShell({
  children,
  name,
  email,
  role,
  isSuperAdmin = false,
}: DashboardShellProps) {
  const restaurantUrl = "/dashboard";

  const navigation = isSuperAdmin || role === "SUPER_ADMIN"
    ? [
        { label: "Overview", href: "/dashboard/platform", icon: "⌂" },
        { label: "Restaurants", href: "/dashboard/platform", icon: "▣" },
        { label: "Users", href: "/dashboard/platform", icon: "♙" },
        { label: "Subscriptions", href: "/dashboard/platform", icon: "◇" },
      ]
    : role === "KITCHEN"
    ? [
        { label: "Kitchen Overview", href: restaurantUrl, icon: "⌂" },
        { label: "Orders", href: restaurantUrl, icon: "▤" },
        { label: "Preparation", href: restaurantUrl, icon: "◷" },
      ]
    : role === "STAFF"
    ? [
        { label: "Overview", href: restaurantUrl, icon: "⌂" },
        { label: "Orders", href: restaurantUrl, icon: "▤" },
        { label: "Operations", href: restaurantUrl, icon: "▣" },
      ]
    : [
        { label: "Overview", href: restaurantUrl, icon: "⌂" },
        { label: "Menu Management", href: restaurantUrl, icon: "▤" },
        { label: "Orders", href: restaurantUrl, icon: "▣" },
        { label: "Staff", href: restaurantUrl, icon: "♙" },
        { label: "Customers", href: restaurantUrl, icon: "♧" },
        { label: "Settings", href: restaurantUrl, icon: "⚙" },
      ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-slate-200 bg-white md:flex">
        <div className="border-b border-slate-100 px-6 py-6">
          <Link href="/dashboard" className="text-xl font-black tracking-tight">
            <span className="text-orange-500">Smart</span> Restaurant
          </Link>
          <p className="mt-1 text-xs text-slate-500">
            Restaurant management platform
          </p>
        </div>

        <div className="border-b border-slate-100 px-5 py-5">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
            Workspace
          </p>
          <p className="mt-2 truncate text-sm font-bold">
            {name || role.replace("_", " ")}
          </p>
          {email && (
            <p className="mt-1 truncate text-xs text-slate-500">{email}</p>
          )}
          <span className="mt-3 inline-block rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-700">
            {role.replace("_", " ")}
          </span>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-5">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-orange-50 hover:text-orange-600"
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-slate-100 p-4">
          <LogoutButton />
        </div>
      </aside>

      <div className="md:pl-64">
        <header className="sticky top-0 z-10 flex min-h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur md:px-8">
          <Link href="/dashboard" className="text-lg font-black md:hidden">
            <span className="text-orange-500">Smart</span> Restaurant
          </Link>

          <p className="hidden text-sm text-slate-500 md:block">
            Smart Restaurant / Workspace
          </p>

          <div className="flex items-center gap-3">
            <span className="max-w-36 truncate text-sm font-semibold text-slate-600">
              {name || "Account"}
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
              {(name || "SR").trim().charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl p-5 md:p-8">
          {children}

          <footer className="mt-12 border-t border-slate-200 py-6 text-center text-xs text-slate-400">
            Smart Restaurant Platform
          </footer>
        </main>
      </div>

      <div className="fixed bottom-3 right-3 z-30 md:hidden">
        <LogoutButton />
      </div>
    </div>
  );
}
