"use client";

import { Section } from "@/components/ui/Section";

export function Concept() {
    return (
        <Section id="concept" className="bg-background text-foreground">
            <div className="max-w-4xl mx-auto space-y-24">
                {/* Brand Core */}
                <div className="text-center space-y-8">
                    <p className="text-primary font-bold tracking-widest uppercase text-sm">Brand Core</p>
                    <h2 className="text-4xl md:text-6xl font-heading font-bold leading-tight">
                        未経験からの挑戦。<br />
                        <span className="text-muted-foreground text-2xl md:text-3xl mt-4 block font-sans font-normal">
                            ワクワク感・熱量
                        </span>
                    </h2>
                    <p className="text-lg md:text-xl leading-relaxed text-muted-foreground">
                        W.O.JPは、教育会社でも、派遣会社でもない。<br />
                        <strong className="text-white">「挑戦者に投資する会社」</strong>だ。<br />
                        未経験は弱みじゃない。「一番伸びる資産」だ。
                    </p>
                </div>

                {/* Philosophy Grid */}
                <div className="grid md:grid-cols-3 gap-8 text-center">
                    {[
                        { title: "共感", desc: "過去の自分でもいいんだ" },
                        { title: "高揚", desc: "ここ、面白そう" },
                        { title: "確信", desc: "ここなら本気で変われる" },
                    ].map((item, i) => (
                        <div key={i} className="p-6 border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm">
                            <h3 className="text-2xl font-bold mb-2 text-primary">{item.title}</h3>
                            <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
