# かけるんピックル 公式サイト

Next.js / TypeScript / Tailwind CSS で作成した準備中ページです。

## 起動

```bash
npm install
npm run dev
```

`http://localhost:3000` で確認できます。Vercel では、このフォルダーを Next.js プロジェクトとして接続してください。

## 公開前の設定

Instagram と公式 LINE は共有された URL を設定済みです。URL の変更時は `components/site-header.tsx` または Vercel の環境変数を更新してください。Vercel の本番環境では `NEXT_PUBLIC_SITE_URL=https://kakerunpickle.vercel.app` を設定します。

提供されたロゴ画像は `public/brand/official-logo.jpg` に配置し、準備中ページの背景に使用しています。ヘッダーはブランド名の文字組みです。ヘッダーも画像へ切り替える場合は `NEXT_PUBLIC_BRAND_LOGO_PATH` に画像のパスを設定できます。

ナビゲーションは `components/site-header.tsx` に追加できます。未公開ページへのリンクはまだ設けていません。

