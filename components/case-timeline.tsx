import { CaseTimelineEntry } from "@/lib/cases";

interface CaseTimelineProps {
  entries: CaseTimelineEntry[];
}

export function CaseTimeline({ entries }: CaseTimelineProps) {
  return (
    <section className="rounded-[32px] border border-black/8 bg-white p-6 lg:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
            時系列
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
            実例の流れ
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-7 text-slate-500">
          何を見て、どこで考え直し、どう判断したのかを短く追える構成です。
        </p>
      </div>

      <div className="mt-8 space-y-5">
        {entries.map((entry, index) => (
          <div key={`${entry.date}-${entry.label}`} className="flex gap-4">
            <div className="flex w-16 flex-col items-center pt-1">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-sm font-semibold text-white">
                {index + 1}
              </span>
              {index < entries.length - 1 ? (
                <span className="mt-2 h-full w-px bg-slate-200" />
              ) : null}
            </div>
            <div className="flex-1 rounded-[24px] border border-black/6 bg-slate-50 px-5 py-5">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-lg font-semibold text-slate-950">{entry.label}</h3>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-500">
                  {entry.date}
                </span>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-700">{entry.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
