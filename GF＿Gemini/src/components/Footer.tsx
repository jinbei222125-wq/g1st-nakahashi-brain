export default function Footer() {
    return (
        <footer className="bg-black/90 text-gray-400 py-12 border-t border-white/10">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="text-center md:text-left">
                        <h2 className="text-2xl font-bold text-white mb-2">W.O.JP</h2>
                        <p className="text-sm">
                            株式会社W.O.JP<br />
                            〒160-0023 東京都新宿区西新宿... (Placeholder)<br />
                            HQ: Shinjuku, Tokyo
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-6 text-sm">
                        <a href="#" className="hover:text-cyan-400 transition-colors">PRIVACY POLICY</a>
                        <a href="#" className="hover:text-cyan-400 transition-colors">COMPANY</a>
                        <a href="#" className="hover:text-cyan-400 transition-colors">CONTACT</a>
                    </div>
                </div>

                <div className="mt-12 text-center text-xs text-gray-600 border-t border-white/5 pt-8">
                    &copy; {new Date().getFullYear()} W.O.JP Inc. All Rights Reserved.
                </div>
            </div>
        </footer>
    );
}
