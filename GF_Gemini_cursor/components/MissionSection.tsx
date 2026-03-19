"use client";

import { motion } from "framer-motion";

export default function MissionSection() {
  return (
    <section id="about" className="py-20 md:py-32 bg-dark-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* CEO Photo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden glow-border">
              {/* Placeholder for CEO photo */}
              <div className="w-full h-full bg-gradient-to-br from-neon-cyan/20 to-neon-magenta/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-neon-cyan to-neon-magenta flex items-center justify-center">
                    <span className="text-4xl font-bold">大谷</span>
                  </div>
                  <p className="text-gray-400 text-sm">代表取締役 大谷 正人</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Mission Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              <span className="text-gradient">Mission</span>
            </h2>
            <p className="text-2xl md:text-3xl font-bold text-gray-200 leading-relaxed mb-6">
              夢を語れる自信を、その手に。
            </p>
            <div className="space-y-4 text-lg text-gray-300 leading-relaxed">
              <p className="text-xl font-bold text-neon-cyan mb-4">
                26歳代表。元職人。経歴なんて関係ない。
                <br />
                結果で未来を変える。
              </p>
              <p>
                私たちは、経歴や過去の実績ではなく、あなたの「変わりたい」という気持ちと可能性を信じます。
              </p>
              <p>
                未経験からでも、フリーターからでも、第二新卒からでも。
                <br />
                必要なのは、挑戦する勇気だけです。
              </p>
            </div>
            <div className="pt-6">
              <h3 className="text-xl font-bold text-neon-magenta mb-3">Vision</h3>
              <p className="text-lg text-gray-300">
                資金力で仲間の夢を加速させる、
                <br />
                「挑戦者のための投資家」になる
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

