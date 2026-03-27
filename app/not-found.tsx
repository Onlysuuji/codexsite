import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-6 py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
        Not Found
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">
        事例が見つかりません
      </h1>
      <p className="mt-4 text-base leading-8 text-slate-600">
        URL が変わったか、まだデータに追加されていない事例です。
      </p>
      <Link
        href="/cases"
        className="mt-8 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
      >
        事例一覧へ戻る
      </Link>
    </div>
  );
}
