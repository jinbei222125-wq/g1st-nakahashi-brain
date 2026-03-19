import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function PrivacyPage() {
    return (
        <main className="min-h-screen bg-background">
            <Header />
            <section className="pt-40 pb-20 container mx-auto px-4">
                <h1 className="text-4xl font-heading font-bold text-white mb-8">PRIVACY POLICY</h1>
                <p className="text-gray-400">プライバシーポリシーの全文がここに入ります。</p>
            </section>
            <Footer />
        </main>
    );
}
