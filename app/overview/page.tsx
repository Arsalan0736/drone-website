'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

export default function Overview() {
    return (
        <main className="bg-black text-white min-h-screen">
            <Navbar />
            <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <h1 className="text-6xl md:text-8xl font-bold font-space mb-6 tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
                        SYSTEM OVERVIEW
                    </h1>
                    <p className="text-xl text-gray-400 font-rajdhani max-w-3xl mx-auto">
                        The Executioner represents the pinnacle of autonomous aerial dominance.
                        Engineered for precision, endurance, and stealth.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center mb-32">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl font-bold font-space mb-6 text-blue-500">AERODYNAMICS</h2>
                        <p className="text-gray-300 font-rajdhani text-lg leading-relaxed mb-6">
                            The airframe is constructed from a proprietary titanium-carbon composite,
                            offering a 40% weight reduction compared to standard military drones while
                            maintaining structural integrity under 9G maneuvers.
                        </p>
                        <ul className="space-y-4">
                            {['Drag Coefficient: 0.24', 'Max Altitude: 45,000 ft', 'Range: 1,200 nm'].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 font-space text-sm">
                                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative h-96 bg-zinc-900/50 rounded-3xl border border-white/10 overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent" />
                        <img src="/images/aerodynamic-model.png" alt="Aerodynamic Model" className="w-full h-full object-cover opacity-80" />
                    </motion.div>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center mb-32">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative h-96 bg-zinc-900/50 rounded-3xl border border-white/10 overflow-hidden order-2 md:order-1"
                    >
                        <div className="absolute inset-0 bg-gradient-to-bl from-emerald-500/10 to-transparent" />
                        <img src="/images/sensor-array.png" alt="Sensor Array" className="w-full h-full object-cover opacity-80" />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="order-1 md:order-2"
                    >
                        <h2 className="text-4xl font-bold font-space mb-6 text-emerald-500">SENSOR FUSION</h2>
                        <p className="text-gray-300 font-rajdhani text-lg leading-relaxed mb-6">
                            Equipped with a multi-spectral imaging suite, the Executioner processes
                            visual, thermal, and LiDAR data in real-time using onboard edge AI,
                            identifying threats before they are visible to the human eye.
                        </p>
                        <ul className="space-y-4">
                            {['Thermal Resolution: 640x512', 'LiDAR Range: 300m', 'Latency: <10ms'].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 font-space text-sm">
                                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
