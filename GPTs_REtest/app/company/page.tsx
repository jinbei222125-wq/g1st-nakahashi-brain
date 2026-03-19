import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function CompanyPage() {
    return (
        <main className="min-h-screen bg-background">
            <Header />
            <section className="pt-40 pb-20 container mx-auto px-4">
                <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-8">COMPANY</h1>
                <p className="text-xl text-gray-300 max-w-2xl mb-12">
                    拠点一覧。東京、大阪、名古屋、福岡、仙台。<br />
                    日本全国で、あなたの挑戦をお待ちしています。
                </p>
            </section>
            <Footer />
        </main>
    );
}
