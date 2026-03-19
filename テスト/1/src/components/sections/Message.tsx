"use client";

import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";

const messageText = [
    "綺麗な言葉はいらない。",
    "僕が欲しいのは、",
    "「変わりたい」という",
    "その強烈な衝動だけだ。",
    "",
    "未経験？",
    "関係ない。",
    "過去？",
    "どうでもいい。",
    "",
    "僕自身も、",
    "何者でもない場所から",
    "ここまで這い上がってきた。",
    "",
    "だからこそ、",
    "君の可能性には",
    "誰よりも投資する。",
    "",
    "W.O.JPは、",
    "君が人生をひっくり返すための",
    "最強の踏み台だ。",
    "",
    "さあ、",
    "夢を語れる自信を、",
    "その手で掴み取れ。"
];

export function Message() {
    return (
        <Section id="message" className="bg-background py-32">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-start gap-16">
                    {/* Image Placeholder */}
                    <div className="lg:w-1/2 sticky top-32">
                        <div className="aspect-[4/5] bg-gradient-to-br from-gray-800 to-black rounded-lg overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700">
                            {/* Replace with actual image */}
                            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/20 font-heading text-9xl font-bold opacity-30">
                                CEO
                            </div>
                            <div className="absolute bottom-6 left-6">
                                <p className="text-white font-bold text-xl">代表取締役</p>
                                <p className="text-2xl font-heading font-bold">W.O.JP CEO</p>
                            </div>
                        </div>
                    </div>

                    {/* Text Content */}
                    <div className="lg:w-1/2 space-y-12 pt-20">
                        <div className="mb-16">
                            <h2 className="text-primary font-bold tracking-widest uppercase mb-4">Message</h2>
                            <h3 className="text-3xl font-heading font-bold">代表メッセージ</h3>
                        </div>

                        <div className="space-y-8">
                            {messageText.map((text, i) => (
                                <motion.p
                                    key={i}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ margin: "-100px", once: true }}
                                    transition={{ duration: 0.6, delay: i * 0.05 }} // Staggered slightly but scrolling handles visibility mostly
                                    className={`text-xl md:text-2xl font-medium leading-relaxed ${text === "" ? "h-8" : "text-foreground"}`}
                                >
                                    {text}
                                </motion.p>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}
