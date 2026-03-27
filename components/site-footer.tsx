export function SiteFooter() {
  return (
    <footer className="border-t border-black/5 bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 py-8 text-sm text-slate-600 lg:px-10">
        <p className="font-medium text-slate-800">
          このサイトは学習用のケーススタディ集です。
        </p>
        <p>
          実際の売買を推奨するものではなく、事実と解釈と判断を切り分けて考える練習を目的にしています。
        </p>
      </div>
    </footer>
  );
}
