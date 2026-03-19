"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export const Hero = () => {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-background">
            {/* Background Ambience */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] animate-pulse rounded-full mix-blend-screen" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-secondary/20 blur-[120px] animate-pulse rounded-full mix-blend-screen" style={{ animationDelay: "2s" }} />
                <div className="absolute top-[40%] left-[40%] w-[30%] h-[30%] bg-accent/10 blur-[100px] animate-pulse rounded-full mix-blend-screen" style={{ animationDelay: "4s" }} />
                {/* Noise overlay */}
                <div className="absolute inset-0 opacity-[0.03] bg-[url('/noise.svg')] pointer-events-none" />
            </div>

            <div className="container relative z-10 px-4 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-8"
                >
                    <span className="inline-block py-1 px-3 border border-primary/30 rounded-full text-primary text-sm font-bold tracking-widest uppercase mb-6 bg-primary/5 backdrop-blur-sm">
                        Recruitment 2026
                    </span>

                    <h1 className="font-heading text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-tight text-white mb-6">
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-400">
                            UNEXPERIENCED
                        </span>
                        <span className="block text-5xl md:text-7xl lg:text-8xl mt-2">
                            TO <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">STRONGEST.</span>
                        </span>
                    </h1>

                    <p className="text-lg md:text-2xl text-gray-300 font-bold tracking-wider mb-10 max-w-2xl mx-auto">
                        「未経験」を、最強の武器へ。<br />
                        その熱意に、私たちが投資する。
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                >
                    <Button size="lg" variant="primary" className="text-xl px-12 py-8 rounded-full">
                        VIEW OPEN POSITIONS
                    </Button>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
            >
                <span className="text-xs tracking-[0.2em] uppercase">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-gray-500 to-transparent" />
            </motion.div>
        </section>
    );
};
