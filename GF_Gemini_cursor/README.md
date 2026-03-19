# 株式会社W.O.JP コーポレートサイト

未経験層の採用強化と企業ブランディングを目的とした、株式会社W.O.JPのコーポレートサイトです。

## 特徴

- **ターゲット**: 20代の求職者（未経験、フリーター、第二新卒含む）
- **デザイン**: ダークモードベースにネオンカラー（Cyan, Magenta）をアクセントに使用
- **トーン**: Futuristic（未来的）、Energetic（エネルギッシュ）、Trustworthy（信頼感）
- **技術スタック**: Next.js 14, React 18, TypeScript, Tailwind CSS, Framer Motion

## セットアップ

### 必要な環境

- Node.js 18以上
- npm または yarn

### インストール

```bash
npm install
```

### 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

### ビルド

```bash
npm run build
```

### 本番環境での起動

```bash
npm start
```

## プロジェクト構造

```
.
├── app/
│   ├── layout.tsx      # ルートレイアウト
│   ├── page.tsx        # トップページ
│   └── globals.css     # グローバルスタイル
├── components/
│   ├── Navigation.tsx      # グローバルナビゲーション
│   ├── HeroSection.tsx     # ヒーローセクション
│   ├── MissionSection.tsx  # ミッション/CEOセクション
│   ├── ServicesSection.tsx # サービスセクション（3カード）
│   ├── ValuesSection.tsx   # バリュー/カルチャーセクション
│   ├── RecruitSection.tsx  # 採用セクション
│   └── Footer.tsx          # フッター
├── tailwind.config.ts  # Tailwind CSS設定
└── package.json        # 依存関係
```

## 主要セクション

1. **Hero Section**: 「夢を語れる自信を、その手に。」をテーマにしたインパクトのあるファーストビュー
2. **Mission / CEO**: 26歳代表のメッセージと企業理念
3. **Services**: Creative Solution、IT Engineering、Recruitment Agencyの3つの事業領域
4. **Values / Culture**: 投資/育成、挑戦、リスペクトの3つの価値観
5. **Recruit**: 「過去は関係ない」をテーマにした採用メッセージ

## デザインシステム

### カラーパレット

- **背景**: ダークモード（#0A0A0F, #151520, #1A1A2E）
- **アクセント**: ネオンカラー（Cyan: #00FFFF, Magenta: #FF00FF, Pink: #FF1493）

### タイポグラフィ

- **見出し**: Noto Sans JP + Poppins（Bold/Black）
- **本文**: Noto Sans JP（Regular/Medium）

## レスポンシブ対応

- モバイルファーストデザイン
- スマートフォン、タブレット、デスクトップに対応

## ライセンス

© 2024 株式会社W.O.JP. All rights reserved.


