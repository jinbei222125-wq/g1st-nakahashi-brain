import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function AgencyPage() {
    return (
        <main className="min-h-screen bg-background">
            <Header />
            <section className="pt-40 pb-20 container mx-auto px-4">
                <h1 className="text-5xl md:text-7xl font-heading font-bold text-accent mb-8">RECRUITMENT AGENCY</h1>
                <p className="text-xl text-gray-300 max-w-2xl mb-12">
                    場所も、職種も、制限はない。<br />
                    全国求人×全職種×未経験特化のキャリア支援。
                </p>
                <div className="h-64 bg-white/5 rounded-xl p-8 border border-white/10">
                    <h3 className="text-2xl font-bold mb-4">Career Support</h3>
                    <p className="text-gray-400">専任のキャリアアドバイザーが、あなたの5年後、10年後を見据えた提案を行います。</p>
                </div>
            </section>
            <Footer />
        </main>
    );
}
