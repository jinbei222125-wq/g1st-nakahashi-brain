"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Section, Container } from "@/components/ui/Section";
import { siteContent } from "@/data/content";
import { motion } from "framer-motion";

export default function AboutPage() {
    return (
        <>
            <Header />
            <main className="pt-20">
                {/* Page Header */}
                <section className="bg-navy-900 py-20 border-b border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-neon-cyan/5 radial-gradient" />
                    <Container className="relative z-10 text-center">
                        <motion.h1
                            className="text-4xl md:text-5xl font-bold text-white mb-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            About W.O.JP
                        </motion.h1>
                        <p className="text-xl text-neon-cyan font-medium">
                            {siteContent.about.philosophy}
                        </p>
                    </Container>
                </section>

                {/* Mission & Vision */}
                <Section className="bg-navy-900">
                    <Container>
                        <div className="grid md:grid-cols-2 gap-16 items-start">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <span className="text-neon-purple font-bold mb-2 block">Mission</span>
                                <h2 className="text-3xl font-bold text-white mb-6">
                                    {siteContent.about.mission.title}
                                </h2>
                                <p className="text-gray-300 leading-relaxed">
                                    {siteContent.about.mission.desc}
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                            >
                                <span className="text-neon-blue font-bold mb-2 block">Vision</span>
                                <h2 className="text-3xl font-bold text-white mb-6">
                                    {siteContent.about.vision.title}
                                </h2>
                                <p className="text-gray-300 leading-relaxed">
                                    {siteContent.about.vision.desc}
                                </p>
                            </motion.div>
                        </div>
                    </Container>
                </Section>

                {/* Values */}
                <Section className="bg-navy-800 border-y border-white/5">
                    <Container>
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-white mb-4">Our Values</h2>
                            <p className="text-gray-400">行動指針</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {siteContent.about.values.map((value, index) => (
                                <motion.div
                                    key={index}
                                    className="bg-navy-900 p-8 rounded-xl border border-white/5"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <div className="w-12 h-12 rounded-full bg-neon-cyan/10 flex items-center justify-center text-neon-cyan font-bold text-xl mb-6">
                                        {index + 1}
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-4">{value.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        {value.desc}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </Container>
                </Section>

                {/* CEO Message */}
                <Section className="bg-navy-900" id="message">
                    <Container>
                        <div className="bg-navy-800 rounded-3xl p-8 md:p-16 border border-white/5">
                            <div className="grid md:grid-cols-2 gap-12 items-center">
                                <div className="order-2 md:order-1">
                                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 leading-tight">
                                        {siteContent.about.message.title}
                                    </h2>
                                    <div className="space-y-6 text-gray-300 leading-relaxed whitespace-pre-line">
                                        {siteContent.about.message.body}
                                    </div>
                                    <div className="mt-8 pt-8 border-t border-white/10">
                                        <p className="font-bold text-white text-lg">大谷 まさと</p>
                                        <p className="text-neon-cyan text-sm">株式会社W.O.JP 代表取締役</p>
                                    </div>
                                </div>
                                <div className="order-1 md:order-2">
                                    <div className="aspect-[3/4] bg-navy-900 rounded-2xl overflow-hidden relative">
                                        {/* Placeholder for CEO Photo */}
                                        <div className="absolute inset-0 flex items-center justify-center bg-gray-800 text-gray-500">
                                            CEO Photo
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Container>
                </Section>
            </main>
            <Footer />
        </>
    );
}
