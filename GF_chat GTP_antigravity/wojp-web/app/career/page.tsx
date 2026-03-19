"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Section, Container } from "@/components/ui/Section";
import { siteContent } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export default function CareerPage() {
    return (
        <>
            <Header />
            <main className="pt-20">
                <section className="bg-navy-900 py-20 text-center border-b border-white/5">
                    <Container>
                        <motion.h1
                            className="text-4xl md:text-5xl font-bold text-white mb-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            Recruit / Career
                        </motion.h1>
                        <p className="text-xl text-neon-cyan font-medium">
                            {siteContent.career.concept.title}
                        </p>
                    </Container>
                </section>

                {/* Concept */}
                <Section className="bg-navy-900">
                    <Container>
                        <div className="max-w-3xl mx-auto text-center">
                            <p className="text-lg text-gray-300 leading-relaxed mb-12">
                                {siteContent.career.concept.desc}
                            </p>

                            <div className="grid md:grid-cols-3 gap-6">
                                {siteContent.career.training.map((item, index) => (
                                    <div key={index} className="bg-navy-800 p-6 rounded-xl border border-white/5">
                                        <p className="text-neon-purple font-bold">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Container>
                </Section>

                {/* Career Paths */}
                <Section className="bg-navy-800 border-y border-white/5">
                    <Container>
                        <h2 className="text-3xl font-bold text-white mb-12 text-center">Career Path Examples</h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            {siteContent.career.examples?.map((ex, i) => (
                                <div key={i} className="bg-navy-900 p-8 rounded-xl border border-white/5">
                                    <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">
                                        {ex.title}
                                    </h3>
                                    <div className="space-y-6 relative ml-4 border-l border-neon-cyan/20 pl-8">
                                        {ex.timeline.map((t, j) => (
                                            <div key={j} className="relative">
                                                <div className="absolute -left-[37px] top-1.5 w-3 h-3 rounded-full bg-neon-cyan" />
                                                <p className="text-neon-cyan text-sm font-bold mb-1">{t.year}</p>
                                                <p className="text-gray-300">{t.event}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Container>
                </Section>

                {/* FAQ */}
                <Section className="bg-navy-900">
                    <Container>
                        <h2 className="text-3xl font-bold text-white mb-12 text-center">FAQ</h2>
                        <div className="max-w-3xl mx-auto space-y-4">
                            {siteContent.career.faq.map((item, index) => (
                                <FAQItem key={index} q={item.q} a={item.a} />
                            ))}
                        </div>
                    </Container>
                </Section>

                <Section className="bg-navy-900 border-t border-white/10 text-center">
                    <Container>
                        <h2 className="text-2xl font-bold text-white mb-8">まずは話を聞いてみるだけでもOKです。</h2>
                        <Button variant="primary" size="lg" asChild>
                            <a href="/contact">エントリー / 相談する</a>
                        </Button>
                    </Container>
                </Section>
            </main>
            <Footer />
        </>
    );
}

function FAQItem({ q, a }: { q: string; a: string }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="bg-navy-800 rounded-lg border border-white/5 overflow-hidden">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
            >
                <span className="font-bold text-white md:text-lg">{q}</span>
                {isOpen ? <ChevronUp className="text-gray-400" /> : <ChevronDown className="text-gray-400" />}
            </button>
            <motion.div
                initial={false}
                animate={{ height: isOpen ? "auto" : 0 }}
                className="overflow-hidden"
            >
                <div className="p-6 pt-0 text-gray-300 border-t border-white/5 leading-relaxed">
                    <span className="text-neon-cyan font-bold block mb-2">A.</span>
                    {a}
                </div>
            </motion.div>
        </div>
    );
}
