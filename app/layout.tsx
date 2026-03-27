import type { Metadata } from "next";
import "./globals.css";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: {
    default: "投資ケーススタディサイト",
    template: "%s | 投資ケーススタディサイト",
  },
  description:
    "実際の売買・監視・見送り事例から、判断のしかたを学ぶための投資ケーススタディサイト。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-[var(--surface)] text-slate-950 antialiased">
        <div className="relative flex min-h-screen flex-col">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.12),transparent_42%),radial-gradient(circle_at_top_right,rgba(15,23,42,0.08),transparent_36%)]" />
          <SiteHeader />
          <main className="relative z-10 flex flex-1 flex-col">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
