"use client";

import { motion } from "framer-motion";
import { Palette, Terminal, Users } from "lucide-react";

const services = [
    {
        title: "Creative Solution",
        subtitle: "『好き』を仕事にする、最初の扉。",
        description: "Webデザイン、動画編集、VTuberモデリングなど。未経験からクリエイターを目指すための実践的カリキュラムと実案件を提供。",
        icon: Palette,
        color: "from-pink-500 to-rose-500",
        glow: "group-hover:shadow-[0_0_30px_rgba(236,72,153,0.3)]",
        border: "group-hover:border-pink-500/50"
    },
    {
        title: "IT Engineering",
        subtitle: "日本の技術力を支えるエンジニアへ。",
        description: "インフラ、開発、DX支援。基礎からの研修と資格取得支援で、市場価値の高いエンジニアへと育成します。",
        icon: Terminal,
        color: "from-cyan-500 to-blue-500",
        glow: "group-hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]",
        border: "group-hover:border-cyan-500/50"
    },
    {
        title: "Recruitment Agency",
        subtitle: "場所も職種も制限はない。キャリア支援。",
        description: "一人ひとりの適性を見極め、最適なキャリアパスを提案。就職・転職のプロがあなたの可能性を広げます。",
        icon: Users,
        color: "from-violet-500 to-purple-500",
        glow: "group-hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]",
        border: "group-hover:border-violet-500/50"
    }
];

export default function ServiceSection() {
    return (
        <section id="service" className="py-24 bg-black relative">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-900/10 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-purple-900/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">Our Services</h2>
                    <p className="text-gray-400 max-w-xl mx-auto">
                        W.O.JPは3つの事業領域で、<br />
                        未経験者の「挑戦」と企業の「成長」をつなぎます。
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`group p-8 rounded-2xl bg-[#111] border border-white/5 hover:bg-[#151515] transition-all duration-300 ${service.border} ${service.glow}`}
                        >
                            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 text-white shadow-lg`}>
                                <service.icon size={28} />
                            </div>

                            <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{service.title}</h3>
                            <p className="text-sm font-bold text-gray-300 mb-4 bg-clip-text text-transparent bg-gradient-to-r from-gray-200 to-gray-400">
                                {service.subtitle}
                            </p>
                            <p className="text-sm text-gray-500 leading-relaxed">
                                {service.description}
                            </p>

                            <div className="mt-6 flex items-center text-sm font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-x-2 group-hover:translate-x-0">
                                <span className="mr-2">Learn More</span>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
