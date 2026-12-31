type DashboardCardProps = {
  title: string;
  description: string;
  icon: string;
};

export function DashboardCard({
  title,
  description,
  icon,
}: DashboardCardProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-xl text-orange-600">
        {icon}
      </div>
      <h3 className="font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
      <p className="mt-4 text-xs font-semibold text-orange-600">
        Feature module · Integration next
      </p>
    </section>
  );
}
