'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

export default function Contact() {
    return (
        <main className="bg-black text-white min-h-screen">
            <Navbar />
            <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 gap-20">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-6xl font-bold font-space mb-6 tracking-tighter text-white">
                            INITIATE<br />CONTACT
                        </h1>
                        <p className="text-xl text-gray-400 font-rajdhani mb-12">
                            Secure channel established. All communications are encrypted.
                        </p>

                        <div className="space-y-8">
                            <div>
                                <h3 className="text-blue-500 font-bold font-space mb-2">HEADQUARTERS</h3>
                                <p className="text-gray-300 font-rajdhani">
                                    101 Defense Way<br />
                                    Sector 7, Arlington, VA 22202
                                </p>
                            </div>
                            <div>
                                <h3 className="text-blue-500 font-bold font-space mb-2">DIRECT LINE</h3>
                                <p className="text-gray-300 font-rajdhani">
                                    +1 (555) 019-2834
                                </p>
                            </div>
                            <div>
                                <h3 className="text-blue-500 font-bold font-space mb-2">ENCRYPTED EMAIL</h3>
                                <p className="text-gray-300 font-rajdhani">
                                    secure@arsalanindustries.mil
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="bg-zinc-900/30 border border-white/10 rounded-3xl p-10 backdrop-blur-md"
                    >
                        <form className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold font-space text-gray-500 tracking-widest">CALLSIGN / NAME</label>
                                    <input type="text" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors font-rajdhani" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold font-space text-gray-500 tracking-widest">ORGANIZATION</label>
                                    <input type="text" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors font-rajdhani" placeholder="US DoD" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold font-space text-gray-500 tracking-widest">SECURE EMAIL</label>
                                <input type="email" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors font-rajdhani" placeholder="john@example.com" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold font-space text-gray-500 tracking-widest">CLEARANCE LEVEL</label>
                                <select className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors font-rajdhani">
                                    <option>Unclassified</option>
                                    <option>Confidential</option>
                                    <option>Secret</option>
                                    <option>Top Secret</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold font-space text-gray-500 tracking-widest">MESSAGE</label>
                                <textarea rows={4} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors font-rajdhani" placeholder="Enter mission parameters..." />
                            </div>

                            <button type="button" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold font-space py-4 rounded-lg tracking-widest transition-all shadow-[0_0_20px_rgba(0,122,255,0.3)] hover:shadow-[0_0_30px_rgba(0,122,255,0.5)]">
                                TRANSMIT
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
