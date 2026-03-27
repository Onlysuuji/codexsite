# 投資ケーススタディサイト

実際の売買・監視・見送り事例から、判断のしかたを学ぶための Next.js サイトです。

## 技術構成

- Next.js 16
- TypeScript
- App Router
- `data/cases/*.json` を元にした静的ページ生成

## ページ構成

- `/`
  - 最新事例
  - 代表事例
- `/cases`
  - すべての事例一覧
- `/cases/[slug]`
  - 各事例の詳細ページ

## 事例データの追加方法

1. `data/cases` に `.json` ファイルを追加する
2. 下の schema に沿って値を入れる
3. `slug` を一意にする
4. `npm run build` で生成結果を確認する

## JSON schema

```json
{
  "slug": "unique-slug",
  "title": "事例タイトル",
  "company": "企業名",
  "marketSymbol": "7974.T",
  "decisionType": "売却 / 指値待ち / 保有継続 など",
  "publishedAt": "2026-03-27",
  "featured": true,
  "summary": "トップや一覧で見せる要約",
  "oneLineLesson": "この事例の判断軸を一文でまとめたもの",
  "tags": ["配当", "売却"],
  "timeline": [
    {
      "label": "時系列の見出し",
      "date": "2026年3月",
      "detail": "その時に起きたこと"
    }
  ],
  "terms": [
    {
      "term": "用語",
      "definition": "用語の定義",
      "caseValue": "この事例ではどう見たか",
      "note": "補足"
    }
  ],
  "situation": ["状況"],
  "facts": ["事実"],
  "interpretation": ["解釈"],
  "decision": ["実際の判断"],
  "risks": ["リスク"],
  "reflection": ["振り返り"],
  "selfCheck": {
    "question": "自分ならどうする？",
    "options": [
      {
        "value": "option-id",
        "label": "選択肢ラベル",
        "feedback": "選んだときに返すコメント"
      }
    ]
  }
}
```

`marketSymbol` は現在チャート取得用の銘柄コードです。現状は Yahoo Finance API で読める symbol を使っています。

## 開発

```bash
npm install
npm run dev
```

## 検証

```bash
npm run lint
npm run build
```
