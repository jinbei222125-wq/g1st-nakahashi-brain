"use client";

import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";

export function MVV() {
    return (
        <Section className="bg-gradient-to-b from-black to-zinc-900 py-32">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="grid md:grid-cols-2 gap-16 items-center">

                    {/* Main Circle / Diagram */}
                    <div className="relative aspect-square flex items-center justify-center">
                        {/* Simple CSS animation for "Pulse" */}
                        <div className="absolute inset-0 bg-primary/5 rounded-full animate-pulse blur-3xl" />
                        <div className="relative z-10 text-center space-y-4">
                            <h2 className="text-7xl md:text-8xl font-heading font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                                MVV
                            </h2>
                            <p className="text-lg text-muted-foreground tracking-widest">PHILOSOPHY</p>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="space-y-16">
                        <div className="space-y-4 border-l-4 border-primary pl-6 hover:bg-white/5 p-4 rounded-r-lg transition-colors">
                            <span className="text-primary font-bold tracking-widest">Mission</span>
                            <h3 className="text-3xl md:text-4xl font-bold">未経験を、<br />最強の武器へ。</h3>
                            <p className="text-muted-foreground">
                                経験がないことは、弱点ではない。<br />
                                何色にも染まっていない「純粋な可能性」だ。
                            </p>
                        </div>

                        <div className="space-y-4 border-l-4 border-secondary pl-6 hover:bg-white/5 p-4 rounded-r-lg transition-colors">
                            <span className="text-secondary font-bold tracking-widest">Vision</span>
                            <h3 className="text-3xl md:text-4xl font-bold">挑戦者のための<br />投資家</h3>
                            <p className="text-muted-foreground">
                                私たちはただの企業ではない。<br />
                                あなたの人生に「賭ける」パートナーだ。
                            </p>
                        </div>

                        <div className="space-y-4 border-l-4 border-accent pl-6 hover:bg-white/5 p-4 rounded-r-lg transition-colors">
                            <span className="text-accent font-bold tracking-widest">Values</span>
                            <ul className="space-y-2">
                                <li className="text-xl font-bold flex items-center gap-3">
                                    <span className="w-2 h-2 rounded-full bg-accent" />
                                    夢を語れる自信
                                </li>
                                <li className="text-xl font-bold flex items-center gap-3">
                                    <span className="w-2 h-2 rounded-full bg-accent" />
                                    未来に投資
                                </li>
                                <li className="text-xl font-bold flex items-center gap-3">
                                    <span className="w-2 h-2 rounded-full bg-accent" />
                                    スピードとリスペクト
                                </li>
                            </ul>
                        </div>
                    </div>

                </div>
            </div>
        </Section>
    );
}
