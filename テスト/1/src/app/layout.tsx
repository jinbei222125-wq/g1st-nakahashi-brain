import type { Metadata } from "next";
import { Inter, Outfit, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "W.O.JP | 未経験から、人生をひっくり返す場所。",
  description: "未経験20代のためのキャリア支援。夢を語れる自信を、その手に。株式会社W.O.JPのコーポレート・採用サイト。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={cn(
          inter.variable,
          outfit.variable,
          notoSansJP.variable,
          "antialiased bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground"
        )}
      >
        <Header />
        <main className="min-h-screen flex flex-col relative overflow-hidden">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
