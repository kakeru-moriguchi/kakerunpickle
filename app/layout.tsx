import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "かけるんピックル | 公式サイト",
  description: "かけるんピックル公式サイトは現在準備中です。",
  applicationName: "かけるんピックル",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "かけるんピックル",
    title: "かけるんピックル | 公式サイト",
    description: "かけるんピックル公式サイトは現在準備中です。",
  },
  twitter: {
    card: "summary_large_image",
    title: "かけるんピックル | 公式サイト",
    description: "かけるんピックル公式サイトは現在準備中です。",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
