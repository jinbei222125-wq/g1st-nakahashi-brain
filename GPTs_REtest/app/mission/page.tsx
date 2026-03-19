import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function MissionPage() {
    return (
        <main className="min-h-screen bg-background">
            <Header />
            <section className="pt-40 pb-20 container mx-auto px-4">
                <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-8">MISSION / VISION</h1>
                <div className="max-w-4xl">
                    <h2 className="text-3xl font-bold mb-6 text-primary">『未経験』を、最強の武器へ。</h2>
                    <p className="text-xl text-gray-300 mb-12 leading-relaxed">
                        私たちは、過去の経歴で人を判断しません。<br />
                        どうなりたいか、その未来への熱量に投資します。<br />
                        夢を語れる自信を、その手に掴み取るまで、私たちは伴走し続けます。
                    </p>
                </div>
            </section>
            <Footer />
        </main>
    );
}
