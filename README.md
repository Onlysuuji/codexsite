# Enchant Seed Viewer

Minecraft Java Edition 1.21.5 のエンチャントテーブル結果を、XP seed・本棚数・対象アイテムから確認する Next.js サイトです。

## できること

- 32bit の enchantment seed を 10 進数 / 16 進数で入力
- 本棚数 0 から 15 を指定
- 剣、道具、防具、弓、クロスボウ、釣り竿、トライデント、メイス、本を選択
- 3 スロットそれぞれの
  - 表示レベル
  - ラピス消費
  - 実際の消費レベル
  - ゲーム内ヒント
  - 実際に付くエンチャント
  を表示

## 実装方針

- `lib/enchanting/java-random.ts`
  - Java の `Random` を 48bit state で再現
- `lib/enchanting/catalog.ts`
  - 対象アイテムと、テーブルから出る非 treasure エンチャント定義
- `lib/enchanting/calc.ts`
  - Java Edition 1.21.5 相当の
    - スロットコスト計算
    - enchantability 補正
    - 重み付き抽選
    - 競合エンチャント除外
    - 本の 1 件間引き
    を実装

## 開発

```bash
npm run dev
```

```bash
npm run lint
npm run build
```

## 注意

- 入力するのはワールド seed ではなく、プレイヤーの enchantment seed です。
- 現在は Java Edition 1.21.5 系のエンチャントテーブルを基準にしています。
- 村人、本棚なし金床、treasure / curse 限定エンチャントは対象外です。
