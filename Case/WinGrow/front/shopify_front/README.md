# WinGrow Shopify テーマ（フロントエンド実装）

`front/index.html` のデザインを Shopify Liquid テーマとして完全再現したファイル群です。

---

## ディレクトリ構成

```
shopify_front/
├── assets/
│   ├── wingrow.css          # メインスタイルシート（wg-プレフィックス）
│   └── wingrow.js           # メインJavaScript（Shopify Ajax Cart API対応）
├── snippets/
│   └── wg-product-card.liquid   # 共通商品カードスニペット
├── sections/
│   ├── wg-header.liquid         # スティッキーヘッダー
│   ├── wg-hero-slider.liquid    # ヒーロースライダー（3列ペーク）
│   ├── wg-product-ranking.liquid # 人気ランキング
│   ├── wg-category.liquid       # カテゴリーから選ぶ
│   ├── wg-purpose.liquid        # 目的で選ぶ
│   ├── wg-sale-products.liquid  # お買い得品
│   ├── wg-seasonal.liquid       # 季節のおすすめ
│   ├── wg-featured.liquid       # 当店イチオシ
│   ├── wg-news-sns.liquid       # お知らせ＆公式SNS
│   ├── wg-company.liquid        # 運営会社
│   └── wg-footer.liquid         # フッター（3層構造）
└── templates/
    └── index.json               # トップページのセクション定義
```

---

## Shopifyテーマへの組み込み方法

### 1. ファイルのコピー

既存のShopifyテーマに以下のファイルをそれぞれコピーします：

| コピー元 | コピー先 |
|---------|---------|
| `assets/wingrow.css` | テーマの `assets/` フォルダ |
| `assets/wingrow.js` | テーマの `assets/` フォルダ |
| `snippets/wg-product-card.liquid` | テーマの `snippets/` フォルダ |
| `sections/wg-*.liquid` | テーマの `sections/` フォルダ |
| `templates/index.json` | テーマの `templates/` フォルダ（既存のindex.jsonを置き換え） |

### 2. 画像のアップロード

`front/assets/images/` 内の画像をShopify管理画面の「コンテンツ > ファイル」でアップロードします：

| ファイル名 | 用途 |
|-----------|------|
| `wave_texture.svg` | 波テクスチャ（必須・複数セクションで使用） |
| `wave_icon.png` | セクションアイコン |
| `fv_main_01.png` ～ `fv_main_03.png` | ヒーロースライダー画像 |
| `category_crab.png` | カテゴリー（かに）画像 |
| `category_seafood.png` | カテゴリー（魚介類）画像 |
| `category_processed.png` | カテゴリー（加工品）画像 |
| `purpose_gift.png` | 目的別（初めての方）画像 |
| `purpose_new.png` | 目的別（新商品）画像 |
| `featured_product.png` | 当店イチオシ商品画像 |
| `company_photo.png` | 運営会社写真 |
| `footer_deco_left.png` | フッター左装飾 |
| `footer_deco_right.png` | フッター右装飾 |
| `credit_cards.png` | 決済アイコン |

### 3. テーマエディタでの設定

各セクションはShopifyテーマエディタ（カスタマイズ画面）から設定できます：

#### wg-header（ヘッダー）
- ロゴ画像のアップロード
- ナビゲーションメニューの選択
- お知らせバーテキストの入力

#### wg-hero-slider（ヒーロースライダー）
- 各スライドの背景画像をアップロード
- メインテキスト・サブテキストの入力
- スライドの追加・削除

#### wg-product-ranking（人気ランキング）
- コレクションの選択
- 表示商品数の設定（2～8）

#### wg-category（カテゴリー）
- カテゴリーごとに画像・コレクション・説明文を設定

#### wg-purpose（目的で選ぶ）
- シーンタグ・価格タグのラベルとリンクを設定
- 画像カードのアップロードとリンクを設定

#### wg-sale-products（お買い得品）
- セール商品コレクションの選択
- ※ `compare_at_price` が設定された商品の割引率を自動計算

#### wg-seasonal（季節のおすすめ）
- 季節商品コレクションの選択

#### wg-featured（当店イチオシ）
- 商品画像のアップロード
- タイトル・説明文・ボタンテキスト・リンクを設定

#### wg-news-sns（お知らせ＆SNS）
- ブログを選択すると記事を自動取得
- 手動入力する場合はブロックで追加
- SNSの各URLを設定（未入力のSNSは非表示）

#### wg-company（運営会社）
- 会社情報テキスト・写真を設定

#### wg-footer（フッター）
- フッターロゴ・装飾画像・決済アイコン画像を設定
- ナビ項目・リンクグループ・法的リンクを管理

---

## 設計上のポイント

### CSSクラス命名規則
全クラスに `wg-` プレフィックスを付与し、Shopifyデフォルトスタイルとの競合を防いでいます。

### 波テクスチャのURL注入
静的CSSファイルではLiquidの `asset_url` フィルタが使えないため、`wg-header.liquid` 内の `<style>` ブロックでCSS変数（`--wg-wave-url`）を注入しています：

```liquid
<style>
  :root {
    --wg-wave-url: url('{{ "wave_texture.svg" | asset_url }}');
  }
</style>
```

`wingrow.css` では `background-image: var(--wg-wave-url)` で参照します。

### カートのAjax対応
`wingrow.js` はShopify Ajax Cart APIを使用してカートに商品を追加します。カートバッジの件数はリアルタイムで更新されます。

### フォールバック表示
コレクション・画像が未設定の場合、Shopifyの `placeholder_svg_tag` でサンプル表示します。

---

## カラー設定（CSS変数）

| 変数名 | 値 | 用途 |
|--------|-----|------|
| `--wg-color-red` | `#B40D00` | メインカラー（ボタン、ランキング等） |
| `--wg-color-navy` | `#080A47` | ナビゲーション、フッター |
| `--wg-color-cream` | `#E9DFBC` | 目的セクション背景 |
| `--wg-color-gold` | `#D4A017` | イチオシセクションラベル |

---

## 動作確認環境

- Shopify Online Store 2.0 対応テーマ
- Chrome / Safari / Firefox / Edge（モダンブラウザ）
- スマートフォン対応（モバイルファースト）
