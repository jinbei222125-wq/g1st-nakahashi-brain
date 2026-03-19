"use client";

import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export function CTA() {
    return (
        <Section className="py-32 bg-gradient-to-b from-background to-primary/5">
            <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
                <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6 tracking-tighter">
                    人生を変える一歩を、<br />
                    <span className="text-primary">今、踏み出す。</span>
                </h2>
                <p className="text-muted-foreground text-lg mb-10">
                    経験もスキルも関係ない。必要なのは「変わりたい」という強烈な意志だけ。<br />
                    まずはあなたの夢を、私たちに語ってください。
                </p>
                <Button size="lg" variant="default" className="w-full sm:w-auto text-xl py-8 px-12 shadow-[0_0_40px_rgba(0,240,255,0.4)]">
                    未経験からの挑戦を相談する
                </Button>
            </div>
        </Section>
    );
}
