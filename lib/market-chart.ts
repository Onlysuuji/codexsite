export interface MarketChartPoint {
  date: string;
  close: number;
}

export interface MarketChartData {
  company: string;
  symbol: string;
  currency: string;
  source: string;
  rangeLabel: string;
  asOf: string;
  currentPrice: number;
  previousClose: number | null;
  rangeStartPrice: number | null;
  rangeChange: number | null;
  rangeChangePercent: number | null;
  dayChange: number | null;
  dayChangePercent: number | null;
  dayHigh: number | null;
  dayLow: number | null;
  volume: number | null;
  points: MarketChartPoint[];
}

interface YahooChartResponse {
  chart?: {
    result?: Array<{
      meta?: {
        currency?: string;
        symbol?: string;
        regularMarketTime?: number;
        regularMarketPrice?: number;
        regularMarketDayHigh?: number;
        regularMarketDayLow?: number;
        regularMarketVolume?: number;
      };
      timestamp?: number[];
      indicators?: {
        quote?: Array<{
          close?: Array<number | null>;
        }>;
      };
    }>;
    error?: {
      code?: string;
      description?: string;
    } | null;
  };
}

function roundToTwoDecimals(value: number): number {
  return Number(value.toFixed(2));
}

function toPercent(change: number, base: number): number | null {
  if (base === 0) {
    return null;
  }

  return roundToTwoDecimals((change / base) * 100);
}

export async function fetchMarketChart(
  symbol: string,
  company: string,
): Promise<MarketChartData> {
  const endpoint = new URL("https://query1.finance.yahoo.com/v8/finance/chart/");
  endpoint.pathname += symbol;
  endpoint.searchParams.set("range", "6mo");
  endpoint.searchParams.set("interval", "1d");
  endpoint.searchParams.set("includePrePost", "false");
  endpoint.searchParams.set("events", "div,splits");

  const response = await fetch(endpoint, {
    headers: {
      accept: "application/json",
    },
    next: {
      revalidate: 900,
    },
  });

  if (!response.ok) {
    throw new Error(`Chart API request failed with ${response.status}.`);
  }

  const payload = (await response.json()) as YahooChartResponse;
  const result = payload.chart?.result?.[0];
  const quote = result?.indicators?.quote?.[0];
  const timestamps = result?.timestamp ?? [];
  const closes = quote?.close ?? [];
  const meta = result?.meta;

  const points = timestamps
    .map((timestamp, index) => {
      const close = closes[index];

      if (typeof close !== "number") {
        return null;
      }

      return {
        date: new Date(timestamp * 1000).toISOString(),
        close,
      };
    })
    .filter((point): point is MarketChartPoint => point !== null);

  const currentPrice = meta?.regularMarketPrice;

  if (typeof currentPrice !== "number" || points.length < 2) {
    throw new Error("Chart API returned incomplete price data.");
  }

  const previousClose = points.at(-2)?.close ?? null;
  const rangeStartPrice = points[0]?.close ?? null;
  const dayChange =
    previousClose !== null ? roundToTwoDecimals(currentPrice - previousClose) : null;
  const dayChangePercent =
    previousClose !== null ? toPercent(currentPrice - previousClose, previousClose) : null;
  const rangeChange =
    rangeStartPrice !== null
      ? roundToTwoDecimals(currentPrice - rangeStartPrice)
      : null;
  const rangeChangePercent =
    rangeStartPrice !== null
      ? toPercent(currentPrice - rangeStartPrice, rangeStartPrice)
      : null;

  return {
    company,
    symbol: meta?.symbol ?? symbol,
    currency: meta?.currency ?? "JPY",
    source: "Yahoo Finance API",
    rangeLabel: "6か月",
    asOf: new Date((meta?.regularMarketTime ?? Date.now() / 1000) * 1000).toISOString(),
    currentPrice,
    previousClose,
    rangeStartPrice,
    rangeChange,
    rangeChangePercent,
    dayChange,
    dayChangePercent,
    dayHigh: meta?.regularMarketDayHigh ?? null,
    dayLow: meta?.regularMarketDayLow ?? null,
    volume: meta?.regularMarketVolume ?? null,
    points,
  };
}
