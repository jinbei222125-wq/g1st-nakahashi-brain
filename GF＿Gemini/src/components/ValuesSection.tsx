"use client";

import { motion } from "framer-motion";
import { TrendingUp, Award, Heart } from "lucide-react";

const values = [
    {
        icon: TrendingUp,
        title: "INVESTMENT",
        jpTitle: "投資/育成",
        desc: "教育こそ最大の投資。未経験からプロフェッショナルへ、最短距離で成長できる環境を用意。"
    },
    {
        icon: Award,
        title: "CHALLENGE",
        jpTitle: "挑戦",
        desc: "失敗を恐れるな。W.O.JPでは、挑戦しないことが最大のリスクだ。常に高い目標を掲げよ。"
    },
    {
        icon: Heart,
        title: "RESPECT",
        jpTitle: "リスペクト",
        desc: "互いの個性を認め合い、高め合う。チームだからこそ成し遂げられる大きな夢がある。"
    }
];

export default function ValuesSection() {
    return (
        <section id="company" className="py-24 bg-gradient-to-b from-black to-[#050505] text-white">
            <div className="container mx-auto px-6">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-4"
                    >
                        Our Values
                    </motion.h2>
                    <p className="text-gray-400">私たちが大切にしている3つの価値観</p>
                </div>

                {/* Values Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                    {values.map((value, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="bg-[#111] p-8 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-colors text-center"
                        >
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cyan-900/20 text-cyan-400 mb-6">
                                <value.icon size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-1 tracking-wider">{value.title}</h3>
                            <p className="text-sm text-cyan-500 font-bold mb-4">{value.jpTitle}</p>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {value.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Office / Culture Glimpse */}
                <div className="relative rounded-3xl overflow-hidden bg-[#151515] p-8 md:p-12 text-center border border-white/10">
                    <div className="absolute inset-0 bg-[url('/placeholder-office.svg')] opacity-20 bg-cover bg-center" />
                    <div className="relative z-10">
                        <h3 className="text-2xl md:text-4xl font-bold mb-6">
                            全国6拠点で、仲間が待っている。
                        </h3>
                        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
                            新宿本社をはじめ、渋谷、大阪、名古屋、福岡、仙台。<br />
                            成長を加速させる最高のオフィス環境と、熱い仲間たち。
                        </p>

                        <div className="flex flex-wrap justify-center gap-4">
                            {["Tokyo", "Osaka", "Nagoya", "Fukuoka", "Sendai"].map((city) => (
                                <span key={city} className="px-4 py-2 bg-white/5 rounded-full border border-white/10 text-sm text-gray-300">
                                    {city}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
