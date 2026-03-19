"use client";

import { Section, Container } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import Link from "next/link";
import { MessageCircle, Mail } from "lucide-react";

export function FinalCTA() {
    return (
        <Section className="bg-navy-900 py-24 md:py-32" id="cta">
            <Container className="text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
                        必要なのは<br className="md:hidden" />
                        <span className="text-neon-cyan">「変わりたい」</span>という<br className="md:hidden" />
                        気持ちだけ。
                    </h2>
                    <p className="text-gray-400 mb-12 text-lg">
                        まずは気軽に相談してください。今の不安も、将来の夢も、全て受け止めます。
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button variant="primary" size="lg" className="w-full sm:w-auto min-w-[240px] h-14 text-lg" asChild>
                            <Link href="/contact" className="flex items-center gap-2">
                                <Mail className="w-5 h-5" />
                                エントリーフォームへ
                            </Link>
                        </Button>
                        <Button variant="neon" size="lg" className="w-full sm:w-auto min-w-[240px] h-14 text-lg" asChild>
                            {/* Dummy Link for LINE */}
                            <Link href="#" className="flex items-center gap-2">
                                <MessageCircle className="w-5 h-5" />
                                LINEで気軽に相談する
                            </Link>
                        </Button>
                    </div>
                </motion.div>
            </Container>
        </Section>
    );
}
