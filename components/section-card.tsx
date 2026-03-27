interface SectionCardProps {
  title: string;
  items: string[];
  tone?: "slate" | "emerald" | "amber" | "rose" | "sky";
}

const toneClassName: Record<NonNullable<SectionCardProps["tone"]>, string> = {
  slate: "bg-slate-50 text-slate-800",
  emerald: "bg-emerald-50 text-emerald-900",
  amber: "bg-amber-50 text-amber-900",
  rose: "bg-rose-50 text-rose-900",
  sky: "bg-sky-50 text-sky-900",
};

export function SectionCard({
  title,
  items,
  tone = "slate",
}: SectionCardProps) {
  return (
    <section className="rounded-[28px] border border-black/8 bg-white p-6">
      <div
        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold tracking-[0.18em] uppercase ${toneClassName[tone]}`}
      >
        {title}
      </div>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-2xl border border-black/5 bg-slate-50/70 px-4 py-4 text-sm leading-7 text-slate-700"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
