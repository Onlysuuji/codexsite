import Link from "next/link";

const navigation = [
  { href: "/", label: "トップ" },
  { href: "/cases", label: "事例一覧" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-black/5 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 lg:px-10">
        <Link href="/" className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
            Investment Case Study
          </p>
          <p className="text-lg font-semibold tracking-tight text-slate-950">
            投資ケーススタディサイト
          </p>
        </Link>
        <nav className="flex items-center gap-2 rounded-full border border-black/10 bg-slate-50 p-1 text-sm">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 font-medium text-slate-700 transition hover:bg-white hover:text-slate-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

