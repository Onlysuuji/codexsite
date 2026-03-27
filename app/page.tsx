"use client";

import { useEffect, useRef } from "react";

const widgetConfig = {
  symbols: [["任天堂", "TSE:7974|1D"]],
  chartOnly: true,
  width: "100%",
  height: "100%",
  locale: "ja",
  colorTheme: "light",
  autosize: true,
  showVolume: false,
  showMA: false,
  hideDateRanges: false,
  hideMarketStatus: false,
  hideSymbolLogo: false,
  scalePosition: "right",
  scaleMode: "Normal",
  fontFamily: "Arial, Helvetica, sans-serif",
  fontSize: "10",
  noTimeScale: false,
  valuesTracking: "1",
  changeMode: "price-and-percent",
  chartType: "area",
  lineWidth: 2,
  lineType: 0,
  dateRanges: ["1d|1", "1m|30", "3m|60", "12m|1D", "60m|1W", "all|1M"],
};

export default function Home() {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = chartRef.current;

    if (!container) {
      return;
    }

    container.innerHTML = `
      <div class="tradingview-widget-container" style="height:100%;width:100%">
        <div class="tradingview-widget-container__widget" style="height:100%;width:100%"></div>
      </div>
    `;

    const widgetContainer = container.querySelector(".tradingview-widget-container");

    if (!widgetContainer) {
      return;
    }

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-symbol-overview.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify(widgetConfig);

    widgetContainer.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center p-4 md:p-6">
      <h1 className="sr-only">任天堂の株価チャート</h1>
      <section className="h-[calc(100vh-2rem)] w-full max-w-7xl overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm md:h-[calc(100vh-3rem)]">
        <div ref={chartRef} className="h-full w-full" />
      </section>
    </main>
  );
}
