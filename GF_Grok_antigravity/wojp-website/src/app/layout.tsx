import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { ScrollEffects } from "./ScrollEffects";

export const metadata: Metadata = {
  title: "株式会社W.O.JP | 未経験からの挑戦を、最強の武器に。",
  description:
    "株式会社W.O.JPのコーポレートサイト。未経験20代に特化し、Creative・ITエンジニアリング・Recruitmentの3事業で「未経験からの挑戦」を投資・育成する企業です。",
};

const NAV_LINKS = [
  { href: "/", label: "トップ" },
  { href: "/creative", label: "Creative事業" },
  { href: "/engineering", label: "IT Engineering事業" },
  { href: "/recruitment", label: "Recruitment事業" },
  { href: "/company", label: "会社情報" },
  { href: "/message", label: "代表メッセージ" },
  { href: "/recruit", label: "採用情報" },
  { href: "/contact", label: "お問い合わせ" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        <div className="wojp-root">
          <ScrollEffects />
          <header className="wojp-header">
            <div className="wojp-header-inner">
              <Link href="/" className="wojp-logo">
                <span className="wojp-logo-mark">W.O.JP</span>
                <span className="wojp-logo-sub">未経験からの挑戦を、最強の武器に。</span>
              </Link>
              <nav className="wojp-nav">
                {NAV_LINKS.map((link) => (
                  <Link key={link.href} href={link.href} className="wojp-nav-link">
                    {link.label}
                  </Link>
                ))}
              </nav>
              <Link href="/recruit" className="wojp-header-cta">
                未経験から応募する
              </Link>
            </div>
          </header>

          <main className="wojp-main">{children}</main>

          <footer className="wojp-footer">
            <div className="wojp-footer-inner">
              <div className="wojp-footer-company">
                <div className="wojp-footer-logo">株式会社W.O.JP</div>
                <p className="wojp-footer-text">
                  未経験20代に投資し、「挑戦」をキャリアのスタートラインに変える会社です。
                </p>
                <p className="wojp-footer-text">
                  本社：東京都新宿区 / 拠点：TOKYO渋谷・OSAKA LINKS UMEDA・NAGOYAセントラルタワーズ・
                  FUKUOKA WeWork大名・SENDAIイーストゲート
                </p>
              </div>
              <div className="wojp-footer-links">
                <div>
                  <h4 className="wojp-footer-heading">SNS</h4>
                  <ul className="wojp-footer-list">
                    <li>Twitter(X)</li>
                    <li>Instagram</li>
                    <li>YouTube</li>
                  </ul>
                </div>
                <div>
                  <h4 className="wojp-footer-heading">Links</h4>
                  <ul className="wojp-footer-list">
                    <li>
                      <Link href="/company">会社概要</Link>
                    </li>
                    <li>
                      <Link href="/recruit">採用情報</Link>
                    </li>
                    <li>
                      <Link href="/contact">お問い合わせ</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="wojp-footer-bottom">
              <small>© {new Date().getFullYear()} W.O.JP Inc. All Rights Reserved.</small>
            </div>
          </footer>

          <Link href="/recruit" className="wojp-floating-cta">
            未経験から応募する
          </Link>
        </div>
      </body>
    </html>
  );
}
