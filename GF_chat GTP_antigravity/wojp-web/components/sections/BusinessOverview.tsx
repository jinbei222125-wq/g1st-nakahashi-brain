"use client";

import { Button } from "@/components/ui/Button";
import { Section, Container } from "@/components/ui/Section";
import { siteContent } from "@/data/content";
import { motion } from "framer-motion";
import Link from "next/link";
import { Monitor, Gamepad2, Users } from "lucide-react";

export function BusinessOverview() {
    const businesses = [
        {
            id: "creative",
            title: siteContent.business.creative.title,
            copy: siteContent.business.creative.copy,
            desc: siteContent.business.creative.desc,
            icon: Gamepad2,
            color: "text-neon-purple",
            borderColor: "group-hover:border-neon-purple/50",
        },
        {
            id: "engineering",
            title: siteContent.business.engineering.title,
            copy: siteContent.business.engineering.copy,
            desc: siteContent.business.engineering.desc,
            icon: Monitor,
            color: "text-neon-cyan",
            borderColor: "group-hover:border-neon-cyan/50",
        },
        {
            id: "agency",
            title: siteContent.business.agency.title,
            copy: siteContent.business.agency.copy,
            desc: siteContent.business.agency.desc,
            icon: Users,
            color: "text-neon-blue",
            borderColor: "group-hover:border-neon-blue/50",
        },
    ];

    return (
        <Section className="bg-navy-900" id="business">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Our Business</h2>
                    <p className="text-gray-400">
                        {siteContent.intro.title}
                    </p>
                    <p className="text-gray-300 mt-4 leading-relaxed">
                        {siteContent.intro.body}
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {businesses.map((biz, index) => (
                        <motion.div
                            key={biz.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`group relative p-8 rounded-xl bg-navy-800 border border-white/5 transition-all duration-300 hover:-translate-y-2 ${biz.borderColor}`}
                        >
                            <div className={`mb-6 p-3 rounded-lg bg-navy-900 inline-block ${biz.color}`}>
                                <biz.icon size={32} />
                            </div>

                            <h3 className="text-2xl font-bold text-white mb-2">{biz.title}</h3>
                            <p className={`text-sm font-bold mb-4 ${biz.color}`}>{biz.copy}</p>
                            <p className="text-gray-400 mb-8 min-h-[80px]">{biz.desc}</p>

                            <Button variant="ghost" className="w-full justify-between group-hover:bg-white/5" asChild>
                                <Link href={`/business#${biz.id}`}>
                                    View Details
                                    <span className="text-xl">→</span>
                                </Link>
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
