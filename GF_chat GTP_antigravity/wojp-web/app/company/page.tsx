"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Section, Container } from "@/components/ui/Section";
import { siteContent } from "@/data/content";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function CompanyPage() {
    return (
        <>
            <Header />
            <main className="pt-20">
                <section className="bg-navy-900 py-20 text-center border-b border-white/5">
                    <Container>
                        <motion.h1
                            className="text-4xl md:text-5xl font-bold text-white mb-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            Company
                        </motion.h1>
                    </Container>
                </section>

                <Section className="bg-navy-900">
                    <Container>
                        <div className="max-w-3xl mx-auto bg-navy-800 rounded-xl border border-white/5 p-8 md:p-12 mb-16">
                            <dl className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                <div className="border-b md:border-b-0 border-white/5 pb-4 md:pb-0">
                                    <dt className="text-gray-400 text-sm mb-2">Company Name</dt>
                                    <dd className="text-white font-bold">{siteContent.company.name}</dd>
                                </div>
                                <div className="border-b md:border-b-0 border-white/5 pb-4 md:pb-0">
                                    <dt className="text-gray-400 text-sm mb-2">CEO</dt>
                                    <dd className="text-white font-bold">{siteContent.company.ceo}</dd>
                                </div>
                                <div className="border-b md:border-b-0 border-white/5 pb-4 md:pb-0">
                                    <dt className="text-gray-400 text-sm mb-2">Established</dt>
                                    <dd className="text-white font-bold">2020年</dd>
                                </div>
                            </dl>
                            <div className="mt-8 pt-8 border-t border-white/5">
                                <dt className="text-gray-400 text-sm mb-2">Business</dt>
                                <dd className="text-white font-bold">
                                    クリエイティブソリューション事業<br />
                                    ITエンジニアリング事業（SES）<br />
                                    人材紹介事業
                                </dd>
                            </div>
                        </div>

                        <h2 className="text-3xl font-bold text-white mb-12 text-center">Access / Offices</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-navy-800 p-6 rounded-xl border border-white/5">
                                <div className="flex items-start gap-4">
                                    <MapPin className="text-neon-cyan shrink-0" />
                                    <div>
                                        <h3 className="text-white font-bold mb-2">Head Office</h3>
                                        <p className="text-gray-300">{siteContent.company.address.head}</p>
                                    </div>
                                </div>
                            </div>
                            {siteContent.company.address.branches.map((branch, index) => {
                                const [name, address] = branch.split(': ');
                                return (
                                    <div key={index} className="bg-navy-800 p-6 rounded-xl border border-white/5">
                                        <div className="flex items-start gap-4">
                                            <MapPin className="text-neon-purple shrink-0" />
                                            <div>
                                                <h3 className="text-white font-bold mb-2">{name} Office</h3>
                                                <p className="text-gray-300">{address}</p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </Container>
                </Section>
            </main>
            <Footer />
        </>
    );
}
