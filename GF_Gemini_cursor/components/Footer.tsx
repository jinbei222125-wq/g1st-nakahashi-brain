"use client";

import Link from "next/link";

export default function Footer() {
  const footerLinks = {
    about: [
      { label: "会社概要", href: "#company" },
      { label: "代表メッセージ", href: "#about" },
      { label: "企業理念", href: "#company" },
    ],
    service: [
      { label: "Creative Solution", href: "#service" },
      { label: "IT Engineering", href: "#service" },
      { label: "Recruitment Agency", href: "#service" },
    ],
    recruit: [
      { label: "採用情報", href: "#recruit" },
      { label: "エントリー", href: "#entry" },
      { label: "よくある質問", href: "#faq" },
    ],
    company: [
      { label: "ニュース", href: "#news" },
      { label: "お問い合わせ", href: "#contact" },
      { label: "プライバシーポリシー", href: "#privacy" },
    ],
  };

  return (
    <footer className="bg-dark-surface border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-white font-bold mb-4">ABOUT</h3>
            <ul className="space-y-2">
              {footerLinks.about.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-neon-cyan transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service */}
          <div>
            <h3 className="text-white font-bold mb-4">SERVICE</h3>
            <ul className="space-y-2">
              {footerLinks.service.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-neon-cyan transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Recruit */}
          <div>
            <h3 className="text-white font-bold mb-4">RECRUIT</h3>
            <ul className="space-y-2">
              {footerLinks.recruit.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-neon-cyan transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-bold mb-4">COMPANY</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-neon-cyan transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Address & Copyright */}
        <div className="border-t border-gray-800 pt-8">
          <div className="mb-4">
            <p className="text-white font-bold text-lg mb-2">株式会社W.O.JP</p>
            <p className="text-gray-400 text-sm">
              〒160-0022
              <br />
              東京都新宿区新宿3-XX-XX
              <br />
              新宿ビル X階
            </p>
          </div>
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} 株式会社W.O.JP. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}


