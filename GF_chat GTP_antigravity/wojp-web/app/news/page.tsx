"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Section, Container } from "@/components/ui/Section";
import { siteContent } from "@/data/content";
import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function NewsPage() {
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
                            News
                        </motion.h1>
                    </Container>
                </section>

                <Section className="bg-navy-900 min-h-[60vh]">
                    <Container className="max-w-4xl mx-auto">
                        <div className="space-y-4">
                            {siteContent.news.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="group block bg-navy-800 p-6 rounded-xl border border-white/5 hover:border-neon-cyan/30 transition-colors"
                                >
                                    <Link href="#" className="flex flex-col md:flex-row md:items-center gap-4">
                                        <div className="flex items-center gap-4 shrink-0">
                                            <span className="text-gray-400 text-sm font-mono">{item.date}</span>
                                            <span className={`text-xs font-bold px-2 py-1 rounded border ${item.category === 'Press' ? 'border-neon-purple text-neon-purple' :
                                                    item.category === 'Info' ? 'border-neon-blue text-neon-blue' :
                                                        'border-neon-cyan text-neon-cyan'
                                                }`}>
                                                {item.category}
                                            </span>
                                        </div>
                                        <h2 className="text-white font-bold group-hover:text-neon-cyan transition-colors flex-1">
                                            {item.title}
                                        </h2>
                                        <ChevronRight className="text-gray-500 w-5 h-5 group-hover:text-neon-cyan group-hover:translate-x-1 transition-all" />
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </Container>
                </Section>
            </main>
            <Footer />
        </>
    );
}
