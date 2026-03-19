"use client";

import { Section, Container } from "@/components/ui/Section";
import { siteContent } from "@/data/content";
import { motion } from "framer-motion";

export function StepGuide() {
    return (
        <Section className="bg-navy-900 overflow-hidden relative" id="steps">
            <div className="absolute top-0 right-0 p-32 bg-neon-blue/5 rounded-full blur-3xl pointer-events-none" />

            <Container>
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold text-white mb-6"
                    >
                        {siteContent.stepGuide.title}
                    </motion.h2>
                </div>

                <div className="grid md:grid-cols-4 gap-6">
                    {siteContent.stepGuide.steps.map((step, index) => (
                        <motion.div
                            key={step.step}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative p-6 rounded-xl bg-navy-800 border border-white/5"
                        >
                            <div className="text-6xl font-bold text-white/5 absolute top-4 right-4 z-0">
                                {step.step}
                            </div>
                            <div className="relative z-10">
                                <div className="w-12 h-1 bg-neon-cyan mb-6" />
                                <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {step.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
