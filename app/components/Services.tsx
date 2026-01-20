"use client";

import { motion } from "framer-motion";
import { companyInfo } from "../data";
import {
    UserCheck,
    Search,
    GraduationCap,
    TrendingUp,
    FileText,
    Wallet
} from "lucide-react";

const icons = {
    UserCheck,
    Search,
    GraduationCap,
    TrendingUp,
    FileText,
    Wallet
};

export default function Services() {
    return (
        <section id="services" className="py-24 bg-secondary/30">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Nos Services RH</h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {companyInfo.services.map((service, index) => {
                        const Icon = icons[service.icon as keyof typeof icons];
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="glass p-8 rounded-2xl hover:border-primary/50 transition-all group"
                            >
                                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                                    <Icon className="w-8 h-8 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                                <p className="text-gray-400 leading-relaxed">
                                    {service.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                <div className="mt-20 glass p-8 rounded-3xl border-primary/20">
                    <h3 className="text-2xl font-bold mb-8 text-center">Services Diversifiés aux Particuliers</h3>
                    <div className="flex flex-wrap justify-center gap-4">
                        {companyInfo.diversifiedServices.map((service, index) => (
                            <span
                                key={index}
                                className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm hover:border-primary/30 transition-colors"
                            >
                                {service}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
