import Link from "next/link";
import { siteContent } from "@/data/content";
import { Container } from "@/components/ui/Section";

export function Footer() {
    return (
        <footer className="bg-navy-900 border-t border-white/5 py-12 md:py-16 text-gray-400 text-sm">
            <Container className="grid md:grid-cols-4 gap-8">
                <div className="md:col-span-1">
                    <Link href="/" className="text-xl font-bold text-white mb-4 block">
                        W.O.<span className="text-neon-cyan">JP</span>
                    </Link>
                    <p className="mb-4">
                        {siteContent.about.mission.title}
                    </p>
                </div>

                {/* Simplified footer columns for prototype */}
                <div>
                    <h4 className="font-bold text-white mb-4">About</h4>
                    <ul className="space-y-2">
                        <li><Link href="/about" className="hover:text-neon-cyan">Company</Link></li>
                        <li><Link href="/news" className="hover:text-neon-cyan">News</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-white mb-4">Business</h4>
                    <ul className="space-y-2">
                        <li><Link href="/business#creative" className="hover:text-neon-cyan">Creative Solution</Link></li>
                        <li><Link href="/business#engineering" className="hover:text-neon-cyan">IT Engineering</Link></li>
                        <li><Link href="/business#agency" className="hover:text-neon-cyan">Recruitment Agency</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-white mb-4">Contact</h4>
                    <ul className="space-y-2">
                        <li><Link href="/contact" className="hover:text-neon-cyan">Entry</Link></li>
                        <li><Link href="/contact" className="hover:text-neon-cyan">Career Consult</Link></li>
                    </ul>
                </div>
            </Container>
            <Container className="mt-12 pt-8 border-t border-white/5 text-center md:text-left">
                <p>&copy; {new Date().getFullYear()} {siteContent.common.companyName} All rights reserved.</p>
            </Container>
        </footer>
    );
}
