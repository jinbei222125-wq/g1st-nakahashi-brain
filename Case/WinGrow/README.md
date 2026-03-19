# WinGrow 案件フォルダ

> 株式会社WinGrow ECサイト LP制作案件
> 更新日: 2026-03-10

---

## ディレクトリ構造

```
WinGrow/
├── Figma_test/              # Figma連携・テスト用
│   ├── index.html
│   ├── style.css
│   └── globals.css
├── test/                    # Shopify TOPページ導入用
│   ├── index.html           # ブラウザプレビュー用
│   ├── style.css            # 全スタイルシート
│   ├── index-top.liquid     # TOPページ カスタムセクション（Shopify用）
│   ├── index.json           # TOPページ テンプレート設定
│   ├── wingrow_shopify_top.zip
│   ├── kamuy_shopify_top_v2.zip
│   └── WINGROW - Shopify TOPページ 導入ガイド.md
├── front/                   # 本番LP（HTML/CSS/JS）
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   └── assets/
│       ├── images/          # 画像アセット
│       └── icons/           # アイコン
├── wingrow_ec_design.png    # デザインカンプ
├── wingrow_ec_design.psd    # PSD原稿
├── 【追加ヒアリングシート】株式会社WinGrow 御中.xlsx
├── .claude/
│   └── launch.json
└── README.md                # このファイル
```

---

## 各フォルダの役割

| フォルダ | 説明 |
|---------|------|
| **Figma_test/** | Figmaデザインの確認・テスト用 |
| **test/** | Shopify TOPページの導入資材・ガイド |
| **front/** | 本番LPのHTML/CSS/JS（納品・デプロイ用） |

---

## 関連ドキュメント

- `test/WINGROW - Shopify TOPページ 導入ガイド.md` … Shopify導入手順
