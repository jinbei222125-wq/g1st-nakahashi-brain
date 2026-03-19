import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function CreativePage() {
    return (
        <main className="min-h-screen bg-background">
            <Header />
            <section className="pt-40 pb-20 container mx-auto px-4">
                <h1 className="text-5xl md:text-7xl font-heading font-bold text-primary mb-8">CREATIVE SOLUTION</h1>
                <p className="text-xl text-gray-300 max-w-2xl mb-12">
                    「好き」を仕事にする、最初の扉。<br />
                    ゲーム・アニメ・Webなど、クリエイティブ領域でのプロフェッショナルを目指すあなたへ。
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="h-64 bg-white/5 rounded-xl p-8 border border-white/10">
                        <h3 className="text-2xl font-bold mb-4">Game / Anime</h3>
                        <p className="text-gray-400">QA、デバッグから始まり、制作進行やモデリングへ。</p>
                    </div>
                    <div className="h-64 bg-white/5 rounded-xl p-8 border border-white/10">
                        <h3 className="text-2xl font-bold mb-4">Web / Design</h3>
                        <p className="text-gray-400">LP制作、バナーデザイン、UI/UXデザイン支援。</p>
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
