import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import MissionSection from "@/components/MissionSection";
import ServiceSection from "@/components/ServiceSection";
import ValuesSection from "@/components/ValuesSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-cyan-500/30 selection:text-cyan-100">
      <Header />
      <HeroSection />
      <MissionSection />
      <ServiceSection />
      <ValuesSection />

      {/* Entry CTA Section (Bottom) */}
      <section id="entry" className="py-24 bg-gradient-to-t from-cyan-900/20 to-black text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-1/2 h-full bg-cyan-500/5 blur-[120px]" />

        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-8">
            さあ、<br className="md:hidden" />未来を変える一歩を。
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            過去は関係ない。必要なのは「変わりたい」気持ちだけ。
          </p>
          <a
            href="#"
            className="inline-block px-12 py-5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xl rounded-full hover:shadow-[0_0_40px_rgba(0,255,255,0.6)] hover:scale-105 transition-all duration-300"
          >
            ENTRY / 採用エントリー
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
