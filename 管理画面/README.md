# NEWS管理画面

コーポレートサイトのNEWSセクションの記事を更新するための管理画面です。

## 技術スタック

- **フレームワーク**: Next.js 14 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **データベース**: SQLite (Prisma ORM)
- **認証**: 簡易トークンベース認証

## 機能

- ✅ NEWS記事の作成 / 一覧表示 / 編集 / 削除
- ✅ 画像アップロード（サムネイル）
- ✅ 更新日の自動入力（曜日付き表示）
- ✅ 種別によるフィルタリング
- ✅ バリデーション（タイトル必須、100文字以内など）

## セットアップ手順

### 1. 依存パッケージのインストール

```bash
npm install
```

### 2. 環境変数の設定

`.env` ファイルを作成し、以下の内容を設定してください：

```env
DATABASE_URL="file:./dev.db"
ADMIN_TOKEN="your-secret-admin-token-here"
```

`ADMIN_TOKEN` は任意の文字列に変更してください（例: `my-secret-admin-token-2024`）。

### 3. データベースの初期化

```bash
# Prismaクライアントの生成
npm run db:generate

# データベースの作成とマイグレーション
npm run db:push
```

または、マイグレーションファイルを明示的に作成する場合：

```bash
npm run db:migrate
```

### 4. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

## 使い方

### 管理画面へのアクセス

1. ブラウザで `/admin/news` にアクセスします。
2. 認証トークンを設定する必要があります。

**簡易認証の設定方法（開発環境）:**

認証ページが表示されたら、「トークンを設定して再読み込み」ボタンをクリックし、`.env` ファイルで設定した `ADMIN_TOKEN` の値を入力してください。

または、ブラウザの開発者ツール（F12）のコンソールで以下のJavaScriptを実行してください：

```javascript
localStorage.setItem('adminToken', 'your-secret-admin-token-here');
```

その後、ページをリロードしてください。トークンは自動的にクッキーにも保存されます。

**認証の仕組み:**

- Middlewareが `/admin` 配下のすべてのリクエストをチェック
- クッキー `admin-token` またはリクエストヘッダー `x-admin-token` からトークンを取得
- トークンが環境変数 `ADMIN_TOKEN` と一致しない場合、401エラーを返す
- Server Actionsでも認証チェックを実行

**本番環境での推奨事項:**

本番環境では、より堅牢な認証システム（例: NextAuth.js、JWT認証）の導入を推奨します。

### 記事の作成

1. `/admin/news` にアクセス
2. 「新規作成」ボタンをクリック
3. 以下の項目を入力：
   - **記事タイトル**（必須、最大100文字）
   - **種別**（必須、お知らせ/プレスリリース/イベントから選択）
   - **更新日**（必須、初期値は今日の日付）
   - **画像**（任意、サムネイルとして表示）
4. 「保存」ボタンをクリック

### 記事の編集

1. 一覧画面で「編集」ボタンをクリック
2. 各項目を修正
3. 画像を変更または削除可能
4. 「保存」ボタンをクリック

### 記事の削除

1. 一覧画面で「削除」ボタンをクリック
2. 確認ダイアログで「OK」をクリック

### フィルタリング

一覧画面の「種別でフィルタ」ドロップダウンから、特定の種別の記事のみを表示できます。

## ディレクトリ構成

```
プロジェクトルート/
├── prisma/
│   └── schema.prisma          # Prismaスキーマ定義
├── public/
│   └── uploads/               # アップロード画像保存先
├── src/
│   ├── app/
│   │   ├── layout.tsx         # ルートレイアウト
│   │   ├── page.tsx           # トップページ
│   │   ├── globals.css        # グローバルスタイル
│   │   └── admin/
│   │       ├── layout.tsx     # 管理画面レイアウト（認証チェック）
│   │       └── news/
│   │           ├── page.tsx   # 一覧画面
│   │           ├── new/
│   │           │   └── page.tsx  # 新規作成画面
│   │           ├── [id]/
│   │           │   └── edit/
│   │           │       └── page.tsx  # 編集画面
│   │           ├── NewsForm.tsx      # フォームコンポーネント
│   │           ├── NewsFilter.tsx    # フィルタコンポーネント
│   │           └── DeleteButton.tsx  # 削除ボタンコンポーネント
│   ├── lib/
│   │   ├── prisma.ts          # Prismaクライアント
│   │   ├── utils.ts           # ユーティリティ（曜日変換など）
│   │   └── auth.ts            # 認証ヘルパー
│   └── actions/
│       └── news.ts            # Server Actions（CRUD操作）
├── .env                       # 環境変数（gitignoreに追加）
└── README.md                  # このファイル
```

## データベーススキーマ

```prisma
model News {
  id        String   @id @default(cuid())
  title     String   @db.VarChar(100)
  type      String
  date      String   // YYYY-MM-DD format
  imagePath String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([date])
  @@index([type])
}
```

## 認証について

現在の実装では、簡易的なトークンベース認証を使用しています。

- 環境変数 `ADMIN_TOKEN` で管理画面へのアクセストークンを設定
- リクエストヘッダー `x-admin-token` でトークンを送信
- トークンが一致しない場合、401エラーを返す

**本番環境での注意事項:**

本番環境では、以下のいずれかの認証方式への移行を推奨します：

- NextAuth.js
- JWT認証
- OAuth2.0
- セッション管理

## 種別の追加

種別は `src/lib/utils.ts` の `NEWS_TYPES` 配列で管理されています。

新しい種別を追加する場合は、以下のように編集してください：

```typescript
export const NEWS_TYPES = [
  { value: 'お知らせ', label: 'お知らせ' },
  { value: 'プレスリリース', label: 'プレスリリース' },
  { value: 'イベント', label: 'イベント' },
  { value: '新規種別', label: '新規種別' }, // 追加
] as const
```

## トラブルシューティング

### データベースエラーが発生する場合

```bash
# Prismaクライアントを再生成
npm run db:generate

# データベースをリセット（データが削除されます）
rm prisma/dev.db
npm run db:push
```

### 画像が表示されない場合

`public/uploads` ディレクトリが存在することを確認してください。

```bash
mkdir -p public/uploads
```

### 認証エラーが発生する場合

- `.env` ファイルの `ADMIN_TOKEN` が正しく設定されているか確認
- ブラウザの開発者ツールで `localStorage.getItem('adminToken')` を確認
- リクエストヘッダーに `x-admin-token` が含まれているか確認

## ライセンス

このプロジェクトは内部使用を目的としています。

