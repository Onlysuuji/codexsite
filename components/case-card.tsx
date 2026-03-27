import Link from "next/link";

import { CaseStudy, formatCaseDate } from "@/lib/cases";

interface CaseCardProps {
  caseStudy: CaseStudy;
}

export function CaseCard({ caseStudy }: CaseCardProps) {
  return (
    <Link
      href={`/cases/${caseStudy.slug}`}
      className="group flex h-full flex-col rounded-[28px] border border-black/10 bg-white p-6 shadow-[0_18px_60px_-40px_rgba(15,23,42,0.35)] transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-[0_24px_80px_-42px_rgba(5,150,105,0.35)]"
    >
      <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">
          {caseStudy.decisionType}
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">
          {caseStudy.company}
        </span>
        <span className="text-slate-400">{formatCaseDate(caseStudy.publishedAt)}</span>
      </div>

      <div className="mt-4 space-y-3">
        <h3 className="text-xl font-semibold leading-8 tracking-tight text-slate-950">
          {caseStudy.title}
        </h3>
        <p className="text-sm leading-7 text-slate-600">{caseStudy.summary}</p>
      </div>

      <div className="mt-6 rounded-3xl bg-slate-50 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
          この事例の軸
        </p>
        <p className="mt-2 text-sm leading-7 text-slate-700">
          {caseStudy.oneLineLesson}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {caseStudy.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-500"
          >
            #{tag}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-6 text-sm font-semibold text-emerald-700">
        事例を読む
      </div>
    </Link>
  );
}
