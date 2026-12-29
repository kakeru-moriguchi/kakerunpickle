import Link from "next/link";
import { BrandMark } from "./brand-mark";

const socialLinks = [
  { label: "INSTAGRAM", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/larckakeru/" },
  { label: "OFFICIAL LINE", href: process.env.NEXT_PUBLIC_LINE_URL || "https://lin.ee/TWZaIFL" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-header__brand" aria-label="かけるんピックル ホーム">
          <BrandMark />
        </Link>
        {socialLinks.length > 0 && (
          <nav className="site-header__links" aria-label="公式SNS">
            {socialLinks.map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                {label}<span aria-hidden="true" className="external-arrow">↗</span>
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
