import { EnchantSeedApp } from "@/components/enchant-seed-app";

export default function Home() {
  return (
    <main className="page-shell">
      <div className="page-inner">
        <section className="hero-card">
          <div className="hero-copy">
            <p className="eyebrow">Minecraft Java 1.21.5</p>
            <h1>Enchant Seed Viewer</h1>
            <p className="hero-text">
              XP seed と本棚数、それに対象アイテムを入れると、エンチャントテーブルの 3
              スロットで何が出るかをそのまま確認できます。
            </p>
          </div>

          <div className="hero-facts">
            <div className="fact-card">
              <span className="eyebrow">Input</span>
              <strong>seed / 本棚 / アイテム</strong>
              <p>10進数と 16進数の両方に対応します。</p>
            </div>
            <div className="fact-card">
              <span className="eyebrow">Output</span>
              <strong>3スロットの結果</strong>
              <p>表示レベル、ラピス数、実際のエンチャントを表示します。</p>
            </div>
          </div>
        </section>

        <EnchantSeedApp />
      </div>
    </main>
  );
}
