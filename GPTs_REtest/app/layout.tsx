import type { Metadata } from "next";
import { Noto_Sans_JP, Oswald } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-noto-sans-jp",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
});

export const metadata: Metadata = {
  title: "W.O.JP | 未経験を、最強の武器へ。",
  description: "ゲーム・Web・ITエンジニアへの未経験転職ならW.O.JP。あなたの「挑戦」に投資します。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.variable} ${oswald.variable} antialiased bg-background text-foreground`}>
        {children}
      </body>
    </html>
  );
}
