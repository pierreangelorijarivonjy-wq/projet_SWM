"use client";

import { motion } from "framer-motion";

const timeline = [
    {
        year: "2014",
        title: "Lancement",
        description: "Identification d'une forte demande pour des femmes de ménage qualifiées à Madagascar."
    },
    {
        year: "2015-2019",
        title: "Expansion",
        description: "Placement de centaines de femmes de ménage auprès d'hôtels et clients CSP+."
    },
    {
        year: "2020",
        title: "Diversification",
        description: "Recrutement pour des entreprises internationales (Lionbridge, Google) et gestion marketing/logistique."
    },
    {
        year: "Aujourd'hui",
        title: "Expertise RH",
        description: "Focus sur le portage salarial, la formation et la digitalisation."
    }
];

export default function Evolution() {
    return (
        <section className="py-24 bg-secondary/20">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Notre Évolution</h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
                </div>

                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-primary/20 hidden md:block" />

                    <div className="space-y-12">
                        {timeline.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                            >
                                <div className="flex-1 md:text-right">
                                    <div className={`glass p-6 rounded-2xl ${index % 2 === 0 ? "md:text-left" : "md:text-right"}`}>
                                        <span className="text-primary font-bold text-xl mb-2 block">{item.year}</span>
                                        <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                                        <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                                    </div>
                                </div>

                                <div className="w-4 h-4 bg-primary rounded-full relative z-10 hidden md:block">
                                    <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-50" />
                                </div>

                                <div className="flex-1" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
