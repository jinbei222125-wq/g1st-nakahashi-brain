"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Section, Container } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { siteContent } from "@/data/content";
import { motion } from "framer-motion";
import { Mail, MessageCircle } from "lucide-react";

export default function ContactPage() {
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
                            Entry / Contact
                        </motion.h1>
                        <p className="text-xl text-gray-400 font-medium max-w-2xl mx-auto">
                            {siteContent.contact.title}
                        </p>
                    </Container>
                </section>

                <Section className="bg-navy-900">
                    <Container className="max-w-2xl mx-auto">
                        <motion.div
                            className="bg-navy-800 p-8 rounded-xl border border-white/5 mb-12 text-center"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <h2 className="text-xl font-bold text-white mb-4">
                                まずは気軽に相談してください
                            </h2>
                            <p className="text-gray-300 leading-relaxed mb-8">
                                {siteContent.contact.sub}
                            </p>
                            <div className="p-4 bg-neon-cyan/5 border border-neon-cyan/20 rounded-lg text-neon-cyan text-sm font-bold">
                                {siteContent.contact.message}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <form className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-white">Full Name</label>
                                        <input type="text" className="w-full h-12 px-4 bg-navy-900 border border-white/10 rounded-lg text-white focus:border-neon-cyan focus:outline-none transition-colors" placeholder="山田 太郎" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-white">Email</label>
                                        <input type="email" className="w-full h-12 px-4 bg-navy-900 border border-white/10 rounded-lg text-white focus:border-neon-cyan focus:outline-none transition-colors" placeholder="email@example.com" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-white">Subject</label>
                                    <select className="w-full h-12 px-4 bg-navy-900 border border-white/10 rounded-lg text-white focus:border-neon-cyan focus:outline-none transition-colors">
                                        <option>キャリア相談がしたい</option>
                                        <option>中途採用に応募したい</option>
                                        <option>事業について質問がある</option>
                                        <option>その他</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-white">Message</label>
                                    <textarea className="w-full h-40 p-4 bg-navy-900 border border-white/10 rounded-lg text-white focus:border-neon-cyan focus:outline-none transition-colors resize-none" placeholder="現在、未経験ですが..." />
                                </div>

                                <Button variant="primary" size="lg" className="w-full h-14 text-lg">
                                    送信する
                                </Button>
                            </form>
                        </motion.div>

                        <motion.div
                            className="mt-16 text-center"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                        >
                            <p className="text-gray-400 mb-6">LINEでも相談を受け付けています</p>
                            <Button variant="neon" className="gap-2">
                                <MessageCircle className="w-5 h-5" />
                                公式LINEを友だち追加
                            </Button>
                        </motion.div>
                    </Container>
                </Section>
            </main>
            <Footer />
        </>
    );
}
