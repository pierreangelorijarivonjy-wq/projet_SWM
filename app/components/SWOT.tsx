"use client";

import { motion } from "framer-motion";
import { companyInfo } from "../data";
import { Shield, AlertTriangle, Lightbulb, Target } from "lucide-react";

export default function SWOT() {
    const categories = [
        { title: "Forces", items: companyInfo.swot.forces, icon: Shield, color: "text-green-400", bg: "bg-green-400/10" },
        { title: "Faiblesses", items: companyInfo.swot.faiblesses, icon: AlertTriangle, color: "text-yellow-400", bg: "bg-yellow-400/10" },
        { title: "Opportunités", items: companyInfo.swot.opportunites, icon: Lightbulb, color: "text-blue-400", bg: "bg-blue-400/10" },
        { title: "Menaces", items: companyInfo.swot.menaces, icon: Target, color: "text-red-400", bg: "bg-red-400/10" }
    ];

    return (
        <section id="swot" className="py-24">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Analyse FFOM (SWOT)</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Une vision transparente de notre positionnement stratégique.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {categories.map((cat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass p-8 rounded-3xl border-white/5"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className={`w-12 h-12 ${cat.bg} rounded-xl flex items-center justify-center`}>
                                    <cat.icon className={`w-6 h-6 ${cat.color}`} />
                                </div>
                                <h3 className={`text-xl font-bold ${cat.color}`}>{cat.title}</h3>
                            </div>
                            <ul className="space-y-3">
                                {cat.items.map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-gray-400">
                                        <div className={`w-1.5 h-1.5 rounded-full ${cat.color} opacity-50`} />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
