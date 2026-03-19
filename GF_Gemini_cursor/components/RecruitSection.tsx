"use client";

import { motion } from "framer-motion";

export default function RecruitSection() {
  return (
    <section id="recruit" className="py-20 md:py-32 bg-dark-bg relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan/5 via-neon-magenta/5 to-neon-cyan/5" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            <span className="text-gradient">Recruit</span>
          </h2>
          <p className="text-3xl md:text-4xl font-bold text-white mb-8 leading-relaxed">
            過去は関係ない。
            <br />
            必要なのは
            <span className="text-gradient">「変わりたい」</span>
            気持ちだけ。
          </p>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            未経験、フリーター、第二新卒、すべて歓迎。
            <br />
            あなたの可能性を信じて、全力でサポートします。
          </p>

          <motion.a
            href="#entry"
            className="inline-block px-12 py-5 bg-gradient-to-r from-neon-cyan to-neon-magenta text-white font-bold text-xl rounded-full hover:shadow-[0_0_40px_rgba(0,255,255,0.6)] transition-all duration-300 transform hover:scale-110"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            採用エントリーはこちら
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}


