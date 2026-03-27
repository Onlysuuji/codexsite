import { NextResponse } from "next/server";

import { getCaseStudyBySlug } from "@/lib/cases";
import { fetchMarketChart } from "@/lib/market-chart";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const caseStudy = await getCaseStudyBySlug(slug);

  if (!caseStudy) {
    return NextResponse.json(
      { error: "指定された事例が見つかりません。" },
      { status: 404 },
    );
  }

  try {
    const chart = await fetchMarketChart(caseStudy.marketSymbol, caseStudy.company);

    return NextResponse.json(chart);
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "現在のチャートを取得できませんでした。";

    return NextResponse.json(
      { error: message },
      {
        status: 502,
      },
    );
  }
}
