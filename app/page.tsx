import Image from "next/image";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="coming-soon" id="main-content">
        <div className="coming-soon__art" aria-hidden="true">
          <Image src="/brand/official-logo.jpg" alt="" width={1254} height={1254} priority />
        </div>
        <div className="coming-soon__inner">
          <h1>COMING SOON.</h1>
          <p>かけるんピックル公式サイトは現在準備中です。</p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
