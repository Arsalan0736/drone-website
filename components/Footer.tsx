export default function Footer() {
    return (
        <footer className="bg-black text-white border-t border-white/10 py-20">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                            <span className="text-black font-bold text-xl">A</span>
                        </div>
                        <div>
                            <span className="font-space font-bold tracking-widest text-lg block">ARSALAN INDUSTRIES</span>
                            <span className="text-xs text-gray-500 font-rajdhani tracking-widest">ADVANCED TACTICAL SYSTEMS</span>
                        </div>
                    </div>

                    <div className="flex gap-8 text-sm font-rajdhani text-gray-400">
                        <a href="#" className="hover:text-white transition">PRIVACY</a>
                        <a href="#" className="hover:text-white transition">TERMS</a>
                        <a href="#" className="hover:text-white transition">SECURITY</a>
                        <a href="#" className="hover:text-white transition">CONTACT</a>
                    </div>

                    <div className="text-xs text-gray-600 font-space">
                        © 2026 ARSALAN INDUSTRIES. ALL RIGHTS RESERVED.
                    </div>
                </div>
            </div>
        </footer>
    );
}
