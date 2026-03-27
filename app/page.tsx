import Link from "next/link";

import { CaseCard } from "@/components/case-card";
import {
  getAllCaseStudies,
  getFeaturedCaseStudies,
  getLatestCaseStudies,
} from "@/lib/cases";

const readingSteps = [
  {
    title: "1. 事実を見る",
    body: "ニュースの印象ではなく、何が起きていたかを先に押さえます。",
  },
  {
    title: "2. 解釈を分ける",
    body: "事実から何を読み取ったかを分けると、判断の癖が見えやすくなります。",
  },
  {
    title: "3. 判断を比べる",
    body: "売買の正解探しではなく、なぜその行動になったかを追います。",
  },
];

export default async function Home() {
  const [allCases, latestCases, featuredCases] = await Promise.all([
    getAllCaseStudies(),
    getLatestCaseStudies(2),
    getFeaturedCaseStudies(3),
  ]);

  const uniqueDecisionTypes = new Set(
    allCases.map((caseStudy) => caseStudy.decisionType),
  );

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-12 lg:px-10 lg:py-16">
      <section className="rounded-[40px] border border-black/8 bg-white px-6 py-8 shadow-[0_30px_90px_-60px_rgba(15,23,42,0.45)] lg:px-8 lg:py-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">
              Investment Case Study
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-slate-950 lg:text-6xl">
              実際の事例から、
              <br />
              投資判断のしかたを読むサイト
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600 lg:text-lg">
              売却、見送り、監視、保有継続。
              このサイトは結果だけではなく、その時に何を事実として見て、どう解釈し、なぜそう動いたかを学ぶためのケーススタディ集です。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/cases"
                className="rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                事例一覧を見る
              </Link>
              <Link
                href={latestCases[0] ? `/cases/${latestCases[0].slug}` : "/cases"}
                className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
              >
                最新事例を読む
              </Link>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-[30px] bg-slate-50 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                掲載事例
              </p>
              <p className="mt-2 text-4xl font-semibold tracking-tight text-slate-950">
                {allCases.length}
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                1ページごとに、状況から振り返りまでを分けて読めます。
              </p>
            </div>
            <div className="rounded-[30px] bg-slate-50 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                判断タイプ
              </p>
              <p className="mt-2 text-4xl font-semibold tracking-tight text-slate-950">
                {uniqueDecisionTypes.size}
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                売る、待つ、持つ。その差を、理由つきで比較できます。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10 grid gap-4 lg:grid-cols-3">
        {readingSteps.map((step) => (
          <article
            key={step.title}
            className="rounded-[28px] border border-black/8 bg-white px-5 py-5"
          >
            <h2 className="text-lg font-semibold text-slate-950">{step.title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{step.body}</p>
          </article>
        ))}
      </section>

      <section className="mt-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              Latest Cases
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
              最新事例
            </h2>
          </div>
          <Link
            href="/cases"
            className="text-sm font-semibold text-emerald-700 transition hover:text-emerald-800"
          >
            すべて見る
          </Link>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {latestCases.map((caseStudy) => (
            <CaseCard key={caseStudy.slug} caseStudy={caseStudy} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              Featured
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
              代表事例
            </h2>
          </div>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {featuredCases.map((caseStudy) => (
            <CaseCard key={caseStudy.slug} caseStudy={caseStudy} />
          ))}
        </div>
      </section>
    </div>
  );
}
