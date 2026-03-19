"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Section, Container } from "@/components/ui/Section";
import { siteContent } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Quote } from "lucide-react";
import { useRef } from "react";

// "Heavy" easing for a more solid, sophisticated feel
const heavyEase = [0.22, 1, 0.36, 1] as const;

const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 1.2,
            ease: heavyEase
        }
    }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.3
        }
    }
};

export default function StoryPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <>
            <Header />
            <main className="pt-20 bg-navy-950 min-h-screen">
                {/* Hero Section */}
                <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
                    {/* Atmospheric Background */}
                    <div className="absolute inset-0 bg-navy-900">
                        <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-navy-800 to-navy-900 opacity-80" />
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-navy-700/30 via-navy-900/0 to-navy-900/0" />
                        <div className="absolute w-full h-[1px] top-1/3 left-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                        <div className="absolute w-[1px] h-full top-0 left-1/3 bg-gradient-to-b from-transparent via-white/5 to-transparent" />
                    </div>

                    <Container className="relative z-10 text-center max-w-5xl mx-auto px-6">
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={staggerContainer}
                        >
                            <motion.div variants={fadeInUp} className="overflow-hidden mb-8">
                                <span className="inline-block px-4 py-2 rounded-full border border-neon-cyan/20 text-neon-cyan/90 text-sm tracking-widest uppercase bg-navy-900/80 backdrop-blur-md shadow-[0_0_20px_-10px_var(--color-neon-cyan)]">
                                    Representative Story
                                </span>
                            </motion.div>

                            <motion.h1
                                className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-10 leading-tight tracking-wide"
                                variants={fadeInUp}
                            >
                                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/70">
                                    {siteContent.interview.title}
                                </span>
                            </motion.h1>

                            <motion.div
                                className="w-24 h-1 bg-gradient-to-r from-neon-cyan/0 via-neon-cyan to-neon-cyan/0 mx-auto opacity-50"
                                initial={{ scaleX: 0, opacity: 0 }}
                                animate={{ scaleX: 1, opacity: 0.5 }}
                                transition={{ duration: 1.5, delay: 0.8, ease: heavyEase }}
                            />
                        </motion.div>
                    </Container>
                </section>

                <Section className="relative pt-20 pb-40" ref={containerRef}>
                    <Container className="max-w-4xl mx-auto relative">
                        {/* Timeline Line */}
                        <div className="absolute left-[19px] md:left-[39px] top-4 bottom-0 w-[2px] bg-white/5">
                            <motion.div
                                className="absolute top-0 left-0 w-full bg-gradient-to-b from-neon-cyan via-neon-purple to-neon-blue origin-top"
                                style={{ height: "100%", scaleY }}
                            />
                        </div>

                        <div className="space-y-32">
                            {siteContent.interview.chapters.map((chapter, index) => (
                                <ChapterItem key={index} chapter={chapter} index={index} />
                            ))}
                        </div>

                        <motion.div
                            className="relative mt-40 mx-4 md:mx-12"
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-10%" }}
                            transition={{ duration: 1, ease: heavyEase }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan/5 via-neon-purple/5 to-neon-blue/5 blur-3xl opacity-30" />
                            <div className="bg-navy-800/40 backdrop-blur-xl rounded-none border-l-4 border-neon-cyan p-10 md:p-16 relative overflow-hidden group hover:bg-navy-800/50 transition-colors duration-500">
                                <div className="absolute top-0 right-0 p-8 opacity-10 transition-opacity duration-500 group-hover:opacity-20">
                                    <Quote className="w-24 h-24 text-white" />
                                </div>

                                <blockquote className="relative z-10">
                                    <p className="text-2xl md:text-3xl font-bold text-white mb-10 leading-relaxed tracking-wide font-sans">
                                        「人生はいつだってひっくり返せる。<br />
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                                            必要なのは、ほんの少しの勇気と、環境だけ。
                                        </span>」
                                    </p>
                                    <footer className="mt-8">
                                        <Button
                                            variant="primary"
                                            size="lg"
                                            className="w-full md:w-auto text-lg px-8 py-6 bg-neon-cyan/10 hover:bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/50 hover:border-neon-cyan transition-all duration-300 shadow-[0_0_30px_-10px_var(--color-neon-cyan)] hover:shadow-[0_0_50px_-10px_var(--color-neon-cyan)]"
                                            asChild
                                        >
                                            <a href="/contact">代表の想いにエントリーする</a>
                                        </Button>
                                    </footer>
                                </blockquote>
                            </div>
                        </motion.div>
                    </Container>
                </Section>
            </main>
            <Footer />
        </>
    );
}

function ChapterItem({ chapter, index }: { chapter: any, index: number }) {
    return (
        <motion.div
            className="relative pl-12 md:pl-24"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.8, ease: heavyEase }}
        >
            {/* Timeline Dot */}
            <div className="absolute left-0 md:left-5 top-2 w-[40px] h-[40px] flex items-center justify-center">
                <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
                    className="w-4 h-4 rounded-full bg-navy-900 border-2 border-neon-cyan shadow-[0_0_15px_var(--color-neon-cyan)] z-10"
                />
            </div>

            <div className="relative">
                <motion.h2
                    className="text-3xl md:text-4xl font-bold text-white mb-8 tracking-wide flex items-center gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1, duration: 0.8 }}
                >
                    <span className="text-neon-cyan/50 text-base md:text-lg font-mono">0{index + 1}</span>
                    {chapter.title}
                </motion.h2>

                <div className="space-y-6 text-lg md:text-xl text-gray-300 leading-loose tracking-wide font-light">
                    {chapter.content.split('。').map((sentence: string, i: number) => (
                        sentence && (
                            <motion.p
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 + (i * 0.05), duration: 0.8 }}
                            >
                                {sentence}。
                            </motion.p>
                        )
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
