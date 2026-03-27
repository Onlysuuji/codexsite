import { CaseTerm } from "@/lib/cases";

interface TermCardsProps {
  terms: CaseTerm[];
}

export function TermCards({ terms }: TermCardsProps) {
  return (
    <section className="rounded-[32px] border border-black/8 bg-white p-6 lg:p-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
          重要語句
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
          この事例で出る言葉
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          数字や用語だけで置いていかれないように、事例の中でどう使う言葉かをカード化しています。
        </p>
      </div>

      <div className="mt-7 grid gap-4 lg:grid-cols-3">
        {terms.map((term) => (
          <article
            key={term.term}
            className="rounded-[26px] border border-black/6 bg-slate-50 px-5 py-5"
          >
            <h3 className="text-lg font-semibold text-slate-950">{term.term}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{term.definition}</p>
            <div className="mt-4 rounded-2xl bg-white px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                この事例では
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-700">{term.caseValue}</p>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-500">{term.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
