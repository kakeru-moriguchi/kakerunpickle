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

公式ロゴの元データを受け取ったら `public/brand/logo.svg` に配置し、`NEXT_PUBLIC_BRAND_LOGO_PATH=/brand/logo.svg` を設定してください。現時点のヘッダーはブランド名の文字組みです。

ナビゲーションは `components/site-header.tsx` に追加できます。未公開ページへのリンクはまだ設けていません。
