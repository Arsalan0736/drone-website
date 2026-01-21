'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

const specs = [
    {
        category: 'PROPULSION', items: [
            { label: 'Engine Type', value: 'Hybrid-Electric Turbine' },
            { label: 'Power Output', value: '850 kW' },
            { label: 'Max Speed', value: 'Mach 0.85' },
            { label: 'Range', value: '1,200 nm' }
        ]
    },
    {
        category: 'DIMENSIONS', items: [
            { label: 'Length', value: '8.2 m' },
            { label: 'Wingspan', value: '14.5 m' },
            { label: 'Height', value: '2.1 m' },
            { label: 'Max Takeoff Weight', value: '4,500 kg' }
        ]
    },
    {
        category: 'ARMAMENT', items: [
            { label: 'Primary', value: 'Vulcan M134 Rotary' },
            { label: 'Secondary', value: '2x Hellfire Missiles' },
            { label: 'Payload Capacity', value: '1,200 kg' },
            { label: 'Targeting', value: 'AI-Assisted Lock' }
        ]
    },
    {
        category: 'AVIONICS', items: [
            { label: 'Radar', value: 'AESA AN/APG-81' },
            { label: 'Comms', value: 'SatCom Encrypted Link' },
            { label: 'Autonomy', value: 'Level 4 Autonomous' },
            { label: 'OS', value: 'ArsalanOS v4.2' }
        ]
    }
];

export default function Specs() {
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
                        TECHNICAL SPECS
                    </h1>
                    <p className="text-xl text-gray-400 font-rajdhani max-w-3xl mx-auto">
                        Classified performance data. Authorized personnel only.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {specs.map((category, index) => (
                        <motion.div
                            key={category.category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="bg-zinc-900/30 border border-white/10 rounded-2xl p-8 backdrop-blur-sm hover:bg-zinc-900/50 transition-colors"
                        >
                            <h2 className="text-2xl font-bold font-space mb-6 text-blue-500 border-b border-white/10 pb-4">
                                {category.category}
                            </h2>
                            <div className="space-y-4">
                                {category.items.map((item, i) => (
                                    <div key={i} className="flex justify-between items-center border-b border-white/5 pb-2 last:border-0">
                                        <span className="text-gray-400 font-rajdhani">{item.label}</span>
                                        <span className="font-space font-bold text-white">{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 p-8 border border-blue-500/30 bg-blue-900/10 rounded-xl text-center">
                    <p className="font-space text-blue-400 text-sm tracking-widest">
                        WARNING: EXPORT OF THIS DATA IS RESTRICTED BY INTERNATIONAL TRAFFIC IN ARMS REGULATIONS (ITAR).
                    </p>
                </div>
            </div>
            <Footer />
        </main>
    );
}
