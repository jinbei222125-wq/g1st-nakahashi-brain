# KAMUY - Shopify TOPページ 導入ガイド v2

> ドメイン: **kamuy-shop.jp**
> 更新日: 2026-03-10

---

## ファイル構成

```
test/
├── index.html              # ブラウザプレビュー用（ダミー画像で確認）
├── style.css               # 全スタイルシート
├── index-top.liquid        # TOPページ カスタムセクション（Shopify用）
├── index.json              # TOPページ テンプレート設定
└── WINGROW - Shopify TOPページ 導入ガイド.md  # このファイル
```

---

## Shopify 導入手順（完全版）

### STEP 1: テーマのコードエディタを開く

1. Shopify管理画面にログイン（`jinbei.222125@gmail.com`）
2. 左メニュー「**オンラインストア**」→「**テーマ**」
3. 使用中テーマの「**アクション**」→「**コードを編集**」

---

### STEP 2: CSSファイルを追加

1. 左サイドバー「**Assets**」フォルダ → 「**新しいファイルを追加**」
2. ファイル名: `kamuy-top.css`
3. `style.css` の内容を全てコピーして貼り付け → **保存**

---

### STEP 3: CSSをテーマに読み込む

`layout/theme.liquid` を開き、`</head>` の直前に追加:

```liquid
{{ 'kamuy-top.css' | asset_url | stylesheet_tag }}
```

---

### STEP 4: セクションファイルを追加

1. 左サイドバー「**Sections**」フォルダ → 「**新しいファイルを追加**」
2. ファイル名: `index-top.liquid`
3. `index-top.liquid` の内容を全てコピーして貼り付け → **保存**

---

### STEP 5: TOPページテンプレートを設定

1. 左サイドバー「**Templates**」フォルダ → `index.json` を開く
2. `index.json` の内容に**丸ごと置き換え** → **保存**

---

### STEP 6: フォントを読み込む（Noto Sans JP）

`layout/theme.liquid` の `<head>` 内に追加:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;900&display=swap" rel="stylesheet">
```

---

### STEP 7: テーマエディタで内容を設定

1. テーマ一覧 → 「**カスタマイズ**」
2. TOPページ（index）を表示
3. 左パネル「**TOPページ (KAMUY)**」セクションから設定:

| 設定項目 | 内容 |
|--------|------|
| ヒーロー背景画像 | 1920×440px 推奨 |
| ランキング商品 1〜4 | 商品を選択 |
| カテゴリー 1〜3 | 画像・タイトル・説明・URL |
| 目的画像 1〜2 | 贈り物・新商品用画像 |
| お買い得品 1〜4 | セール対象商品を選択 |
| 季節のおすすめ 1〜4 | 旬の商品を選択 |
| 当店イチオシ | 画像・テキスト・リンクURL |
| お知らせブログ | Shopifyのブログを選択 |
| 公式SNS | 各SNSのURL |
| 運営会社情報 | 住所・受付時間・メール |
| 地図 | 画像またはiframe埋め込みコード |

---

## 人気ランキングの自動切り替え（Liquid連携）

「人気ランキング」はShopifyのメタフィールドまたはコレクション順で自動更新できます。

### 方法1: テーマエディタで手動更新
セクション設定の「ランキング商品」ブロックから商品を選び直す。

### 方法2: Shopify Flow（自動化）
Shopify Flowアプリを使って、注文数に基づいて商品タグを自動付与し、
`filter.p.tag=ランキング` で絞り込む方法に変更可能。

---

## カラーカスタマイズ

`kamuy-top.css` の `:root` セクションを編集:

```css
:root {
  --color-primary:      #c0392b;  /* メインカラー（赤） */
  --color-navy:         #1a2a4a;  /* ネイビー */
  --color-secondary:    #f5f0e8;  /* クリーム背景 */
  --color-bg-light:     #faf7f2;  /* ライトベージュ背景 */
}
```

---

## 注意事項

- 本実装は **Dawn テーマ** またはそれに準じるテーマを想定
- 他テーマ使用時は `layout/theme.liquid` のCSS読み込み方法が異なる場合あり
- 商品はShopify管理画面「**商品管理**」から事前に登録が必要
- ブログ「お知らせ」は管理画面「**ブログ記事**」から管理
- GoogleマップのiframeはShopify管理画面では `html` 型フィールドを使用

---

## 次回打合せ（3/11）チェックリスト

- [ ] Shopify管理画面にアクセス確認（jinbei.222125@gmail.com）
- [ ] Dawnテーマ or 使用テーマの確認
- [ ] 商品データ登録状況の確認
- [ ] ドメイン kamuy-shop.jp の接続設定（稲葉さん取得後）
- [ ] 画像素材の収集状況確認
- [ ] 不明点の洗い出し

---

## 関連ファイル

| ファイル | 用途 |
|--------|------|
| `wingrow_ec_design.psd` | オリジナルデザインデータ |
| `wingrow_ec_design.png` | デザインプレビュー |
| `【追加ヒアリングシート】株式会社WinGrow 御中.xlsx` | 商品情報・設定項目 |
