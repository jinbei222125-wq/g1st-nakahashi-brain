# WinGrow ページ遷移図

## サイト全体構造

```
[トップページ /]
│
├── ナビゲーション
│   ├── [商品一覧 /collections/all]
│   ├── [かに /collections/kani]
│   ├── [魚介類 /collections/gyokai]
│   ├── [海鮮加工品 /collections/kaisen-kako]
│   └── [ご利用ガイド /pages/guide]
│
├── ヘッダーアクション
│   ├── [ログイン /account/login]
│   ├── [検索 /search]
│   └── [カート /cart]
│
├── カテゴリーセクション
│   ├── [かに /collections/kani]
│   ├── [魚介類 /collections/gyokai]
│   └── [海鮮加工品 /collections/kaisen-kako]
│
├── 目的で選ぶ（タグリンク）
│   ├── [誕生日プレゼント /collections/all?tag=birthday]
│   ├── [内祝い /collections/all?tag=uciwai]
│   ├── [お中元・お歳暮 /collections/all?tag=gift]
│   ├── [お正月・年末年始 /collections/all?tag=newyear]
│   ├── [〜5,000円 /collections/all?sort_by=price-ascending]
│   ├── [初めての方におすすめ /pages/beginner]
│   └── [新商品 /collections/new-arrivals]
│
├── 商品カード（各セクション共通）
│   └── [商品詳細 /products/{handle}]
│
├── お知らせ一覧を見る
│   └── [お知らせ一覧 /blogs/news]
│
└── フッター
    ├── [トップページ /]
    ├── [マイページ /account]
    ├── [運営会社 /pages/company]
    ├── [お問い合わせ /pages/contact]
    ├── [特定商取引法に基づく表記 /pages/tokushoho]
    ├── [プライバシーポリシー /pages/privacy]
    └── [利用規約 /pages/terms]
```

---

## 各ページの遷移詳細

### 1. コレクション（商品一覧）ページ
```
[コレクションページ /collections/{handle}]
├── パンくずリスト → [トップ /]
├── フィルター・ソート（カテゴリー・価格帯・並び替え）
├── 商品カード × N → [商品詳細 /products/{handle}]
└── ページネーション
```

### 2. 商品詳細ページ
```
[商品詳細ページ /products/{handle}]
├── パンくずリスト → [トップ /] → [コレクション /collections/{handle}]
├── 商品画像ギャラリー
├── バリエーション選択・数量
├── [カートに入れる] → [カート /cart]
├── [今すぐ購入] → /checkout（Shopify標準）
└── 関連商品 → [商品詳細 /products/{handle}]
```

### 3. カートページ
```
[カートページ /cart]
├── カート内商品一覧（数量変更・削除）
├── [商品詳細へ /products/{handle}]
├── [買い物を続ける /collections/all]
└── [レジに進む] → /checkout（Shopify標準）
```

### 4. 検索ページ
```
[検索ページ /search]
├── 検索フォーム
├── 検索結果（商品・記事）
│   ├── [商品詳細 /products/{handle}]
│   └── [記事詳細 /blogs/news/{handle}]
└── 結果ゼロ時 → [商品一覧 /collections/all]
```

### 5. アカウント関連ページ
```
[ログイン /account/login]
├── → [マイページ /account]（成功時）
├── [新規登録 /account/register]
└── [パスワードを忘れた /account/recover]

[新規登録 /account/register]
├── → [マイページ /account]（成功時）
└── [ログインに戻る /account/login]

[マイページ /account]
├── 注文履歴 → [注文詳細 /account/orders/{id}]
└── ログアウト

[注文詳細 /account/orders/{id}]
├── [マイページに戻る /account]
└── 商品 → [商品詳細 /products/{handle}]
```

### 6. ブログ（お知らせ）ページ
```
[お知らせ一覧 /blogs/news]
├── パンくずリスト → [トップ /]
├── 記事カード → [記事詳細 /blogs/news/{handle}]
└── ページネーション

[記事詳細 /blogs/news/{handle}]
├── パンくずリスト → [トップ /] → [一覧 /blogs/news]
├── 記事本文
└── 前後の記事ナビ
```

### 7. 静的ページ
```
/pages/guide      → ご利用ガイド
/pages/company    → 運営会社
/pages/contact    → お問い合わせ
/pages/beginner   → 初めての方へ
/pages/tokushoho  → 特定商取引法に基づく表記
/pages/privacy    → プライバシーポリシー
/pages/terms      → 利用規約
```

---

## 作成するディレクトリ一覧

| ディレクトリ | 対応ページ | テンプレート |
|------------|-----------|------------|
| `shopify_collection/` | コレクション（商品一覧） | `collection.json` |
| `shopify_product/` | 商品詳細 | `product.json` |
| `shopify_cart/` | カート | `cart.json` |
| `shopify_search/` | 検索結果 | `search.json` |
| `shopify_account/` | ログイン・登録・マイページ・注文詳細 | `customers/*.json` |
| `shopify_blog/` | お知らせ一覧・記事詳細 | `blog.json`, `article.json` |
| `shopify_page/` | 静的ページ全般 | `page.json`, `page.guide.json` 等 |
