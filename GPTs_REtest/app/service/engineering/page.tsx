import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function EngineeringPage() {
    return (
        <main className="min-h-screen bg-background">
            <Header />
            <section className="pt-40 pb-20 container mx-auto px-4">
                <h1 className="text-5xl md:text-7xl font-heading font-bold text-secondary mb-8">IT ENGINEERING</h1>
                <p className="text-xl text-gray-300 max-w-2xl mb-12">
                    未経験から、日本の技術力を支えるエンジニアへ。<br />
                    開発、インフラ、モバイル。あなたの適正に合わせたキャリアパス。
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="h-64 bg-white/5 rounded-xl p-8 border border-white/10">
                        <h3 className="text-2xl font-bold mb-4">Web Development</h3>
                        <p className="text-gray-400">Java, PHP, Python, Rubyを用いたシステム開発。</p>
                    </div>
                    <div className="h-64 bg-white/5 rounded-xl p-8 border border-white/10">
                        <h3 className="text-2xl font-bold mb-4">Infrastructure</h3>
                        <p className="text-gray-400">AWS, Azure, Linuxサーバーの設計・構築・運用。</p>
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
