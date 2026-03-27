import type { Metadata } from "next";

import { CaseCard } from "@/components/case-card";
import { getAllCaseStudies } from "@/lib/cases";

export const metadata: Metadata = {
  title: "事例一覧",
  description: "実際の売却・見送り・保有事例を一覧で確認できます。",
};

export default async function CasesPage() {
  const cases = await getAllCaseStudies();

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-12 lg:px-10 lg:py-16">
      <section className="rounded-[36px] border border-black/8 bg-white px-6 py-8 lg:px-8 lg:py-10">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">
          Case Index
        </p>
        <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950">
              判断の流れで探す事例一覧
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
              すべての事例を、事実・解釈・判断・リスク・振り返りの順で読めます。
              値動きの派手さではなく、どう考えて決めたかを追うための一覧です。
            </p>
          </div>
          <div className="rounded-[28px] bg-slate-50 p-5">
            <p className="text-sm font-semibold text-slate-950">掲載件数</p>
            <p className="mt-2 text-4xl font-semibold tracking-tight text-slate-950">
              {cases.length}
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              新しい JSON を `data/cases` に追加すれば、この一覧にも自動で反映されます。
            </p>
          </div>
        </div>
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {cases.map((caseStudy) => (
          <CaseCard key={caseStudy.slug} caseStudy={caseStudy} />
        ))}
      </section>
    </div>
  );
}
