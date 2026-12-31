import Link from "next/link";
import { BrandMark } from "./brand-mark";

const socialLinks = [
  { label: "INSTAGRAM", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/larckakeru/" },
  { label: "OFFICIAL LINE", href: process.env.NEXT_PUBLIC_LINE_URL || "https://lin.ee/TWZaIFL" },
];

const menuItems = ["Home", "Sponsors", "profile", "News", "shop", "Links"];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-header__brand" aria-label="かけるんピックル ホーム">
          <BrandMark />
        </Link>
        <nav className="site-header__nav" aria-label="メインメニュー">
          {menuItems.map((item) => item === "Home" ? (
            <Link key={item} href="/" aria-current="page">{item}</Link>
          ) : (
            <span key={item}>{item}</span>
          ))}
        </nav>
        <details className="site-header__menu">
          <summary aria-label="メニューを開く"><span /><span /><span /></summary>
          <nav className="site-header__menu-panel" aria-label="メニュー">
            {menuItems.map((item) => item === "Home" ? (
              <Link key={item} href="/" aria-current="page">{item}</Link>
            ) : (
              <span key={item} className="site-header__menu-pending">{item}</span>
            ))}
          </nav>
        </details>
      </div>
      <nav className="site-header__social-bar" aria-label="公式SNS">
        {socialLinks.map(({ label, href }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
        ))}
      </nav>
    </header>
  );
}
