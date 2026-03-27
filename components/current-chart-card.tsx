"use client";

import { useEffect, useState } from "react";

import type { MarketChartData } from "@/lib/market-chart";

interface CurrentChartCardProps {
  slug: string;
  company: string;
}

type ChartState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; data: MarketChartData };

function isMarketChartData(value: unknown): value is MarketChartData {
  return (
    typeof value === "object" &&
    value !== null &&
    "points" in value &&
    Array.isArray((value as { points?: unknown }).points)
  );
}

function formatPrice(value: number, currency: string): string {
  return new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "JPY" ? 0 : 2,
  }).format(value);
}

function formatNumber(value: number): string {
  return new Intl.NumberFormat("ja-JP").format(value);
}

function formatPercent(value: number | null): string {
  if (value === null) {
    return "--";
  }

  return `${value > 0 ? "+" : ""}${value.toFixed(2)}%`;
}

function formatDelta(value: number | null, currency: string): string {
  if (value === null) {
    return "--";
  }

  const formatted = formatPrice(Math.abs(value), currency);

  return `${value > 0 ? "+" : value < 0 ? "-" : ""}${formatted}`;
}

function formatAsOf(value: string): string {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function buildChartPath(points: MarketChartData["points"]): string {
  if (points.length === 0) {
    return "";
  }

  const width = 100;
  const height = 40;
  const prices = points.map((point) => point.close);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const span = max - min || 1;

  return points
    .map((point, index) => {
      const x = (index / Math.max(points.length - 1, 1)) * width;
      const y = height - ((point.close - min) / span) * height;
      const command = index === 0 ? "M" : "L";

      return `${command}${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");
}

export function CurrentChartCard({
  slug,
  company,
}: CurrentChartCardProps) {
  const [state, setState] = useState<ChartState>({ status: "loading" });

  useEffect(() => {
    const abortController = new AbortController();

    async function loadChart() {
      setState({ status: "loading" });

      try {
        const response = await fetch(`/api/chart/${slug}`, {
          signal: abortController.signal,
          cache: "no-store",
        });

        const payload = (await response.json()) as unknown;

        if (!response.ok || !isMarketChartData(payload)) {
          const message =
            typeof payload === "object" &&
            payload !== null &&
            "error" in payload &&
            typeof payload.error === "string"
              ? payload.error
              : "現在のチャートを取得できませんでした。";

          throw new Error(message);
        }

        setState({ status: "ready", data: payload });
      } catch (error) {
        if (abortController.signal.aborted) {
          return;
        }

        setState({
          status: "error",
          message:
            error instanceof Error
              ? error.message
              : "現在のチャートを取得できませんでした。",
        });
      }
    }

    void loadChart();

    return () => {
      abortController.abort();
    };
  }, [slug]);

  if (state.status === "loading") {
    return (
      <section className="rounded-[32px] border border-black/8 bg-white p-6 lg:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
          Current Chart
        </p>
        <div className="mt-4 animate-pulse space-y-4">
          <div className="h-8 w-48 rounded-full bg-slate-100" />
          <div className="h-40 rounded-[24px] bg-slate-100" />
          <div className="grid gap-3 lg:grid-cols-3">
            <div className="h-20 rounded-2xl bg-slate-100" />
            <div className="h-20 rounded-2xl bg-slate-100" />
            <div className="h-20 rounded-2xl bg-slate-100" />
          </div>
        </div>
      </section>
    );
  }

  if (state.status === "error") {
    return (
      <section className="rounded-[32px] border border-black/8 bg-white p-6 lg:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
          Current Chart
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
          {company} の今のチャート
        </h2>
        <div className="mt-5 rounded-[24px] border border-amber-200 bg-amber-50 px-5 py-5">
          <p className="text-sm leading-7 text-amber-900">{state.message}</p>
          <p className="mt-2 text-sm leading-7 text-amber-800">
            一時的に API 側の取得に失敗しています。判断は事例本文を中心に見てください。
          </p>
        </div>
      </section>
    );
  }

  const { data } = state;
  const path = buildChartPath(data.points);
  const trendUp = (data.rangeChange ?? 0) >= 0;
  const trendTone = trendUp
    ? "text-emerald-700 bg-emerald-50"
    : "text-rose-700 bg-rose-50";

  return (
    <section className="rounded-[32px] border border-black/8 bg-white p-6 lg:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
            Current Chart
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
            {company} の今のチャート
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            事例を書いた時点の判断に対して、いまの値動きがどう見えるかを補助情報として確認できます。
          </p>
        </div>
        <div className="rounded-[24px] bg-slate-50 px-4 py-4 text-right">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            現在値
          </p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
            {formatPrice(data.currentPrice, data.currency)}
          </p>
          <p className="mt-2 text-sm text-slate-500">
            {data.symbol} / {formatAsOf(data.asOf)}
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-[28px] bg-slate-50 p-4 lg:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className={`rounded-full px-3 py-1 text-sm font-semibold ${trendTone}`}>
            {data.rangeLabel}騰落 {formatDelta(data.rangeChange, data.currency)} (
            {formatPercent(data.rangeChangePercent)})
          </div>
          <p className="text-xs font-medium text-slate-500">
            出典: {data.source}
          </p>
        </div>

        <div className="mt-4 rounded-[24px] bg-white p-4">
          <svg
            viewBox="0 0 100 42"
            preserveAspectRatio="none"
            className="h-44 w-full"
            aria-label={`${company} の ${data.rangeLabel} チャート`}
          >
            <defs>
              <linearGradient id={`chart-fill-${slug}`} x1="0" x2="0" y1="0" y2="1">
                <stop
                  offset="0%"
                  stopColor={trendUp ? "rgba(16,185,129,0.24)" : "rgba(244,63,94,0.24)"}
                />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>
            </defs>
            <path
              d="M0 41 H100"
              fill="none"
              stroke="rgba(148,163,184,0.35)"
              strokeWidth="0.6"
            />
            <path
              d={`${path} L100,41 L0,41 Z`}
              fill={`url(#chart-fill-${slug})`}
              stroke="none"
            />
            <path
              d={path}
              fill="none"
              stroke={trendUp ? "#059669" : "#e11d48"}
              strokeWidth="2.2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
          <div className="mt-3 flex items-center justify-between text-xs font-medium text-slate-500">
            <span>{new Date(data.points[0]?.date ?? data.asOf).toLocaleDateString("ja-JP")}</span>
            <span>いま</span>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-3 lg:grid-cols-4">
        <div className="rounded-[24px] bg-slate-50 px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            前日比
          </p>
          <p className="mt-2 text-lg font-semibold text-slate-950">
            {formatDelta(data.dayChange, data.currency)}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {formatPercent(data.dayChangePercent)}
          </p>
        </div>
        <div className="rounded-[24px] bg-slate-50 px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            当日高値
          </p>
          <p className="mt-2 text-lg font-semibold text-slate-950">
            {data.dayHigh !== null ? formatPrice(data.dayHigh, data.currency) : "--"}
          </p>
        </div>
        <div className="rounded-[24px] bg-slate-50 px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            当日安値
          </p>
          <p className="mt-2 text-lg font-semibold text-slate-950">
            {data.dayLow !== null ? formatPrice(data.dayLow, data.currency) : "--"}
          </p>
        </div>
        <div className="rounded-[24px] bg-slate-50 px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            出来高
          </p>
          <p className="mt-2 text-lg font-semibold text-slate-950">
            {data.volume !== null ? formatNumber(data.volume) : "--"}
          </p>
        </div>
      </div>

      <p className="mt-5 text-sm leading-7 text-slate-500">
        現在のチャートは参考情報です。実際の判断は、本文にある事実・解釈・リスクとあわせて見る前提にしています。
      </p>
    </section>
  );
}
