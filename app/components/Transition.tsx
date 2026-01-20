"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Rocket, Users2, Landmark } from "lucide-react";

export default function Transition() {
    const benefits = [
        { title: "Responsabilité limitée", icon: ShieldCheck },
        { title: "Facilité de levée de fonds", icon: Rocket },
        { title: "Gestion partagée", icon: Users2 },
        { title: "Pérennité accrue", icon: Landmark }
    ];

    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="glass p-12 rounded-[3rem] border-primary/30 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                        <Rocket size={200} className="text-primary" />
                    </div>

                    <div className="relative z-10 max-w-3xl">
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">
                            Transition Stratégique : <br />
                            <span className="text-primary">SARL Soozey – Karibo Group</span>
                        </h2>
                        <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                            Nous passons d'une entreprise individuelle à un véritable écosystème d'innovation.
                            Cette transformation marque le passage d'un modèle centré sur une personne à un modèle collectif, agile et durable.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {benefits.map((benefit, index) => (
                                <div key={index} className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                                    <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                                        <benefit.icon className="w-5 h-5 text-primary" />
                                    </div>
                                    <span className="font-medium">{benefit.title}</span>
                                </div>
                            ))}
                        </div>

                        <button className="mt-12 flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all group">
                            En savoir plus sur notre transformation <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
