import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function TrainingPage() {
    return (
        <main className="min-h-screen bg-background">
            <Header />
            <section className="pt-40 pb-20 container mx-auto px-4">
                <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-8">TRAINING</h1>
                <p className="text-xl text-gray-300 max-w-2xl mb-12">
                    未経験からプロフェッショナルへ。<br />
                    W.O.JP独自の研修カリキュラムで、あなたの成長を加速させます。
                </p>
            </section>
            <Footer />
        </main>
    );
}
