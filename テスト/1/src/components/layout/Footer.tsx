export function Footer() {
    return (
        <footer className="bg-black py-12 border-t border-white/10">
            <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex flex-col gap-2 items-center md:items-start">
                    <span className="font-heading font-bold text-xl tracking-tighter">
                        W.O.JP
                    </span>
                    <p className="text-xs text-muted-foreground">
                        未経験から、人生をひっくり返す場所。
                    </p>
                </div>

                <p className="text-xs text-muted-foreground">
                    © 2025 W.O.JP Inc. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
