'use client';

import { motion } from 'framer-motion';
import { droneData } from '@/data/droneData';

export default function PricingTiers() {
    return (
        <section className="py-32 bg-black text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/10 to-transparent pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-5xl md:text-7xl font-bold font-space mb-6 tracking-tighter">ACQUISITION</h2>
                    <p className="text-xl text-gray-400 font-rajdhani max-w-2xl mx-auto">Select your operational configuration.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {droneData.pricing.map((tier, index) => (
                        <motion.div
                            key={tier.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ margin: "-10%" }}
                            transition={{ delay: index * 0.2, duration: 0.8 }}
                            className={`relative p-8 rounded-3xl border ${tier.id === 'government' ? 'bg-white/10 border-blue-500/50 shadow-[0_0_30px_rgba(0,122,255,0.2)]' : 'bg-white/5 border-white/10'} backdrop-blur-xl flex flex-col`}
                        >
                            {tier.id === 'government' && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold font-space px-4 py-1 rounded-full tracking-widest">
                                    RECOMMENDED
                                </div>
                            )}

                            <h3 className="text-2xl font-bold font-space mb-2">{tier.name}</h3>
                            <div className="text-4xl font-bold font-rajdhani mb-8 text-blue-400">{tier.price}</div>

                            <ul className="space-y-4 mb-8 flex-grow">
                                {tier.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm font-rajdhani text-gray-300">
                                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-4 rounded-xl font-bold font-space text-sm tracking-widest transition-all ${tier.id === 'government' ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg' : 'bg-white/10 hover:bg-white/20 text-white border border-white/10'}`}>
                                SELECT CONFIG
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
