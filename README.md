# Portfolio

Webサイト制作の経歴とスキルを紹介するポートフォリオサイトです。
React の View Transition による画面遷移と、文字が一文字ずつ表示されるアニメーションを実装しています。

## ページ構成

| パス      | 内容                 |
| :-------- | :------------------- |
| `/`       | トップページ（ロゴ） |
| `/about`  | 経歴の紹介           |
| `/skills` | スキル一覧           |

ロゴをクリックすると、`/` → `/about` → `/skills` → `/` の順に移動します。

## 主な特徴

- **画面遷移アニメーション**: `<ViewTransition>` の共有要素トランジションで、ロゴがページ間をつなぎます。
- **遷移後の演出**: View Transition の完了を待ってから、文字を順番に表示します。
- **アクセシビリティ**: スクリーンリーダー向けに分割前の文章を用意し、`prefers-reduced-motion` 設定時は文字のアニメーションを無効にします。
- **ダークモード**: OS の設定に合わせて配色が切り替わります。

## 使用技術

- Next.js 16（App Router）
- React 19
- TypeScript
- Tailwind CSS 4 / CSS Modules
- Cloudflare Workers（OpenNext Cloudflare adapter）
- ESLint / Prettier

## セットアップ

Node.js 22 以上を推奨します。

```bash
git clone https://github.com/iotgsdh/portfolio.git
cd portfolio
npm install
npm run dev
```

ブラウザで http://localhost:3000 を開いてください。

## コマンド

| コマンド             | 内容                                    |
| :------------------- | :-------------------------------------- |
| `npm run dev`        | 開発サーバーを起動                      |
| `npm run build`      | Next.js の本番ビルド                    |
| `npm run check`      | ビルドと型チェック                      |
| `npm run preview`    | Cloudflare Workers の環境でローカル確認 |
| `npm run deploy`     | Cloudflare Workers へデプロイ           |
| `npm run cf-typegen` | Cloudflare の型定義を生成               |

## ディレクトリ構成

```
src/
├── app/          # 各ページとレイアウト
├── components/   # Logo、TypingText、TypingStage
├── constants/    # View Transition の共有名
├── hooks/        # useAfterViewTransition
└── types/        # 型定義
```

## コミットメッセージ

`feat:` `fix:` `docs:` などのプレフィックスを付けます。一覧は [`.gitmessage.txt`](./.gitmessage.txt) を参照してください。
