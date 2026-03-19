"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Creative Solution",
    subtitle: "『好き』を仕事にする、最初の扉。",
    description:
      "ゲームやWebデザインの世界で、あなたの創造性を最大限に活かします。未経験からでも、プロのクリエイターへ。",
    icon: "🎮",
    gradient: "from-neon-cyan to-blue-500",
    href: "#creative",
  },
  {
    title: "IT Engineering",
    subtitle: "日本の技術力を支えるエンジニアへ。",
    description:
      "コードを書く、システムを構築する。技術の力で未来を創るエンジニアとして、あなたのキャリアを支援します。",
    icon: "💻",
    gradient: "from-neon-magenta to-purple-500",
    href: "#engineering",
  },
  {
    title: "Recruitment Agency",
    subtitle: "場所も職種も制限はない。キャリア支援。",
    description:
      "全国どこでも、どんな職種でも。あなたの可能性を最大限に広げる、キャリア支援を提供します。",
    icon: "🌐",
    gradient: "from-neon-pink to-red-500",
    href: "#recruitment",
  },
];

export default function ServicesSection() {
  return (
    <section id="service" className="py-20 md:py-32 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            <span className="text-gradient">Services</span>
          </h2>
          <p className="text-xl text-gray-400">
            3つの事業領域で、あなたの可能性をサポート
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative"
            >
              <div className="relative h-full bg-dark-card rounded-2xl p-8 border border-gray-800 hover:border-neon-cyan transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,255,255,0.2)] transform hover:-translate-y-2">
                {/* Gradient Overlay on Hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}
                />

                {/* Icon */}
                <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-neon-cyan transition-colors">
                  {service.title}
                </h3>
                <p className="text-lg font-semibold text-gray-300 mb-4">
                  {service.subtitle}
                </p>
                <p className="text-gray-400 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Link */}
                <a
                  href={service.href}
                  className="inline-flex items-center text-neon-cyan font-semibold group-hover:gap-2 transition-all"
                >
                  詳しく見る
                  <span className="ml-2 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


