import { Check, QrCode } from "lucide-react";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

async function getPlans() {
  try {
    return await prisma.plan.findMany({ where: { active: true }, orderBy: { priceMonthly: "asc" } });
  } catch (error) {
    console.error("Could not load plans", error);
    return [];
  }
}

const limit = (n: number | null, noun: string) => (n === null ? `Unlimited ${noun}` : `${n} ${noun}`);

export default async function Home() {
  const plans = await getPlans();
  return (
    <main>
      <section className="bg-[#0b1a33] px-6 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="py-5 text-lg font-semibold">Smart Restaurant</p>
          <div className="grid items-end gap-12 pt-10 md:grid-cols-[3fr_2fr]">
            <div className="pb-16">
              <h1 className="text-4xl font-bold leading-tight sm:text-6xl">From the table to the kitchen, one scan.</h1>
              <p className="mt-5 max-w-md text-lg text-slate-300">
                We are building a website, QR menu and order screen for restaurants in Bangladesh. Registration is now open.
              </p>
              <a href="#plans" className="mt-8 inline-block rounded-md bg-emerald-500 px-6 py-3 font-semibold text-[#0b1a33]">
                See planned pricing
              </a>
              <a href="/register" className="ml-4 underline">Register</a>
              <a href="/login" className="ml-4 underline">Log in</a>
            </div>
            <div aria-hidden className="mx-auto w-56 rounded-t-[2rem] bg-white px-6 pb-8 pt-6 text-center text-[#0b1a33]">
              <p className="text-5xl font-bold">৪</p>
              <p className="mb-4">Table 4</p>
              <QrCode className="mx-auto size-32" strokeWidth={1.25} />
              <p className="mt-4 font-semibold">Scan to order</p>
            </div>
          </div>
        </div>
      </section>
      <section id="plans" className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="text-3xl font-bold">Monthly plans</h2>
        {plans.length === 0 ? (
          <p className="mt-6">Prices could not be loaded. Please refresh in a moment.</p>
        ) : (
          <div className="mt-8 grid gap-px bg-slate-200 md:grid-cols-3">
            {plans.map((p) => (
              <div key={p.id} className="bg-white py-6 md:px-6">
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="mt-2 text-4xl font-bold">৳{Number(p.priceMonthly).toLocaleString("en-BD")}</p>
                <ul className="mt-5 space-y-2">
                  {[
                    "Restaurant website",
                    p.qrOrdering ? "QR ordering" : "View-only QR menu",
                    limit(p.maxTables, "tables"),
                    limit(p.maxMenuItems, "food items"),
                    limit(p.maxStaff, "staff accounts"),
                    ...(p.advancedAnalytics ? ["Advanced analytics"] : []),
                    ...(p.customDomain ? ["Custom domain"] : []),
                  ].map((f) => (
                    <li key={f} className="flex gap-2">
                      <Check className="mt-1 size-4 shrink-0 text-emerald-600" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
