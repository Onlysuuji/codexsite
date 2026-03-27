import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Enchant Seed Viewer",
    template: "%s | Enchant Seed Viewer",
  },
  description:
    "Minecraft Java Edition 1.21.5 のエンチャントテーブル結果を、XP seed・本棚数・対象アイテムから確認できるサイト。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
