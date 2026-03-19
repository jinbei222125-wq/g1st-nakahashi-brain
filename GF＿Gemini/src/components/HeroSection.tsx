"use client";

import { motion } from "framer-motion";
import ParticleBackground from "./ParticleBackground";

export default function HeroSection() {
    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-background">
            {/* Background Layer */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-[#0a0a0a] z-0" />
            <ParticleBackground />

            {/* Spotlights */}
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-cyan-500/10 blur-[120px] rounded-full animate-pulse" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-magenta-500/10 blur-[120px] rounded-full animate-pulse delay-1000" />

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-block px-4 py-1 mb-6 border border-cyan-500/50 rounded-full bg-cyan-900/10 backdrop-blur-sm">
                        <span className="text-cyan-400 text-sm font-bold tracking-widest">NEXT GENERATION CAREER</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tighter mb-6 leading-[1.1]">
                        <span className="block mb-2">夢を語れる</span>
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 text-glow-cyan">
                            自信を、その手に。
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
                        未経験を、最強の武器へ。<br className="md:hidden" />あなたのポテンシャルに全力で投資する。<br />
                        W.O.JPは、若手の「挑戦」を加速させる<br className="md:hidden" />クリエイティブ＆テックカンパニー。
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                        <motion.a
                            href="#entry"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full md:w-auto px-8 py-4 bg-white text-black font-bold text-lg rounded-full hover:bg-cyan-50 hover:shadow-[0_0_30px_rgba(0,255,255,0.4)] transition-all duration-300"
                        >
                            ENTRY NOW
                        </motion.a>
                        <motion.a
                            href="#about"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full md:w-auto px-8 py-4 border border-white/20 text-white font-medium text-lg rounded-full hover:bg-white/10 transition-all duration-300"
                        >
                            VIEW MORE
                        </motion.a>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 flex flex-col items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
            >
                <span className="text-xs tracking-widest">SCROLL</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-cyan-500 to-transparent" />
            </motion.div>
        </section>
    );
}
