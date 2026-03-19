import Link from "next/link";

export const Footer = () => {
    return (
        <footer className="bg-background border-t border-white/10 pt-20 pb-10">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="font-heading text-3xl font-bold text-white mb-6 block">
                            W.O.JP
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            株式会社W.O.JP<br />
                            〒160-0022<br />
                            東京都新宿区新宿5-14-12<br />
                            天翔オフィス新宿三丁目404
                        </p>
                    </div>

                    <div className="col-span-1 md:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-8">
                        <div>
                            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Service</h4>
                            <ul className="space-y-3 text-gray-400 text-sm">
                                <li><Link href="/service/creative" className="hover:text-primary transition-colors">Creative Solution</Link></li>
                                <li><Link href="/service/engineering" className="hover:text-secondary transition-colors">IT Engineering</Link></li>
                                <li><Link href="/service/agency" className="hover:text-accent transition-colors">Recruitment Agency</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Company</h4>
                            <ul className="space-y-3 text-gray-400 text-sm">
                                <li><Link href="/mission" className="hover:text-white transition-colors">Mission / Vision</Link></li>
                                <li><Link href="/company" className="hover:text-white transition-colors">Company Profile</Link></li>
                                <li><Link href="/training" className="hover:text-white transition-colors">Training System</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Recruit</h4>
                            <ul className="space-y-3 text-gray-400 text-sm">
                                <li><Link href="/recruit/flow" className="hover:text-white transition-colors">Selection Flow</Link></li>
                                <li><Link href="/#faq" className="hover:text-white transition-colors">FAQ</Link></li>
                                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-600 text-xs">© 2025 W.O.JP Inc. All Rights Reserved.</p>
                    <div className="flex gap-6">
                        {/* Social Icons would go here */}
                    </div>
                </div>
            </div>
        </footer>
    );
};
