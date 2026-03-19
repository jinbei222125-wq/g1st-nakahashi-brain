"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Section, Container } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { siteContent } from "@/data/content";
import { motion } from "framer-motion";
import { Gamepad2, Monitor, Users, CheckCircle } from "lucide-react";

export default function BusinessPage() {
    const services = [
        {
            id: "creative",
            key: "creative" as const,
            icon: Gamepad2,
            color: "text-neon-purple",
            bg: "bg-neon-purple/10",
            content: siteContent.business.creative,
        },
        {
            id: "engineering",
            key: "engineering" as const,
            icon: Monitor,
            color: "text-neon-cyan",
            bg: "bg-neon-cyan/10",
            content: siteContent.business.engineering,
        },
        {
            id: "agency",
            key: "agency" as const,
            icon: Users,
            color: "text-neon-blue",
            bg: "bg-neon-blue/10",
            content: siteContent.business.agency,
        },
    ];

    return (
        <>
            <Header />
            <main className="pt-20">
                <section className="bg-navy-900 py-20 text-center">
                    <Container>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-5xl font-bold text-white mb-6"
                        >
                            Our Business
                        </motion.h1>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            未経験からプロフェッショナルへ。あなたの可能性を最大化する3つの事業領域。
                        </p>
                    </Container>
                </section>

                {services.map((service, index) => {
                    const isEven = index % 2 === 0;
                    return (
                        <Section
                            key={service.id}
                            id={service.id}
                            className={`border-t border-white/5 ${isEven ? "bg-navy-900" : "bg-navy-800"}`}
                        >
                            <Container>
                                <div className={`flex flex-col md:flex-row gap-12 items-start ${!isEven && "md:flex-row-reverse"}`}>
                                    <motion.div
                                        className="flex-1"
                                        initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                    >
                                        <div className={`inline-flex p-3 rounded-lg mb-6 ${service.bg} ${service.color}`}>
                                            <service.icon size={32} />
                                        </div>
                                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                                            {service.content.title}
                                        </h2>
                                        <p className={`text-xl font-bold mb-6 ${service.color}`}>
                                            {service.content.detailMatch?.copy}
                                        </p>
                                        <p className="text-gray-300 leading-relaxed mb-8">
                                            {service.content.detailMatch?.overview}
                                        </p>

                                        {/* Examples / Features List */}
                                        <div className="bg-black/20 rounded-xl p-6 mb-8">
                                            <h3 className="font-bold text-white mb-4">
                                                {service.key === 'agency' ? 'Features' : 'Project Examples'}
                                            </h3>
                                            <ul className="space-y-3">
                                                {(service.key === 'agency'
                                                    ? service.content.detailMatch?.features
                                                    : service.content.detailMatch?.examples
                                                )?.map((item: string, i: number) => (
                                                    <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                                                        <CheckCircle className={`w-5 h-5 flex-shrink-0 ${service.color}`} />
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Target Audience */}
                                        {service.key !== 'agency' && (
                                            <div className="mb-8">
                                                <h3 className="font-bold text-white mb-3">こんな人におすすめ</h3>
                                                <ul className="list-disc list-inside text-gray-400 space-y-1 ml-2">
                                                    {service.content.detailMatch?.target?.map((t: string, i: number) => (
                                                        <li key={i}>{t}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}

                                        {/* Transformation/Growth only for non-agency */}
                                        {service.key !== 'agency' && (
                                            <div className="p-4 border-l-4 border-neon-cyan bg-neon-cyan/5">
                                                <p className="text-white font-bold mb-1">Career Path</p>
                                                <p className="text-sm text-gray-300">
                                                    {service.content.detailMatch?.growth}
                                                </p>
                                            </div>
                                        )}

                                    </motion.div>

                                    {/* Image Placeholder */}
                                    <motion.div
                                        className="w-full md:w-1/2 aspect-video bg-navy-700 rounded-xl border border-white/5 flex items-center justify-center relative overflow-hidden group"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                    >
                                        <div className={`absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity ${service.bg}`} />
                                        <p className="text-gray-500 relative z-10 font-bold">Image Area: {service.content.title}</p>
                                    </motion.div>
                                </div>
                            </Container>
                        </Section>
                    );
                })}

                <Section className="bg-navy-900 border-t border-white/10 text-center">
                    <Container>
                        <h2 className="text-2xl font-bold text-white mb-8">まずはあなたの可能性を探してみませんか？</h2>
                        <Button variant="primary" size="lg" asChild>
                            <a href="/contact">無料キャリア相談に申し込む</a>
                        </Button>
                    </Container>
                </Section>
            </main>
            <Footer />
        </>
    );
}
