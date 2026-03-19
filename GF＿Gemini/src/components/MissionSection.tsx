"use client";

import { motion } from "framer-motion";

export default function MissionSection() {
    return (
        <section id="about" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-1/2 left-0 w-64 h-64 bg-cyan-700/10 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-800/10 rounded-full blur-[100px]" />

            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center gap-16">

                    {/* Text Content */}
                    <motion.div
                        className="md:w-1/2"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-cyan-400 font-bold tracking-widest text-sm mb-4 block">MISSION / CEO MESSAGE</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
                            経歴なんて関係ない。<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">結果で未来を変える。</span>
                        </h2>

                        <div className="space-y-6 text-gray-400 leading-relaxed text-lg">
                            <p>
                                「元職人。26歳。学歴もコネもない。」<br />
                                それでも、情熱と行動だけでここまで来た。
                            </p>
                            <p>
                                W.O.JPは、ただの会社じゃない。<br />
                                「変わりたい」と願うすべての若者に、<br />
                                最強の環境とチャンスを提供する投資機関だ。
                            </p>
                            <p>
                                過去は関係ない。<br />
                                必要なのは、今ここから這い上がる覚悟だけ。
                            </p>
                        </div>

                        <div className="mt-8">
                            <p className="text-white font-bold text-xl">Masato Otani</p>
                            <p className="text-sm text-gray-500">株式会社W.O.JP 代表取締役 CEO</p>
                        </div>
                    </motion.div>

                    {/* Image Placeholder */}
                    <motion.div
                        className="md:w-1/2 w-full"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="relative aspect-[3/4] md:aspect-square rounded-2xl overflow-hidden bg-gray-800 border border-white/10 group">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />

                            {/* Simulated Image Placeholder */}
                            <div className="absolute inset-0 flex items-center justify-center bg-[#1a1a1a]">
                                <span className="text-gray-600 font-bold text-2xl">CEO PHOTO</span>
                            </div>

                            <div className="absolute bottom-6 left-6 z-20">
                                <div className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-lg border border-white/20">
                                    <span className="text-white font-bold">Never Stop Growing</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
