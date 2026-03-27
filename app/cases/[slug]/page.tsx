import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CaseCard } from "@/components/case-card";
import { CaseTimeline } from "@/components/case-timeline";
import { CurrentChartCard } from "@/components/current-chart-card";
import { DecisionLab } from "@/components/decision-lab";
import { SectionCard } from "@/components/section-card";
import { TermCards } from "@/components/term-cards";
import {
  formatCaseDate,
  getAllCaseStudies,
  getCaseStudyBySlug,
} from "@/lib/cases";

type CasePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const cases = await getAllCaseStudies();

  return cases.map((caseStudy) => ({
    slug: caseStudy.slug,
  }));
}

export async function generateMetadata({
  params,
}: CasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = await getCaseStudyBySlug(slug);

  if (!caseStudy) {
    return {
      title: "事例が見つかりません",
    };
  }

  return {
    title: caseStudy.title,
    description: caseStudy.summary,
  };
}

export default async function CaseDetailPage({ params }: CasePageProps) {
  const { slug } = await params;
  const caseStudy = await getCaseStudyBySlug(slug);

  if (!caseStudy) {
    notFound();
  }

  const relatedCases = (await getAllCaseStudies())
    .filter((item) => item.slug !== caseStudy.slug)
    .slice(0, 3);

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-12 lg:px-10 lg:py-16">
      <Link
        href="/cases"
        className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800"
      >
        ← 事例一覧へ戻る
      </Link>

      <section className="mt-5 rounded-[36px] border border-black/8 bg-white px-6 py-8 lg:px-8 lg:py-10">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">
            {caseStudy.decisionType}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">
            {caseStudy.company}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-500">
            {formatCaseDate(caseStudy.publishedAt)}
          </span>
        </div>

        <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950">
              {caseStudy.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
              {caseStudy.summary}
            </p>
          </div>

          <div className="rounded-[28px] bg-slate-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
              実際の判断
            </p>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
              {caseStudy.decisionType}
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              {caseStudy.oneLineLesson}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {caseStudy.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-500"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mt-10">
        <CurrentChartCard slug={caseStudy.slug} company={caseStudy.company} />
      </div>

      <div className="mt-10">
        <CaseTimeline entries={caseStudy.timeline} />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <SectionCard title="状況" items={caseStudy.situation} tone="sky" />
        <SectionCard title="事実" items={caseStudy.facts} tone="slate" />
        <SectionCard
          title="解釈"
          items={caseStudy.interpretation}
          tone="amber"
        />
        <SectionCard title="実際の判断" items={caseStudy.decision} tone="emerald" />
        <SectionCard title="リスク" items={caseStudy.risks} tone="rose" />
        <SectionCard title="振り返り" items={caseStudy.reflection} tone="slate" />
      </div>

      <div className="mt-10">
        <TermCards terms={caseStudy.terms} />
      </div>

      <div className="mt-10">
        <DecisionLab selfCheck={caseStudy.selfCheck} />
      </div>

      <section className="mt-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              More Cases
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
              次に読む事例
            </h2>
          </div>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {relatedCases.map((item) => (
            <CaseCard key={item.slug} caseStudy={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
