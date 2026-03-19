"use client";

import { Section } from "@/components/ui/Section";
import { div } from "framer-motion/client";

const businesses = [
    {
        id: "creative",
        title: "Creative Solution",
        subtitle: "クリエイティブソリューション事業",
        catchphrase: "「好き」を仕事にする、最初の扉。",
        description: "【主なプロジェクト例】\n新作ゲーム/アプリの品質管理\n動画編集・SNS広告制作\nWeb/LPデザイン\n2D/3D制作支援",
        color: "from-blue-500 to-cyan-500",
    },
    {
        id: "engineering",
        title: "IT Engineering",
        subtitle: "エンジニアリング事業 / SES",
        catchphrase: "未経験から、日本の技術力を支えるエンジニアへ。",
        description: "【主な技術領域】\nWeb・オープン系開発\nインフラ・クラウド\nスマホアプリ\n運用・保守",
        color: "from-orange-500 to-red-500",
    },
    {
        id: "recruitment",
        title: "Recruitment Agency",
        subtitle: "人材紹介事業",
        catchphrase: "場所も、職種も、制限はない。",
        description: "【支援の特徴】\n全国47都道府県対応\n全職種カバー\n未経験特化\n中長期キャリア設計",
        color: "from-purple-500 to-pink-500",
    },
];

export function Business() {
    return (
        <Section id="business" className="bg-black/50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">Business</h2>
                    <p className="text-muted-foreground">事業紹介</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {businesses.map((biz) => (
                        <div key={biz.id} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-1 transition-all hover:border-primary/50">
                            {/* Gradient Border Glow */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${biz.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                            <div className="relative h-full bg-black/80 backdrop-blur-xl rounded-xl p-8 flex flex-col">
                                <div className="mb-6">
                                    <h3 className="text-2xl font-bold font-heading mb-1">{biz.title}</h3>
                                    <p className="text-xs text-muted-foreground">{biz.subtitle}</p>
                                </div>

                                <div className="flex-grow space-y-4">
                                    <p className="text-lg font-bold text-white leading-snug border-l-4 border-primary pl-4">
                                        {biz.catchphrase}
                                    </p>
                                    <p className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed opacity-80">
                                        {biz.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
