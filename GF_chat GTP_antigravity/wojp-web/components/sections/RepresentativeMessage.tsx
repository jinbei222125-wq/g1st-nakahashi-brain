"use client";

import { Section, Container } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { siteContent } from "@/data/content";
import { motion } from "framer-motion";
import Link from "next/link";
import { Quote } from "lucide-react";

export function RepresentativeMessage() {
    return (
        <Section className="bg-navy-800 border-y border-white/5" id="message">
            <Container>
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="bg-navy-900 rounded-2xl p-8 md:p-12 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 md:w-1/3 h-full bg-gradient-to-l from-neon-purple/10 to-transparent" />

                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-16">
                        <div className="flex-1">
                            <Quote className="text-neon-cyan mb-6 w-10 h-10" />
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 leading-tight">
                                「私も、最初は何も持っていなかった。」
                            </h2>
                            <p className="text-gray-300 mb-8 leading-relaxed">
                                大学中退、職人、営業…。遠回りしたからこそ伝えられる、<br className="hidden md:block" />
                                代表・大谷まさとからのメッセージ。
                            </p>
                            <Button variant="neon" size="lg" asChild>
                                <Link href="/about#message">
                                    代表メッセージを読む
                                </Link>
                            </Button>
                        </div>
                        <div className="w-full md:w-1/3 aspect-square bg-navy-800 rounded-xl border border-white/5 flex items-center justify-center">
                            {/* Placeholder for CEO Image */}
                            <div className="text-center">
                                <div className="w-24 h-24 bg-gray-700 rounded-full mx-auto mb-4" />
                                <p className="text-gray-500 text-sm">CEO Image Placeholder</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </Container>
        </Section>
    );
}
