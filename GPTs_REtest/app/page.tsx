import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Header />
      <Hero />

      {/* Temporary placeholder for content to scroll */}
      <section className="py-32 container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-16 font-heading">SERVICE</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Creative", color: "from-primary/20" },
            { title: "Engineering", color: "from-secondary/20" },
            { title: "Agency", color: "from-accent/20" }
          ].map((s) => (
            <div key={s.title} className={`h-[400px] border border-white/10 rounded-xl p-8 bg-gradient-to-b ${s.color} to-transparent backdrop-blur-sm hover:scale-[1.02] transition-transform duration-300`}>
              <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
              <p className="text-gray-400">Description of {s.title}...</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
