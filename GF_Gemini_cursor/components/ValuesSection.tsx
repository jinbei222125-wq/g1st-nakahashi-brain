"use client";

import { motion } from "framer-motion";

const values = [
  {
    title: "投資/育成",
    description: "あなたの成長に全力で投資します。スキルアップのための環境と機会を提供し、プロフェッショナルへと導きます。",
    icon: "📈",
  },
  {
    title: "挑戦",
    description: "失敗を恐れず、新しいことに挑戦する文化。経歴や過去は関係なく、今この瞬間から始められます。",
    icon: "🚀",
  },
  {
    title: "リスペクト",
    description: "一人ひとりの個性と価値観を尊重します。多様性を認め合い、互いに成長し合える環境を大切にしています。",
    icon: "🤝",
  },
];

const offices = [
  "新宿本社",
  "渋谷",
  "大阪",
  "名古屋",
  "福岡",
  "仙台",
];

export default function ValuesSection() {
  return (
    <section id="company" className="py-20 md:py-32 bg-dark-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            <span className="text-gradient">Values / Culture</span>
          </h2>
          <p className="text-xl text-gray-400">
            私たちが大切にしている価値観
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-dark-card rounded-2xl p-8 border border-gray-800 hover:border-neon-magenta transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,0,255,0.2)]"
            >
              <div className="text-5xl mb-4">{value.icon}</div>
              <h3 className="text-2xl font-bold mb-4 text-white">{value.title}</h3>
              <p className="text-gray-400 leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Offices */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h3 className="text-3xl font-bold mb-8 text-white">
            全国6拠点で展開
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {offices.map((office, index) => (
              <motion.div
                key={office}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-dark-card rounded-xl p-6 border border-gray-800 hover:border-neon-cyan transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,255,0.3)]"
              >
                <p className="font-semibold text-white">{office}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Office Photos Placeholder */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4"
        >
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="aspect-video bg-gradient-to-br from-neon-cyan/10 to-neon-magenta/10 rounded-xl border border-gray-800 flex items-center justify-center"
            >
              <span className="text-gray-500 text-sm">オフィス写真 {i}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}


